import {
  View,
  Text,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import React, {useState} from 'react';
import {UserNameLoginScreenFc} from '../../../navigation/stack-param-list';
import {styles} from './style';
import Input from '../../../components/input';
import Hide from '../../../assets/svg/hide.svg';
import Button from '../../../components/button';
import Header from '../../../components/header';

export const UserNameLoginScreen: UserNameLoginScreenFc = ({navigation}) => {
  const [userInput, setUserInput] = useState({
    userName: '',
    password: '',
  });
  const {userName, password} = userInput;
  const handlePasswordChange = (value: string) => (name: string) => {
    setUserInput({...userInput, [name]: value});
  };
  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={{flex: 1, justifyContent: 'space-between'}}>
          <Header title="Login to Tria" subTitle="to access your Tria wallet" />
          <View style={styles.passwordContainer}>
            <Text style={styles.credential}>Enter credentials</Text>
            <Input
              onChange={value => {
                handlePasswordChange(value.nativeEvent.text)('userName');
              }}
              label="Please enter your Tria name"
            />
            <Input
              type="icon"
              Icon={Hide}
              secureTextEntry={true}
              label="Please confirm your password..."
              childStyle={{}}
              onChange={value => {
                handlePasswordChange(value.nativeEvent.text)('password');
              }}
            />
          </View>
          <View style={styles.bottomSection}>
            <Button
              style={styles.buttonStyle}
              onPress={() => {
                // navigation.navigate('LoginScreen');
              }}
              // disabled={!passwordValidation()}
            >
              Login
            </Button>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};
