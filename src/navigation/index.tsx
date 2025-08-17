import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
const Stack = createNativeStackNavigator();
import {OnboardingStack} from './onboarding-stack';
import {ROUTES} from '../constants';
import {HomeStack} from './home-stack';

export const AppNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: {backgroundColor: '#000000'},
      }}>
      <Stack.Screen
        name={ROUTES.ONBOARDING_STACK}
        component={OnboardingStack}
      />
      <Stack.Screen name={ROUTES.HOME_STACK} component={HomeStack} />
    </Stack.Navigator>
  );
};

export * from './onboarding-stack';
