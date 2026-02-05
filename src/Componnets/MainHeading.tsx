import React from 'react';
import { View, Text } from 'react-native';
import {  RFValue } from 'react-native-responsive-fontsize';
const MainHeading = ({ title }: { title?: string }) => {
  return (
    <View>
      <Text style={{ fontSize: RFValue(20) }}>{title}</Text>
    </View>
  );
};

export default MainHeading;
