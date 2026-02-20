import { NavigationContainer } from '@react-navigation/native';
import React from 'react';
import { LogBox, StatusBar, Text, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';

import colors from './src/Constant/Color';
import Routes from './src/Navigation/Routes.jsx';
import { persistor, store } from './src/Redux/Store.js';
import Config from "react-native-config";

LogBox.ignoreAllLogs(true);

const App = () => {
  // console.log("API URL:", Config.API_URL);
  return (
    <NavigationContainer>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <Provider store={store}>
          <PersistGate persistor={persistor}>
            <View style={{ flex: 1, backgroundColor: colors.white }}>
              <StatusBar barStyle="dark-content" />
              <Routes />
            </View>
          </PersistGate>
        </Provider>
      </GestureHandlerRootView>
    </NavigationContainer>
  );
};

export default App;
