import { useEffect } from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import ProfileScreen from '../screens/ProfileScreen';
import { useAuth } from '../hooks/useAuth';
import { getMoviesByOwner } from '../api/moviesApi';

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
  getMoviesByOwner: jest.fn(),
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

describe('ProfileScreen', () => {
  const mockLogout = jest.fn();
  const mockNavigate = jest.fn();
  const navigation = { navigate: mockNavigate };

  const baseUser = {
    id: 'user-1',
    email: 'alex@example.com',
    created_at: '2025-05-10T10:00:00.000Z',
    user_metadata: { name: 'Alex' },
  };

  beforeEach(() => {
    jest.clearAllMocks();
    useAuth.mockReturnValue({ user: baseUser, logout: mockLogout });
  });

  it('renders user info, formatted date, and owner movies', async () => {
    getMoviesByOwner.mockResolvedValueOnce([
      { id: 'm1', title: 'Inception' },
      { id: 'm2', title: 'Interstellar' },
    ]);

    const { getByText, queryByText } = render(<ProfileScreen navigation={navigation} />);

    await waitFor(() => {
      expect(getByText('A')).toBeTruthy();
      expect(getByText('Alex')).toBeTruthy();
      expect(getByText('alex@example.com')).toBeTruthy();
      expect(getByText('Member since')).toBeTruthy();
      expect(getByText('May 10, 2025')).toBeTruthy();
      expect(getByText('Inception')).toBeTruthy();
      expect(getByText('Interstellar')).toBeTruthy();
    });

    expect(getMoviesByOwner).toHaveBeenCalledWith('user-1');
    expect(queryByText("You haven't added any movies yet.")).toBeNull();
  });

  it('falls back to "Your Profile" when user name is missing and hides invalid date', async () => {
    useAuth.mockReturnValue({
      user: { id: 'user-2', email: 'no-name@example.com', created_at: 'not-a-date' },
      logout: mockLogout,
    });
    getMoviesByOwner.mockResolvedValueOnce([]);

    const { getByText, queryByText } = render(<ProfileScreen navigation={navigation} />);

    await waitFor(() => {
      expect(getByText('Your Profile')).toBeTruthy();
      expect(getByText('Y')).toBeTruthy();
      expect(getByText("You haven't added any movies yet.")).toBeTruthy();
    });

    expect(queryByText('Member since')).toBeNull();
    expect(queryByText('Invalid Date')).toBeNull();
  });

  it('shows error message when getMoviesByOwner fails', async () => {
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    getMoviesByOwner.mockRejectedValueOnce(new Error('Network error'));

    const { getByText, queryByText } = render(<ProfileScreen navigation={navigation} />);

    await waitFor(() => {
      expect(getByText('Failed to load your movies. Pull down to try again.')).toBeTruthy();
    });
    expect(queryByText("You haven't added any movies yet.")).toBeNull();

    consoleSpy.mockRestore();
  });

  it('navigates to movie details when pressing a movie', async () => {
    getMoviesByOwner.mockResolvedValueOnce([{ id: '42', title: 'Dune' }]);

    const { getByText } = render(<ProfileScreen navigation={navigation} />);

    await waitFor(() => expect(getByText('Dune')).toBeTruthy());
    fireEvent.press(getByText('Dune'));

    expect(mockNavigate).toHaveBeenCalledWith('CatalogTab', {
      screen: 'Details',
      params: { movieId: '42' },
    });
  });

  it('calls logout when pressing Logout button', async () => {
    getMoviesByOwner.mockResolvedValueOnce([]);

    const { getByText } = render(<ProfileScreen navigation={navigation} />);

    await waitFor(() => expect(getMoviesByOwner).toHaveBeenCalled());
    fireEvent.press(getByText('Logout'));

    expect(mockLogout).toHaveBeenCalledTimes(1);
  });
});