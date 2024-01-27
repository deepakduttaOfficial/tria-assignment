import {View, Text, ViewStyle, TextStyle} from 'react-native';
import React from 'react';
import {styles} from './style';

interface HeaderProps {
  title?: string;
  subTitle?: string;
  headerStyle?: ViewStyle;
  titleStyle?: TextStyle;
  subTitleStyle?: TextStyle;
}

const Header = ({
  title,
  subTitle,
  headerStyle,
  subTitleStyle,
  titleStyle,
}: HeaderProps) => {
  return (
    <View style={[styles.header, headerStyle]}>
      <Text style={[styles.title, titleStyle]}>{title}</Text>
      <Text style={[styles.subTitle, subTitleStyle]}>{subTitle}</Text>
    </View>
  );
};

export default Header;
