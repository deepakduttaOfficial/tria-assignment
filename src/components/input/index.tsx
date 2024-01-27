import {
  View,
  Text,
  TextInput,
  TextInputProps,
  ViewStyle,
  TextStyle,
  TouchableOpacity,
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
}

const Input = ({
  Icon,
  style,
  type = 'text',
  childStyle,
  text,
  label,
  ...props
}: InputProps) => {
  return (
    <View style={[styles.formInput, style]}>
      {label && <Text style={styles.label}>{label}</Text>}
      <TextInput style={styles.userNameInput} {...props} />
      {type === 'icon' ? (
        <TouchableOpacity style={[styles.placeHolder, childStyle]}>
          <Icon />
        </TouchableOpacity>
      ) : (
        <Text style={[styles.placeHolder, childStyle]}>{text}</Text>
      )}
    </View>
  );
};

export default Input;
