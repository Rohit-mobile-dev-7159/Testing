import '@testing-library/jest-native/extend-expect';
import 'react-native-gesture-handler/jestSetup';

//  Mock Reanimated (required)
jest.mock('react-native-reanimated', () => {
  const Reanimated = require('react-native-reanimated/mock');
  // Silence useNativeDriver warning
  Reanimated.default.call = () => {};
  return Reanimated;
});

//  Silence Animated warnings (modern-safe)
jest.mock('react-native/Libraries/Animated/Animated', () => {
  const ActualAnimated = jest.requireActual(
    'react-native/Libraries/Animated/Animated',
  );
  return ActualAnimated;
});

jest.mock('@react-navigation/stack', () => {
  return {
    createStackNavigator: jest.fn(() => {
      return {
        Navigator: ({ children }: any) => children,
        Screen: ({ children }: any) => children ?? null,
      };
    }),
  };
});

jest.mock('@react-navigation/native', () => {
  const actualNav = jest.requireActual('@react-navigation/native');

  return {
    ...actualNav,
    useNavigation: () => ({
      navigate: jest.fn(),
      goBack: jest.fn(),
      replace: jest.fn(),
      reset: jest.fn(),
      setOptions: jest.fn(),
    }),
  };
});
