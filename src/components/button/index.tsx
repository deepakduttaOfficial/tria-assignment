import {
  Image,
  Text,
  TextStyle,
  TouchableOpacity,
  TouchableOpacityProps,
  View,
  ViewStyle,
} from 'react-native';

import BackArrowIcon from '../../assets/png/arrow-left.png';
import LinearGradient from 'react-native-linear-gradient';
import React from 'react';
import {styles} from './style';

interface ButtonProps extends TouchableOpacityProps {
  children: React.ReactNode;
  onPress?: () => void;
  style?: ViewStyle | Array<ViewStyle | null | undefined>;
  component?: React.ReactNode;
  type?: 'button' | 'link' | 'back-icon' | 'button-icon' | 'ghost' | 'none';
  Icon?: any;
  iconPosition?: 'left' | 'right';
  linearGradient?: boolean;
  colors?: (string | number)[];
  textStyles?: TextStyle;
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
  textStyles,
  ...props
}) => {
  const buttonType = () => {
    switch (type) {
      case 'button':
        return (
          <View style={[styles.button, style]}>
            <Text style={[styles.buttonText, textStyles]}>{children}</Text>
          </View>
        );
      case 'link':
        return (
          <View style={[{alignItems: 'center'}, style]}>
            <Text style={[styles.linkButtonText, textStyles]}>{children}</Text>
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
        return children;
    }
  };
  return (
    <TouchableOpacity activeOpacity={0.9} onPress={onPress} {...props}>
      {buttonType()}
    </TouchableOpacity>
  );
};

export default Button;
