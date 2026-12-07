import { render, fireEvent, waitFor } from '@testing-library/react-native';
import LoginScreen from '../screens/LoginScreen';
import { useAuth } from '../hooks/useAuth';

jest.mock('react-native-safe-area-context', () => ({
  SafeAreaView: ({ children }) => children,
}));

jest.mock('../hooks/useAuth', () => ({
  useAuth: jest.fn(),
}));

describe('LoginScreen', () => {
  const mockLogin = jest.fn();
  const mockNavigate = jest.fn();
  const navigation = { navigate: mockNavigate };

  beforeEach(() => {
    jest.clearAllMocks();
    useAuth.mockReturnValue({ login: mockLogin });
  });

  it('shows validation errors when submitting empty fields', async () => {
    const { getByText } = render(<LoginScreen navigation={navigation} />);

    fireEvent.press(getByText('Login'));

    await waitFor(() => {
      expect(getByText('Email is required')).toBeTruthy();
      expect(getByText('Password is required')).toBeTruthy();
    });
    expect(mockLogin).not.toHaveBeenCalled();
  });

  it('shows an error for an invalid email format', async () => {
    const { getByPlaceholderText, getByText } = render(
      <LoginScreen navigation={navigation} />
    );

    fireEvent.changeText(getByPlaceholderText('example@mail.com'), 'not-an-email');
    fireEvent.changeText(getByPlaceholderText('••••••••'), 'secret123');
    fireEvent.press(getByText('Login'));

    await waitFor(() => {
      expect(getByText('Enter a valid email address')).toBeTruthy();
    });
    expect(mockLogin).not.toHaveBeenCalled();
  });

  it('clears field error when the user edits that input', async () => {
    const { getByPlaceholderText, getByText, queryByText } = render(
      <LoginScreen navigation={navigation} />
    );

    fireEvent.press(getByText('Login'));
    await waitFor(() => expect(getByText('Email is required')).toBeTruthy());

    fireEvent.changeText(getByPlaceholderText('example@mail.com'), 'user@example.com');
    expect(queryByText('Email is required')).toBeNull();
  });

  it('displays auth error message when login fails', async () => {
    mockLogin.mockResolvedValueOnce({ success: false, message: 'Invalid credentials' });

    const { getByPlaceholderText, getByText } = render(
      <LoginScreen navigation={navigation} />
    );

    fireEvent.changeText(getByPlaceholderText('example@mail.com'), 'user@example.com');
    fireEvent.changeText(getByPlaceholderText('••••••••'), 'wrongpass');
    fireEvent.press(getByText('Login'));

    await waitFor(() => {
      expect(mockLogin).toHaveBeenCalledWith('user@example.com', 'wrongpass');
      expect(getByText('Invalid credentials')).toBeTruthy();
    });
  });

  it('calls login with trimmed email and password on valid submit', async () => {
    mockLogin.mockResolvedValueOnce({ success: true });

    const { getByPlaceholderText, getByText } = render(
      <LoginScreen navigation={navigation} />
    );

    fireEvent.changeText(getByPlaceholderText('example@mail.com'), '  user@example.com  ');
    fireEvent.changeText(getByPlaceholderText('••••••••'), 'secret123');
    fireEvent.press(getByText('Login'));

    await waitFor(() => {
      expect(mockLogin).toHaveBeenCalledWith('user@example.com', 'secret123');
    });
  });

  it('navigates to Register when tapping Register', () => {
    const { getByText } = render(<LoginScreen navigation={navigation} />);

    fireEvent.press(getByText('Register'));

    expect(mockNavigate).toHaveBeenCalledWith('Register');
  });
});