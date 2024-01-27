import {View, Text} from 'react-native';
import React from 'react';
import {styles} from './style';

interface PasswordCheckerProps {
  password: string;
}

const PasswordChecker = ({password}: PasswordCheckerProps) => {
  var strongRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;
  var mediumRegex = /^(?=.*[a-zA-Z])(?=.*\d)[A-Za-z\d]{6,}$/;
  var weakRegex = /^.{5,}$/;
  const passwordChecker = () => {
    if (!password || password.length === 0) return 0;
    if (strongRegex.test(password)) {
      return 3;
    } else if (mediumRegex.test(password)) {
      return 2;
    } else if (weakRegex.test(password)) {
      return 1;
    } else {
      return 1;
    }
  };
  const passwordCheckerValidation = passwordChecker();
  return (
    <View>
      <View style={styles.container}>
        <View
          style={[
            styles.defaultStyle,
            passwordCheckerValidation > 0 ? styles.red : styles.defaultColor,
          ]}
        />
        <View
          style={[
            styles.defaultStyle,
            passwordCheckerValidation > 1 ? styles.orange : styles.defaultColor,
          ]}
        />
        <View
          style={[
            styles.defaultStyle,
            passwordCheckerValidation > 1 ? styles.green : styles.defaultColor,
          ]}
        />
      </View>
    </View>
  );
};

export default PasswordChecker;
