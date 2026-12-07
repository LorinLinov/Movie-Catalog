import { useEffect } from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import CatalogScreen from '../screens/CatalogScreen';
import { useAuth } from '../hooks/useAuth';
import { getMovies } from '../api/moviesApi';

jest.mock('react-native-safe-area-context', () => ({
  SafeAreaView: ({ children }) => children,
}));

jest.mock('@react-navigation/native', () => ({
  useFocusEffect: (cb) => {
    useEffect(() => cb(), [cb]);
  },
}));

jest.mock('@expo/vector-icons/Ionicons', () => {
  return function MockIonicons() {
    return null;
  };
});

jest.mock('../hooks/useAuth', () => ({
  useAuth: jest.fn(),
}));

jest.mock('../api/moviesApi', () => ({
  getMovies: jest.fn(),
}));

jest.mock('../components/MovieComponent', () => {
  const { TouchableOpacity, Text } = require('react-native');
  return function MockMovieComponent({ movie, onPress }) {
    return (
      <TouchableOpacity onPress={onPress}>
        <Text>{movie.title}</Text>
      </TouchableOpacity>
    );
  };
});

describe('CatalogScreen', () => {
  const mockNavigate = jest.fn();
  const navigation = { navigate: mockNavigate };

  beforeEach(() => {
    jest.clearAllMocks();
    useAuth.mockReturnValue({ isAuthenticated: false });
  });

  it('renders movies and navigates to Details on press', async () => {
    getMovies.mockResolvedValueOnce([
      { id: '2', title: 'Movie Two' },
      { id: '1', title: 'Movie One' },
    ]);

    const { getByText, queryByText } = render(<CatalogScreen navigation={navigation} />);

    await waitFor(() => {
      expect(getByText('Movie One')).toBeTruthy();
      expect(getByText('Movie Two')).toBeTruthy();
    });

    expect(queryByText('No movies found.')).toBeNull();

    fireEvent.press(getByText('Movie One'));
    expect(mockNavigate).toHaveBeenCalledWith('Details', { movieId: '1' });
  });

  it('shows empty state when no movies are returned', async () => {
    getMovies.mockResolvedValueOnce([]);

    const { getByText } = render(<CatalogScreen navigation={navigation} />);

    await waitFor(() => {
      expect(getByText('No movies found.')).toBeTruthy();
    });
  });

  it('shows error message when getMovies fails', async () => {
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    getMovies.mockRejectedValueOnce(new Error('Network error'));

    const { getByText, queryByText } = render(<CatalogScreen navigation={navigation} />);

    await waitFor(() => {
      expect(getByText('Failed to load movies. Pull down to try again.')).toBeTruthy();
    });
    expect(queryByText('No movies found.')).toBeNull();

    consoleSpy.mockRestore();
  });

  it('shows Add FAB only when authenticated and navigates to Add screen', async () => {
    getMovies.mockResolvedValueOnce([]);

    const { queryByLabelText, rerender } = render(<CatalogScreen navigation={navigation} />);
    await waitFor(() => expect(getMovies).toHaveBeenCalled());
    expect(queryByLabelText('Add movie')).toBeNull();

    useAuth.mockReturnValue({ isAuthenticated: true });
    rerender(<CatalogScreen navigation={navigation} />);

    const fab = queryByLabelText('Add movie');
    expect(fab).toBeTruthy();
    fireEvent.press(fab);
    expect(mockNavigate).toHaveBeenCalledWith('Add');
  });
});