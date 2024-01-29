import {Text, View} from 'react-native';

import {BodyContainer} from '../../../components/card/bodyContainer';
import Button from '../../../components/button';
import Header from '../../../components/header';
import InputCard from '../../../components/card/input-card';
import OtpInputs from 'react-native-otp-inputs';
import {OtpScreenFc} from '../../../navigation/stack-param-list';
import {ROUTES} from '../../../constants';
import React from 'react';
import {styles} from './style';

const OtpScreen: OtpScreenFc = ({navigation}) => {
  const numberOfInputs = 6;

  return (
    <BodyContainer isKeyboardView={true}>
      <View style={{flex: 1, justifyContent: 'space-between'}}>
        <Header title="Login to Tria" subTitle="to access your Tria wallet" />
        <InputCard
          title="Enter OTP"
          subTitle="We’ve sent you the OTP via email. Please enter to continue..."
          style={styles.cardStyle}>
          <OtpInputs
            handleChange={code => {
              if (code.length === numberOfInputs) {
                navigation?.replace('HomeStack');
              }
            }}
            numberOfInputs={numberOfInputs}
            autofillFromClipboard={true}
            style={styles.inputContainerStyle}
            inputStyles={styles.inputStyle}
          />
          <Button
            type="link"
            onPress={() => navigation.navigate(ROUTES.WALLET_SCREEN)}>
            Resend Code
          </Button>
        </InputCard>
        <View />
      </View>
    </BodyContainer>
  );
};

export default OtpScreen;
