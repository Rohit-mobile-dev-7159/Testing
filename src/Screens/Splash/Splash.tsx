import { useNavigation } from '@react-navigation/native';
import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';

import MainHeading from '../../Componnets/MainHeading';

const Splash = () => {
  const Navigation: any = useNavigation();
  const go = () => {
    Navigation.navigate('Login');
  };
  useEffect(() => {
    go();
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
  },
  text: { fontSize: 24, fontWeight: 'bold' },
});
