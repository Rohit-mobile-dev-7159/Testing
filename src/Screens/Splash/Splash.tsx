import { useNavigation } from '@react-navigation/native';
import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';

import MainHeading from '../../Componnets/MainHeading';

const Splash = () => {
  const navigation: any = useNavigation();

  useEffect(() => {
    const timeout = setTimeout(() => {
      navigation.replace('Login');
    }, 300);

    return () => clearTimeout(timeout);
  }, []);

  return (
    <View testID="Splash" style={styles.container}>
      <MainHeading title="Welcome to the App!" />
      <Text style={styles.text}>Splash</Text>
    </View>
  );
};

export default Splash;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5fcff',
  },
  text: {
    fontSize: 20,
    textAlign: 'center',
    margin: 10,
  },
});