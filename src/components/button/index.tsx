import {View, Text, TouchableOpacity, ViewStyle, Image} from 'react-native';
import React from 'react';
import {styles} from './style';
import BackArrowIcon from '../../assets/png/arrow-left.png';
import LinearGradient from 'react-native-linear-gradient';

interface ButtonProps {
  children: React.ReactNode;
  onPress?: () => void;
  style?: ViewStyle;
  props?: any;
  component?: React.ReactNode;
  type?: 'button' | 'link' | 'back-icon' | 'button-icon' | 'ghost';
  Icon?: any;
  iconPosition?: 'left' | 'right';
  linearGradient?: boolean;
  colors?: (string | number)[];
}

const Button: React.FC<ButtonProps> = ({
  children,
  onPress,
  style,
  component,
  type = 'button',
  Icon,
  iconPosition,
  linearGradient = false,
  colors = [],
  ...props
}) => {
  const buttonType = () => {
    switch (type) {
      case 'button':
        return (
          <View style={[styles.button, style]}>
            <Text style={styles.buttonText}>{children}</Text>
          </View>
        );
      case 'link':
        return (
          <View style={[{alignItems: 'center'}, style]}>
            <Text style={[styles.linkButtonText]}>{children}</Text>
          </View>
        );
      case 'back-icon':
        return (
          <View>
            <Image source={BackArrowIcon} />
          </View>
        );
      case 'button-icon':
        return (
          <View style={[styles.button, styles.iconButton, style]}>
            <View>{iconPosition === 'left' && Icon}</View>
            {children}
            <View>{iconPosition === 'right' && Icon}</View>
          </View>
        );
      case 'ghost':
        return (
          <View style={[styles.ghostButton, style]}>
            <Text style={styles.ghostButtonText}>{children}</Text>
          </View>
        );
      default:
        return component;
    }
  };
  return (
    <TouchableOpacity activeOpacity={0.9} onPress={onPress} {...props}>
      {buttonType()}
    </TouchableOpacity>
  );
};

export default Button;
