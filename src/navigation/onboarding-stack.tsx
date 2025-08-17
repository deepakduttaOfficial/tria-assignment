import * as React from 'react';
// import { ROUTES } from '@constants';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
// import {OnboardingScreen} from '@containers';
import {OnboardingStackParamList} from './stack-param-list';
import {LogInScreen, OnboardingScreen} from '../containers';
import {ROUTES} from '../constants';
import Button from '../components/button';
import {useNavigation} from '@react-navigation/native';
import {SignupScreen} from '../containers/onboarding-stack/signup-screen';
import {XpCard} from '../components/card/xpCard';
import {PasswordScreen} from '../containers/onboarding-stack/password-screen';
import {UserNameLoginScreen} from '../containers/onboarding-stack/username-log-screen';
import {EmailLoginScreen} from '../containers/onboarding-stack/email-login-screen';
import OtpScreen from '../containers/onboarding-stack/otp-screen';
import { WalletScreen } from '../containers/onboarding-stack/wallet-screen';
import { SplashScreen } from '../containers/onboarding-stack/splash-screen';

const Stack = createNativeStackNavigator<OnboardingStackParamList>();
type OnboardingStackProps = {};

export const OnboardingStack: React.FC<OnboardingStackProps> = ({}) => {
  const navigation = useNavigation();
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={ROUTES.SPLASH_SCREEN}
        component={SplashScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name={ROUTES.ONBOARDING_SCREEN}
        component={OnboardingScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name={ROUTES.LOGIN_SCREEN}
        component={LogInScreen}
        options={{
          headerTitle: '',
          headerStyle: {
            backgroundColor: '#000000',
          },
          headerLeft(props) {
            return (
              <Button
                onPress={() => {
                  props.canGoBack && navigation.goBack();
                }}
                type="back-icon">
                Back
              </Button>
            );
          },
        }}
      />

      <Stack.Screen
        name={ROUTES.SIGNUP_SCREEN}
        component={SignupScreen}
        options={{
          headerTitle: '',
          headerStyle: {
            backgroundColor: '#000000',
          },
          headerLeft(props) {
            return (
              <Button
                onPress={() => {
                  props.canGoBack && navigation.goBack();
                }}
                type="back-icon">
                Back
              </Button>
            );
          },
          headerRight(props) {
            return <XpCard xp='125 XP'/>;
          },
        }}
      />
      <Stack.Screen
        name={ROUTES.PASSWORD_SCREEN}
        component={PasswordScreen}
        options={{
          headerTitle: '',
          headerStyle: {
            backgroundColor: '#000000',
          },
          headerLeft(props) {
            return (
              <Button
                onPress={() => {
                  props.canGoBack && navigation.goBack();
                }}
                type="back-icon">
                Back
              </Button>
            );
          },
        }}
      />
      <Stack.Screen
        name={ROUTES.USER_NAME_LOGIN_SCREEN}
        component={UserNameLoginScreen}
        options={{
          headerTitle: '',
          headerStyle: {
            backgroundColor: '#000000',
          },
          headerLeft(props) {
            return (
              <Button
                onPress={() => {
                  props.canGoBack && navigation.goBack();
                }}
                type="back-icon">
                Back
              </Button>
            );
          },
        }}
      />
      <Stack.Screen
        name={ROUTES.EMAIL_LOGIN_SCREEN}
        component={EmailLoginScreen}
        options={{
          headerTitle: '',
          headerStyle: {
            backgroundColor: '#000000',
          },
          headerLeft(props) {
            return (
              <Button
                onPress={() => {
                  props.canGoBack && navigation.goBack();
                }}
                type="back-icon">
                Back
              </Button>
            );
          },
        }}
      />
      <Stack.Screen
        name={ROUTES.OTP_SCREEN}
        component={OtpScreen}
        options={{
          headerTitle: '',
          headerStyle: {
            backgroundColor: '#000000',
          },
          headerLeft(props) {
            return (
              <Button
                onPress={() => {
                  props.canGoBack && navigation.goBack();
                }}
                type="back-icon">
                Back
              </Button>
            );
          },
        }}
      />
      <Stack.Screen
        name={ROUTES.WALLET_SCREEN}
        component={WalletScreen}
        options={{
          headerTitle: '',
          headerStyle: {
            backgroundColor: '#000000',
          },
          headerLeft(props) {
            return (
              <Button
                onPress={() => {
                  props.canGoBack && navigation.goBack();
                }}
                type="back-icon">
                Back
              </Button>
            );
          },
        }}
      />
    </Stack.Navigator>
  );
};
