import { useEffect } from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import HomeScreen from '../screens/HomeScreen';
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

describe('HomeScreen', () => {
  const mockNavigate = jest.fn();
  const navigation = { navigate: mockNavigate };

  beforeEach(() => {
    jest.clearAllMocks();
    useAuth.mockReturnValue({
      user: null,
      isAuthenticated: false,
    });
  });

  it('shows guest subtitle and renders top-rated movies sorted descending', async () => {
    const sampleMovies = Array.from({ length: 7 }, (_, i) => ({
      id: `m-${i + 1}`,
      title: `Movie ${i + 1}`,
      rating: i + 1, // Movie 7 has highest rating (7), Movie 1 lowest (1)
    }));
    getMovies.mockResolvedValueOnce(sampleMovies);

    const { getByText, queryByText } = render(<HomeScreen navigation={navigation} />);

    await waitFor(() => {
      expect(getByText('Discover your favorite movies')).toBeTruthy();
      expect(getByText('Movie 7')).toBeTruthy();
      expect(getByText('Movie 3')).toBeTruthy();
    });

    // Top 5 should include Movie 7 down to Movie 3, excluding Movie 1 and Movie 2
    expect(queryByText('Movie 1')).toBeNull();
    expect(queryByText('Movie 2')).toBeNull();
  });

  it('shows personalized greeting when authenticated', async () => {
    useAuth.mockReturnValue({
      user: { user_metadata: { name: 'Elena' } },
      isAuthenticated: true,
    });
    getMovies.mockResolvedValueOnce([]);

    const { getByText } = render(<HomeScreen navigation={navigation} />);

    await waitFor(() => {
      expect(getByText('Hello, Elena!')).toBeTruthy();
      expect(getByText('No movies available.')).toBeTruthy();
    });
  });

  it('shows error message when getMovies fails', async () => {
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    getMovies.mockRejectedValueOnce(new Error('Network error'));

    const { getByText, queryByText } = render(<HomeScreen navigation={navigation} />);

    await waitFor(() => {
      expect(getByText('Failed to load movies. Pull down to try again.')).toBeTruthy();
    });
    expect(queryByText('No movies available.')).toBeNull();

    consoleSpy.mockRestore();
  });

  it('navigates to movie details and to CatalogTab', async () => {
    getMovies.mockResolvedValueOnce([{ id: '10', title: 'Arrival', rating: 9.1 }]);

    const { getByText } = render(<HomeScreen navigation={navigation} />);

    await waitFor(() => expect(getByText('Arrival')).toBeTruthy());

    fireEvent.press(getByText('Arrival'));
    expect(mockNavigate).toHaveBeenCalledWith('CatalogTab', {
      screen: 'Details',
      params: { movieId: '10' },
    });

    fireEvent.press(getByText('View Catalog'));
    expect(mockNavigate).toHaveBeenCalledWith('CatalogTab');
  });
});