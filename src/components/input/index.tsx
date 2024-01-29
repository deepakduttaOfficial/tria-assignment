import {
  Text,
  TextInput,
  TextInputProps,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';

import React from 'react';
import {styles} from './style';

interface InputProps extends TextInputProps {
  style?: ViewStyle;
  type?: 'icon' | 'text';
  Icon?: any;
  childStyle?: TextStyle;
  text?: string;
  label?: string;
  onIconPress?: () => void;
}

const Input = ({
  Icon,
  style,
  type = 'text',
  childStyle,
  text,
  label,
  onIconPress,
  ...props
}: InputProps) => {
  return (
    <View style={[styles.formInput, style]}>
      {label && <Text style={styles.label}>{label}</Text>}
      <TextInput style={styles.userNameInput} {...props} />
      {type === 'icon' ? (
        <TouchableOpacity
          onPress={onIconPress}
          style={[styles.placeHolder, childStyle]}>
          <Icon style={{height: 20, width: 20}}/>
        </TouchableOpacity>
      ) : (
        <Text style={[styles.placeHolder, childStyle]}>{text}</Text>
      )}
    </View>
  );
};

export default Input;
