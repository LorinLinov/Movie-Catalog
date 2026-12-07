import { render, fireEvent, waitFor } from '@testing-library/react-native';
import RegisterScreen from '../screens/RegisterScreen';
import { useAuth } from '../hooks/useAuth';

jest.mock('react-native-safe-area-context', () => ({
  SafeAreaView: ({ children }) => children,
}));

jest.mock('../hooks/useAuth', () => ({
  useAuth: jest.fn(),
}));

describe('RegisterScreen', () => {
  const mockRegister = jest.fn();
  const mockNavigate = jest.fn();
  const navigation = { navigate: mockNavigate };

  beforeEach(() => {
    jest.clearAllMocks();
    useAuth.mockReturnValue({ register: mockRegister });
  });

  it('shows required field errors when submitting empty form', async () => {
    const { getByText } = render(<RegisterScreen navigation={navigation} />);

    fireEvent.press(getByText('Register'));

    await waitFor(() => {
      expect(getByText('Name is required')).toBeTruthy();
      expect(getByText('Email is required')).toBeTruthy();
      expect(getByText('Password is required')).toBeTruthy();
      expect(getByText('Please confirm your password')).toBeTruthy();
    });
    expect(mockRegister).not.toHaveBeenCalled();
  });

  it('shows error when passwords do not match', async () => {
    const { getByPlaceholderText, getAllByPlaceholderText, getByText } = render(
      <RegisterScreen navigation={navigation} />
    );

    const passwordInputs = getAllByPlaceholderText('••••••••');

    fireEvent.changeText(getByPlaceholderText('John Doe'), 'John Doe');
    fireEvent.changeText(getByPlaceholderText('example@mail.com'), 'john@example.com');
    fireEvent.changeText(passwordInputs[0], 'secret123');
    fireEvent.changeText(passwordInputs[1], 'different123');
    fireEvent.press(getByText('Register'));

    await waitFor(() => {
      expect(getByText('Passwords do not match.')).toBeTruthy();
    });
    expect(mockRegister).not.toHaveBeenCalled();
  });

  it('shows error when email is invalid or password is too short', async () => {
    const { getByPlaceholderText, getAllByPlaceholderText, getByText } = render(
      <RegisterScreen navigation={navigation} />
    );

    const passwordInputs = getAllByPlaceholderText('••••••••');

    fireEvent.changeText(getByPlaceholderText('John Doe'), 'John Doe');
    fireEvent.changeText(getByPlaceholderText('example@mail.com'), 'invalid-email');
    fireEvent.changeText(passwordInputs[0], '123');
    fireEvent.changeText(passwordInputs[1], '123');
    fireEvent.press(getByText('Register'));

    await waitFor(() => {
      expect(getByText('Enter a valid email address')).toBeTruthy();
      expect(getByText('Password must be at least 6 characters')).toBeTruthy();
    });
    expect(mockRegister).not.toHaveBeenCalled();
  });

  it('clears field error when user edits that field', async () => {
    const { getByPlaceholderText, getByText, queryByText } = render(
      <RegisterScreen navigation={navigation} />
    );

    fireEvent.press(getByText('Register'));
    await waitFor(() => expect(getByText('Name is required')).toBeTruthy());

    fireEvent.changeText(getByPlaceholderText('John Doe'), 'John Doe');
    expect(queryByText('Name is required')).toBeNull();
  });

  it('shows form error when register returns failure', async () => {
    mockRegister.mockResolvedValueOnce({ success: false, message: 'Email already exists' });

    const { getByPlaceholderText, getAllByPlaceholderText, getByText } = render(
      <RegisterScreen navigation={navigation} />
    );

    const passwordInputs = getAllByPlaceholderText('••••••••');

    fireEvent.changeText(getByPlaceholderText('John Doe'), 'John Doe');
    fireEvent.changeText(getByPlaceholderText('example@mail.com'), 'john@example.com');
    fireEvent.changeText(passwordInputs[0], 'secret123');
    fireEvent.changeText(passwordInputs[1], 'secret123');
    fireEvent.press(getByText('Register'));

    await waitFor(() => {
      expect(mockRegister).toHaveBeenCalledWith('John Doe', 'john@example.com', 'secret123');
      expect(getByText('Email already exists')).toBeTruthy();
    });
  });

  it('submits trimmed name and email with valid data', async () => {
    mockRegister.mockResolvedValueOnce({ success: true });

    const { getByPlaceholderText, getAllByPlaceholderText, getByText } = render(
      <RegisterScreen navigation={navigation} />
    );

    const passwordInputs = getAllByPlaceholderText('••••••••');

    fireEvent.changeText(getByPlaceholderText('John Doe'), '  John Doe  ');
    fireEvent.changeText(getByPlaceholderText('example@mail.com'), '  john@example.com  ');
    fireEvent.changeText(passwordInputs[0], 'secret123');
    fireEvent.changeText(passwordInputs[1], 'secret123');
    fireEvent.press(getByText('Register'));

    await waitFor(() => {
      expect(mockRegister).toHaveBeenCalledWith('John Doe', 'john@example.com', 'secret123');
    });
  });

  it('navigates to Login when tapping Login', () => {
    const { getByText } = render(<RegisterScreen navigation={navigation} />);

    fireEvent.press(getByText('Login'));

    expect(mockNavigate).toHaveBeenCalledWith('Login');
  });
});