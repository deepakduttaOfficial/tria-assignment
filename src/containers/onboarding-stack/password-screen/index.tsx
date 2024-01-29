import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Text,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import React, {useState} from 'react';

import Button from '../../../components/button';
import Hide from '../../../assets/svg/hide.svg';
import Input from '../../../components/input';
import PasswordChecker from '../../../components/passwordChecker';
import {PasswordScreenFc} from '../../../navigation/stack-param-list';
import Right from '../../../assets/svg/right.svg';
import Show from '../../../assets/svg/eye.svg';
import {styles} from './style';

export const PasswordScreen: PasswordScreenFc = ({navigation}) => {
  const [userInput, setUserInput] = useState({
    password: '',
    confirmPassword: '',
  });
  const {password, confirmPassword} = userInput;
  const handlePasswordChange = (value: string) => (name: string) => {
    setUserInput({...userInput, [name]: value});
  };
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState<boolean>(false);

  const passwordValidation = () => {
    if (password.length > 4 && confirmPassword.length > 4) {
      if (password === confirmPassword) {
        return true;
      }
      return false;
    } else {
      return false;
    }
  };
  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={{flex: 1, justifyContent: 'space-between'}}>
          <View style={styles.header}>
            <Text style={styles.title}>Create Password</Text>
            <Text style={styles.subTitle}>protect your account</Text>
          </View>
          <View>
            <View>
              <Text style={styles.passwordMessageTitle}>
                Secure your wallet
              </Text>
              <Text style={styles.passwordCaption}>
                We recommend using alphanumeric text and special characters for
                stronger passwords.
              </Text>
            </View>
            <View>
              <Input
                type="icon"
                Icon={Hide}
                onIconPress={() => setShowPassword(!showPassword)}
                secureTextEntry={showPassword}
                onChange={value => {
                  handlePasswordChange(value.nativeEvent.text)('password');
                }}
              />
              <PasswordChecker password={password} />
              <Input
                type="icon"
                Icon={Hide}
                onIconPress={() => setShowConfirmPassword(!showConfirmPassword)}
                secureTextEntry={showConfirmPassword}
                label="Please confirm your password..."
                style={{marginTop: 30}}
                childStyle={{bottom: 25}}
                onChange={value => {
                  handlePasswordChange(value.nativeEvent.text)(
                    'confirmPassword',
                  );
                }}
              />
            </View>
            {passwordValidation() && (
              <View style={styles.iconTextContainer}>
                <Right />
                <Text style={styles.userNameText}>Perfectly matched!</Text>
              </View>
            )}
          </View>
          <View style={styles.bottomSection}>
            <Button
              style={styles.buttonStyle}
              onPress={() => {
                navigation.navigate('WalletScreen');
              }}>
              Next
            </Button>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};
