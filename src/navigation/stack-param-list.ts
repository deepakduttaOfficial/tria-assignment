import {NativeStackScreenProps} from '@react-navigation/native-stack/src/types';
// import { ROUTES } from '@constants';

import React from 'react';
import {ROUTES} from '../constants';
export type OnboardingStackParamList = {
  [ROUTES.ONBOARDING_SCREEN]: {};
  [ROUTES.LOGIN_SCREEN]: {};
  [ROUTES.SIGNUP_SCREEN]: {};
  [ROUTES.PASSWORD_SCREEN]: {};
  [ROUTES.USER_NAME_LOGIN_SCREEN]: {};
  [ROUTES.EMAIL_LOGIN_SCREEN]: {};
  [ROUTES.OTP_SCREEN]: {};
  [ROUTES.WALLET_SCREEN]: {};
  [ROUTES.SPLASH_SCREEN]: {};
};

export type BottomStackParamList = {
  [ROUTES.BOTTOM_STACK]: {};
  [ROUTES.HOME_SCREEN]: {};
  [ROUTES.SEARCH_SCREEN]: {};
  [ROUTES.DASHBOARD_SCREEN]: {};
  [ROUTES.HISTORY_SCREEN]: {};
};

export type HomeStackParamList = {
  [ROUTES.HOME_SCREEN]: {};
  [ROUTES.BOTTOM_STACK]: {};
};

export type OnboardingScreenFc = React.FC<
  NativeStackScreenProps<OnboardingStackParamList, ROUTES.ONBOARDING_SCREEN>
>;

export type LoginScreenFc = React.FC<
  NativeStackScreenProps<OnboardingStackParamList, ROUTES.LOGIN_SCREEN>
>;

export type SignupScreenFc = React.FC<
  NativeStackScreenProps<OnboardingStackParamList, ROUTES.SIGNUP_SCREEN>
>;

export type PasswordScreenFc = React.FC<
  NativeStackScreenProps<OnboardingStackParamList, ROUTES.PASSWORD_SCREEN>
>;

export type EmailLoginScreenFc = React.FC<
  NativeStackScreenProps<OnboardingStackParamList, ROUTES.EMAIL_LOGIN_SCREEN>
>;

export type UserNameLoginScreenFc = React.FC<
  NativeStackScreenProps<
    OnboardingStackParamList,
    ROUTES.USER_NAME_LOGIN_SCREEN
  >
>;

export type OtpScreenFc = React.FC<
  NativeStackScreenProps<OnboardingStackParamList, ROUTES.OTP_SCREEN>
>;

export type WalletScreenFc = React.FC<
  NativeStackScreenProps<OnboardingStackParamList, ROUTES.WALLET_SCREEN>
>;

export type HomeScreenFc = React.FC<
  NativeStackScreenProps<HomeStackParamList, ROUTES.HOME_SCREEN>
>;

export type ButtonScreenFc = React.FC<
  NativeStackScreenProps<BottomStackParamList, ROUTES.BOTTOM_STACK>
>;

export type SplashScreenFc = React.FC<
  NativeStackScreenProps<OnboardingStackParamList, ROUTES.SPLASH_SCREEN>
>;
