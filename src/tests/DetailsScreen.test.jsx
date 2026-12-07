import { Alert } from 'react-native';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import DetailsScreen from '../screens/DetailsScreen';
import { getMovieById, deleteMovie } from '../api/moviesApi';
import { useAuth } from '../hooks/useAuth';

jest.mock('react-native-safe-area-context', () => ({
  SafeAreaView: ({ children }) => children,
}));

jest.mock('../hooks/useAuth', () => ({
  useAuth: jest.fn(),
}));

jest.mock('../api/moviesApi', () => ({
  getMovieById: jest.fn(),
  deleteMovie: jest.fn(),
}));

jest.mock('../components/RatingStars', () => {
  const { Text } = require('react-native');
  return function MockRatingStars({ rating }) {
    return <Text>Rating: {rating}</Text>;
  };
});

describe('DetailsScreen', () => {
  const mockNavigate = jest.fn();
  const navigation = { navigate: mockNavigate };
  const route = { params: { movieId: 'movie-1' } };

  const sampleMovie = {
    id: 'movie-1',
    title: 'Inception',
    release_year: 2010,
    genre: 'Sci-Fi',
    director: 'Christopher Nolan',
    duration_minutes: 148,
    rating: 8.8,
    description: 'Mind-bending thriller',
    image: 'https://example.com/poster.jpg',
    owner_Id: 'owner-1',
  };

  beforeEach(() => {
    jest.clearAllMocks();
    useAuth.mockReturnValue({
      user: { id: 'owner-1' },
      isAuthenticated: true,
    });
  });

  it('renders movie details and owner action buttons', async () => {
    getMovieById.mockResolvedValueOnce(sampleMovie);

    const { getByText } = render(<DetailsScreen route={route} navigation={navigation} />);

    await waitFor(() => {
      expect(getByText('Inception')).toBeTruthy();
      expect(getByText('Sci-Fi')).toBeTruthy();
      expect(getByText('2010')).toBeTruthy();
      expect(getByText('Director: Christopher Nolan')).toBeTruthy();
      expect(getByText('Duration: 2h 28min')).toBeTruthy();
      expect(getByText('Rating: 8.8')).toBeTruthy();
      expect(getByText('Mind-bending thriller')).toBeTruthy();
      expect(getByText('Edit')).toBeTruthy();
      expect(getByText('Delete')).toBeTruthy();
    });
  });

  it('hides Edit and Delete buttons when user is not the owner', async () => {
    useAuth.mockReturnValue({
      user: { id: 'other-user' },
      isAuthenticated: true,
    });
    getMovieById.mockResolvedValueOnce(sampleMovie);

    const { getByText, queryByText } = render(
      <DetailsScreen route={route} navigation={navigation} />
    );

    await waitFor(() => expect(getByText('Inception')).toBeTruthy());
    expect(queryByText('Edit')).toBeNull();
    expect(queryByText('Delete')).toBeNull();
  });

  it('shows not found message when movie is null', async () => {
    getMovieById.mockResolvedValueOnce(null);

    const { getByText } = render(<DetailsScreen route={route} navigation={navigation} />);

    await waitFor(() => {
      expect(getByText('The movie was not found.')).toBeTruthy();
    });
  });

  it('shows error message when getMovieById fails', async () => {
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    getMovieById.mockRejectedValueOnce(new Error('Network error'));

    const { getByText } = render(<DetailsScreen route={route} navigation={navigation} />);

    await waitFor(() => {
      expect(getByText('Failed to load movie details.')).toBeTruthy();
    });

    consoleSpy.mockRestore();
  });

  it('deletes movie after alert confirmation and navigates to Catalog', async () => {
    getMovieById.mockResolvedValueOnce(sampleMovie);
    deleteMovie.mockResolvedValueOnce({});

    const alertSpy = jest.spyOn(Alert, 'alert').mockImplementation((_title, _msg, buttons) => {
      const deleteButton = buttons.find((b) => b.text === 'Delete');
      deleteButton.onPress();
    });

    const { getByText } = render(<DetailsScreen route={route} navigation={navigation} />);

    await waitFor(() => expect(getByText('Delete')).toBeTruthy());
    fireEvent.press(getByText('Delete'));

    await waitFor(() => {
      expect(deleteMovie).toHaveBeenCalledWith('movie-1');
      expect(mockNavigate).toHaveBeenCalledWith('Catalog', { refresh: true });
    });

    alertSpy.mockRestore();
  });

  it('shows delete error message if deleteMovie fails', async () => {
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    getMovieById.mockResolvedValueOnce(sampleMovie);
    deleteMovie.mockRejectedValueOnce(new Error('Delete failed'));

    const alertSpy = jest.spyOn(Alert, 'alert').mockImplementation((_title, _msg, buttons) => {
      const deleteButton = buttons.find((b) => b.text === 'Delete');
      deleteButton.onPress();
    });

    const { getByText } = render(<DetailsScreen route={route} navigation={navigation} />);

    await waitFor(() => expect(getByText('Delete')).toBeTruthy());
    fireEvent.press(getByText('Delete'));

    await waitFor(() => {
      expect(getByText('Delete failed')).toBeTruthy();
    });

    alertSpy.mockRestore();
    consoleSpy.mockRestore();
  });
});