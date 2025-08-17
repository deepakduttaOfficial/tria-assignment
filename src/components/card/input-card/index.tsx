import {View, Text, ViewStyle} from 'react-native';
import React from 'react';
import Input from '../../input';
import {styles} from './style';

interface InputCardProps {
  children?: React.ReactNode;
  title?: string;
  subTitle?: string;
  style?: ViewStyle
}

const InputCard = ({children, subTitle, title, style}: InputCardProps) => {
  return (
    <View style={[styles.container, style]}>
      <View>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subTitle}</Text>
      </View>
      {children}
    </View>
  );
};

export default InputCard;
