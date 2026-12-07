import { useEffect } from 'react';
import { Alert } from 'react-native';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import AddScreen from '../screens/AddScreen';
import { createMovie } from '../api/moviesApi';
import { useAuth } from '../hooks/useAuth';
import * as ImagePicker from 'expo-image-picker';

jest.mock('react-native-safe-area-context', () => ({
  SafeAreaView: ({ children }) => children,
}));

jest.mock('@react-navigation/native', () => ({
  useFocusEffect: (cb) => {
    useEffect(() => cb(), [cb]);
  },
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
  createMovie: jest.fn(),
}));

jest.mock('../components/SelectField', () => {
  const { View, Text, TouchableOpacity } = require('react-native');
  return function MockSelectField({ label, value, onSelect, error }) {
    return (
      <View>
        <Text>{label}</Text>
        <TouchableOpacity onPress={() => onSelect('Drama')}>
          <Text>{value || 'Select a genre...'}</Text>
        </TouchableOpacity>
        {error ? <Text>{error}</Text> : null}
      </View>
    );
  };
});

describe('AddScreen', () => {
  const mockGoBack = jest.fn();
  const mockNavigate = jest.fn();
  const navigation = { goBack: mockGoBack, navigate: mockNavigate };

  beforeEach(() => {
    jest.clearAllMocks();
    useAuth.mockReturnValue({
      isAuthenticated: true,
      user: { id: 'owner-123' },
    });
    createMovie.mockResolvedValue({ id: 'new-movie-1' });
  });

  it('redirects back when user is not authenticated', () => {
    useAuth.mockReturnValue({ isAuthenticated: false, user: null });
    render(<AddScreen navigation={navigation} />);
    expect(mockGoBack).toHaveBeenCalledTimes(1);
  });

  it('shows validation errors when submitting empty required fields', async () => {
    const { getByText } = render(<AddScreen navigation={navigation} />);

    fireEvent.press(getByText('Save Movie'));

    await waitFor(() => {
      expect(getByText('Title is required')).toBeTruthy();
      expect(getByText('Year is required')).toBeTruthy();
      expect(getByText('Genre is required')).toBeTruthy();
      expect(getByText('Write at least title, genre and year.')).toBeTruthy();
    });
    expect(createMovie).not.toHaveBeenCalled();
  });

  it('shows invalid year error when year is out of range', async () => {
    const { getByPlaceholderText, getByText } = render(<AddScreen navigation={navigation} />);

    fireEvent.changeText(getByPlaceholderText('E.g., Inception'), 'Old Film');
    fireEvent.changeText(getByPlaceholderText('2024'), '1500');
    fireEvent.press(getByText('Select a genre...'));
    fireEvent.press(getByText('Save Movie'));

    await waitFor(() => {
      expect(getByText(/Enter a valid year/)).toBeTruthy();
    });
    expect(createMovie).not.toHaveBeenCalled();
  });

  it('creates movie with trimmed fields and navigates to Catalog', async () => {
    const { getByPlaceholderText, getByText } = render(<AddScreen navigation={navigation} />);

    fireEvent.changeText(getByPlaceholderText('E.g., Inception'), '  Dune  ');
    fireEvent.changeText(getByPlaceholderText('2024'), '2021');
    fireEvent.press(getByText('Select a genre...'));
    fireEvent.changeText(getByPlaceholderText("Director's name"), 'Denis Villeneuve');
    fireEvent.changeText(getByPlaceholderText('120'), '155');
    fireEvent.changeText(
      getByPlaceholderText('Brief summary of the movie...'),
      'Spice on Arrakis'
    );

    fireEvent.press(getByText('Save Movie'));

    await waitFor(() => {
      expect(createMovie).toHaveBeenCalledWith({
        title: 'Dune',
        description: 'Spice on Arrakis',
        release_year: 2021,
        duration_minutes: 155,
        rating: 0,
        genre: 'Drama',
        image: null,
        director: 'Denis Villeneuve',
        owner_Id: 'owner-123',
      });
      expect(mockNavigate).toHaveBeenCalledWith('CatalogTab', { screen: 'Catalog' });
    });
  });

  it('shows error message when createMovie fails', async () => {
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    createMovie.mockRejectedValueOnce(new Error('Insert failed'));

    const { getByPlaceholderText, getByText } = render(<AddScreen navigation={navigation} />);

    fireEvent.changeText(getByPlaceholderText('E.g., Inception'), 'Dune');
    fireEvent.changeText(getByPlaceholderText('2024'), '2021');
    fireEvent.press(getByText('Select a genre...'));
    fireEvent.press(getByText('Save Movie'));

    await waitFor(() => {
      expect(getByText('Failed to create movie.')).toBeTruthy();
    });

    consoleSpy.mockRestore();
  });

  it('shows alert when media library permission is denied', async () => {
    const alertSpy = jest.spyOn(Alert, 'alert').mockImplementation(() => {});
    ImagePicker.requestMediaLibraryPermissionsAsync.mockResolvedValueOnce({ granted: false });

    const { getByText } = render(<AddScreen navigation={navigation} />);
    fireEvent.press(getByText('Pick an Image'));

    await waitFor(() => {
      expect(alertSpy).toHaveBeenCalledWith(
        'Permission required',
        'Permission to access the media library is required.'
      );
    });

    alertSpy.mockRestore();
  });
});