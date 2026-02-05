import { useNavigation } from '@react-navigation/native';
import { fireEvent, render, waitFor } from '@testing-library/react-native';
import axios from 'axios';

import Login from '../../src/Screens/Login/Login';

jest.mock('@react-navigation/native', () => ({
  useNavigation: jest.fn(),
}));

jest.mock('axios');

describe('Login Component', () => {
  const mockNavigate = jest.fn();

  beforeEach(() => {
    (useNavigation as jest.Mock).mockReturnValue({
      navigate: mockNavigate,
    });
    (axios.get as jest.Mock).mockResolvedValue({
      data: { id: 1, name: 'Dummy User' },
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('renders login screen after API call', async () => {
    const { getByText } = render(<Login />);

    // wait until loading finishes
    await waitFor(() => {
      expect(getByText('Login')).toBeTruthy();
    });
  });

  it('should NOT navigate to Home on login with empty fields', async () => {
    const { getByTestId } = render(<Login />);

    await waitFor(() => {
      fireEvent.press(getByTestId('loginButton'));
    });

    expect(mockNavigate).not.toHaveBeenCalled();
  });

  it('should navigate to Home on successful login', async () => {
    const { getByTestId } = render(<Login />);

    await waitFor(() => {
      fireEvent.changeText(getByTestId('emailInput'), 'admin@gmail.com');
      fireEvent.changeText(getByTestId('passwordInput'), 'admin123');
      fireEvent.press(getByTestId('loginButton'));
    });

    expect(mockNavigate).toHaveBeenCalledWith('Home');
    expect(mockNavigate).toHaveBeenCalledTimes(1);
  });
});
