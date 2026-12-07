import { Alert } from 'react-native';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import EditScreen from '../screens/EditScreen';
import { useAuth } from '../hooks/useAuth';
import { getMovieById, updateMovie } from '../api/moviesApi';
import * as ImagePicker from 'expo-image-picker';

jest.mock('react-native-safe-area-context', () => ({
  SafeAreaView: ({ children }) => children,
}));

jest.mock('@expo/vector-icons', () => ({
  Ionicons: () => null,
}));

jest.mock('@react-native-community/slider', () => {
  const { View } = require('react-native');
  return function MockSlider(props) {
    return <View testID="rating-slider" {...props} />;
  };
});

jest.mock('expo-image-picker', () => ({
  requestMediaLibraryPermissionsAsync: jest.fn(),
  launchImageLibraryAsync: jest.fn(),
}));

jest.mock('../hooks/useAuth', () => ({
  useAuth: jest.fn(),
}));

jest.mock('../api/moviesApi', () => ({
  getMovieById: jest.fn(),
  updateMovie: jest.fn(),
}));

jest.mock('../components/SelectField', () => {
  const { View, Text, TouchableOpacity } = require('react-native');
  return function MockSelectField({ label, value, onSelect, error }) {
    return (
      <View>
        <Text>{label}</Text>
        <TouchableOpacity onPress={() => onSelect(value || 'Drama')}>
          <Text>{value || 'Select a genre...'}</Text>
        </TouchableOpacity>
        {error ? <Text>{error}</Text> : null}
      </View>
    );
  };
});

describe('EditScreen', () => {
  const mockGoBack = jest.fn();
  const mockNavigate = jest.fn();
  const navigation = { goBack: mockGoBack, navigate: mockNavigate };
  const route = { params: { movieId: 'movie-1' } };

  const sampleMovie = {
    id: 'movie-1',
    title: 'Inception',
    release_year: 2010,
    genre: 'Sci-Fi',
    director: 'Christopher Nolan',
    duration_minutes: 148,
    rating: 8.8,
    description: 'Dream within a dream',
    image: 'https://example.com/inception.jpg',
  };

  beforeEach(() => {
    jest.clearAllMocks();
    useAuth.mockReturnValue({ isAuthenticated: true });
    getMovieById.mockResolvedValue(sampleMovie);
    updateMovie.mockResolvedValue({});
  });

  it('redirects back if user is not authenticated', () => {
    useAuth.mockReturnValue({ isAuthenticated: false });
    render(<EditScreen route={route} navigation={navigation} />);
    expect(mockGoBack).toHaveBeenCalledTimes(1);
  });

  it('loads movie data and submits updated values on Save Changes', async () => {
    const { getByDisplayValue, getByText } = render(
      <EditScreen route={route} navigation={navigation} />
    );

    await waitFor(() => expect(getByDisplayValue('Inception')).toBeTruthy());

    fireEvent.changeText(getByDisplayValue('Inception'), '  Inception Updated  ');
    fireEvent.press(getByText('Save Changes'));

    await waitFor(() => {
      expect(updateMovie).toHaveBeenCalledWith(
        'movie-1',
        expect.objectContaining({
          title: 'Inception Updated',
          release_year: 2010,
          genre: 'Sci-Fi',
          director: 'Christopher Nolan',
          duration_minutes: 148,
          rating: 8.8,
          description: 'Dream within a dream',
          image: 'https://example.com/inception.jpg',
        })
      );
      expect(mockNavigate).toHaveBeenCalledWith('Details', { movieId: 'movie-1' });
    });
  });

  it('shows validation errors when required fields are cleared or year is invalid', async () => {
    const { getByDisplayValue, getByText, queryByText } = render(
      <EditScreen route={route} navigation={navigation} />
    );

    await waitFor(() => expect(getByDisplayValue('Inception')).toBeTruthy());

    fireEvent.changeText(getByDisplayValue('Inception'), '   ');
    fireEvent.changeText(getByDisplayValue('2010'), '999');
    fireEvent.press(getByText('Save Changes'));

    await waitFor(() => {
      expect(getByText('Title is required')).toBeTruthy();
      expect(getByText(/Enter a valid year/)).toBeTruthy();
      expect(getByText('Please fix the highlighted fields before saving.')).toBeTruthy();
    });
    expect(updateMovie).not.toHaveBeenCalled();

    // Editing title clears its error
    fireEvent.changeText(getByText('Inception').props.children ? getByText('Inception') : getByDisplayValue('   '), 'Tenet');
    expect(queryByText('Title is required')).toBeNull();
  });

  it('shows error message when getMovieById fails', async () => {
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    getMovieById.mockRejectedValueOnce(new Error('Fetch failed'));

    const { getByText } = render(<EditScreen route={route} navigation={navigation} />);

    await waitFor(() => {
      expect(getByText('Failed to load movie details.')).toBeTruthy();
    });

    consoleSpy.mockRestore();
  });

  it('shows alert when media library permission is denied', async () => {
    const alertSpy = jest.spyOn(Alert, 'alert').mockImplementation(() => {});
    ImagePicker.requestMediaLibraryPermissionsAsync.mockResolvedValueOnce({ granted: false });

    const { getByDisplayValue, getByText } = render(
      <EditScreen route={route} navigation={navigation} />
    );

    await waitFor(() => expect(getByDisplayValue('Inception')).toBeTruthy());
    fireEvent.press(getByText('Change Image'));

    await waitFor(() => {
      expect(alertSpy).toHaveBeenCalledWith(
        'Permission required',
        'Permission to access the media library is required.'
      );
    });

    alertSpy.mockRestore();
  });
});