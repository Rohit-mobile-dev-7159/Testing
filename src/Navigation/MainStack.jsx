import { createStackNavigator } from '@react-navigation/stack';
import * as React from 'react';

import colors from '../Constant/Color';
import NavigationString from '../Constant/NavigationString';
import Screens from '../Screens';

export default function MainStack() {
  const Stack = createStackNavigator();
  const option = { headerShown: false };
  //  const fadeTransition = {
  //   gestureDirection: 'horizontal',
  //   transitionSpec: {
  //     open: { animation: 'timing', config: { duration: 300 } },
  //     close: { animation: 'timing', config: { duration: 300 } },
  //   },
  //   cardStyleInterpolator: ({ current }) => ({
  //     cardStyle: {
  //       opacity: current.progress,
  //     },
  //   }),
  // };

  return (
    <Stack.Navigator
      testID="MainStackNavigator"
      screenOptions={{
        cardStyle: { backgroundColor: colors.white },
        // ...fadeTransition
      }}
    >
      <Stack.Screen
        name={NavigationString.Splash}
        component={Screens.Splash}
        options={option}
      />
      <Stack.Screen
        name={NavigationString.Login}
        component={Screens.Login}
        options={option}
      />
      <Stack.Screen
        name={NavigationString.Home}
        component={Screens.Home}
        options={option}
      />
    </Stack.Navigator>
  );
}
