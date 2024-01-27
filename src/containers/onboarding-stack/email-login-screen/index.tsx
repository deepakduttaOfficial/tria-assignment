import {View, Text} from 'react-native';
import React from 'react';
import {EmailLoginScreenFc} from '../../../navigation/stack-param-list';
import {BodyContainer} from '../../../components/card/bodyContainer';
import Header from '../../../components/header';
import InputCard from '../../../components/card/input-card';
import Input from '../../../components/input';
import Button from '../../../components/button';
import {styles} from './style';

export const EmailLoginScreen: EmailLoginScreenFc = ({navigation}) => {
  return (
    <BodyContainer isKeyboardView={true}>
      <View style={{flex: 1, justifyContent: 'space-between'}}>
        <Header title="Login to Tria" subTitle="to access your Tria wallet" />
        <InputCard
          title="Enter your email"
          subTitle="We’ve sent you the OTP via email. Please enter to continue..."
          style={styles.cardStyle}
          >
          <Input />
        </InputCard>
        <View style={styles.bottomSection}>
          <Button
            style={styles.buttonStyle}
            onPress={() => {
              navigation.navigate('OtpScreen');
            }}
            // disabled={!passwordValidation()}
          >
            Next
          </Button>
          <Button type="link">Login with Phone</Button>
        </View>
      </View>
    </BodyContainer>
  );
};
