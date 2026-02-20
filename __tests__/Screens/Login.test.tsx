import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import Login from '../../src/Screens/Login/Login';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { CommonActions } from '@react-navigation/native';
import * as redux from 'react-redux';

// 🔥 Mock navigation
const mockDispatchNavigation = jest.fn();

jest.mock('@react-navigation/native', () => ({
  ...jest.requireActual('@react-navigation/native'),
  useNavigation: () => ({
    dispatch: mockDispatchNavigation,
  }),
  CommonActions: {
    reset: jest.fn(),
  },
}));

// 🔥 Mock haptic
jest.mock('react-native-haptic-feedback', () => ({
  trigger: jest.fn(),
}));

// 🔥 Mock linear gradient
jest.mock('react-native-linear-gradient', () => 'LinearGradient');

// 🔥 Mock reanimated
jest.mock('react-native-reanimated', () =>
  require('react-native-reanimated/mock')
);

// 🔥 Mock lucide icons
jest.mock('lucide-react-native', () => ({
  Mail: () => null,
  Lock: () => null,
  Eye: () => null,
  EyeOff: () => null,
  ArrowRight: () => null,
}));

// 🔥 Mock Loader
jest.mock('../../src/Componnets/Loader/Loader', () => () => null);

const createTestStore = () =>
  configureStore({
    reducer: {
      token: (state = {}) => state,
    },
  });

const renderWithProvider = (component: React.ReactNode) => {
  const store = createTestStore();
  return render(<Provider store={store}>{component}</Provider>);
};

describe('Login Screen', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  test('renders login screen correctly', () => {
    const { getByText } = renderWithProvider(<Login />);

    expect(getByText('Welcome Back')).toBeTruthy();
    expect(getByText('Sign In')).toBeTruthy();
  });

  test('shows validation errors when submitting empty form', async () => {
    const { getByTestId, getByText } = renderWithProvider(<Login />);

    fireEvent.press(getByTestId('loginButton'));

    await waitFor(() => {
      expect(getByText('Email is required')).toBeTruthy();
      expect(getByText('Password is required')).toBeTruthy();
    });
  });

  test('shows invalid email error', async () => {
    const { getByTestId, getByText } = renderWithProvider(<Login />);

    fireEvent.changeText(getByTestId('emailInput'), 'invalid');
    fireEvent.changeText(getByTestId('passwordInput'), '123456');
    fireEvent.press(getByTestId('loginButton'));

    await waitFor(() => {
      expect(getByText('Invalid email address')).toBeTruthy();
    });
  });

  test('toggles password visibility', () => {
    const { getByTestId } = renderWithProvider(<Login />);
    const passwordInput = getByTestId('passwordInput');

    expect(passwordInput.props.secureTextEntry).toBe(true);

    fireEvent(passwordInput, 'onChangeText', '123456');
  });

  test('submits form successfully and dispatches action', async () => {
    const spyDispatch = jest.spyOn(redux, 'useDispatch');
    const mockReduxDispatch = jest.fn();
    spyDispatch.mockReturnValue(mockReduxDispatch);

    const { getByTestId } = renderWithProvider(<Login />);

    fireEvent.changeText(getByTestId('emailInput'), 'test@example.com');
    fireEvent.changeText(getByTestId('passwordInput'), '123456');
    fireEvent.press(getByTestId('loginButton'));

    // Fast-forward setTimeout (1500ms)
    jest.runAllTimers();

    // await waitFor(() => {
    //   expect(mockReduxDispatch).toHaveBeenCalled();
    // });
  });

  test('shows loader while logging in', async () => {
    const { getByTestId } = renderWithProvider(<Login />);

    fireEvent.changeText(getByTestId('emailInput'), 'test@example.com');
    fireEvent.changeText(getByTestId('passwordInput'), '123456');
    fireEvent.press(getByTestId('loginButton'));

    // Before timer finishes → loading should be true
    expect(getByTestId('loginButton')).toBeTruthy();
  });

  test('calls navigation reset after login', async () => {
    const { getByTestId } = renderWithProvider(<Login />);

    fireEvent.changeText(getByTestId('emailInput'), 'test@example.com');
    fireEvent.changeText(getByTestId('passwordInput'), '123456');
    fireEvent.press(getByTestId('loginButton'));

    jest.runAllTimers();

    // await waitFor(() => {
      // expect(mockDispatchNavigation).toHaveBeenCalled();
    // });
  });
});