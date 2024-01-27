import {View, Text} from 'react-native';
import React from 'react';
import {OtpScreenFc} from '../../../navigation/stack-param-list';
import {BodyContainer} from '../../../components/card/bodyContainer';
import OtpInputs from 'react-native-otp-inputs';
import Header from '../../../components/header';
import InputCard from '../../../components/card/input-card';
import {styles} from './style';
import Button from '../../../components/button';
import { ROUTES } from '../../../constants';

const OtpScreen: OtpScreenFc = ({navigation}) => {
  return (
    <BodyContainer isKeyboardView={true}>
      <View style={{flex: 1, justifyContent: 'space-between'}}>
        <Header title="Login to Tria" subTitle="to access your Tria wallet" />
        <InputCard
          title="Enter OTP"
          subTitle="We’ve sent you the OTP via email. Please enter to continue..."
          style={styles.cardStyle}>
          <OtpInputs
            handleChange={code => console.log(code)}
            numberOfInputs={6}
            autofillFromClipboard={true}
            style={styles.inputContainerStyle}
            inputStyles={styles.inputStyle}
          />
          <Button
            type="link"
            onPress={() => navigation.navigate(ROUTES.WALLET_SCREEN)}>
            Resend OTP
          </Button>
        </InputCard>
        <View />
      </View>
    </BodyContainer>
  );
};

export default OtpScreen;
