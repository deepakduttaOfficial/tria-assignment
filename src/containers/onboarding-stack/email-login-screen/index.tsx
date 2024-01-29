import {Text, View} from 'react-native';

import {BodyContainer} from '../../../components/card/bodyContainer';
import Button from '../../../components/button';
import {EmailLoginScreenFc} from '../../../navigation/stack-param-list';
import Header from '../../../components/header';
import Input from '../../../components/input';
import InputCard from '../../../components/card/input-card';
import React from 'react';
import {styles} from './style';

export const EmailLoginScreen: EmailLoginScreenFc = ({navigation}) => {
  return (
    <BodyContainer isKeyboardView={true}>
      <View style={{flex: 1, justifyContent: 'space-between'}}>
        <Header title="Login to Tria" subTitle="to access your Tria wallet" />
        <InputCard
          title="Enter your email"
          subTitle="We’ve sent you the OTP via email. Please enter to continue..."
          style={styles.cardStyle}>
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
          <Button style={{marginBottom: 30}} type="link">
            Login with Phone
          </Button>
        </View>
      </View>
    </BodyContainer>
  );
};
