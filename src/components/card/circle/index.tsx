import {View, ViewStyle} from 'react-native';
import React from 'react';
import {styles} from './style';

interface CircleProps {
  style?: ViewStyle;
}
const Circle = ({style}: CircleProps) => {
  return <View style={[styles.container, style]}></View>;
};

export default Circle;
