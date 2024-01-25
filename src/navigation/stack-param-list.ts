import { NativeStackScreenProps } from '@react-navigation/native-stack/src/types';
// import { ROUTES } from '@constants';

import React from 'react';
import { ROUTES } from '../constants';
export type OnboardingStackParamList = {
  [ROUTES.ONBOARDING_SCREEN]: {};
  [ROUTES.LOGIN_SCREEN]: {};
};
export type OnboardingScreenFc = React.FC<
  NativeStackScreenProps<OnboardingStackParamList, ROUTES.ONBOARDING_SCREEN>
>;

export type LoginScreenFc = React.FC<
  NativeStackScreenProps<OnboardingStackParamList, ROUTES.LOGIN_SCREEN>
>;
