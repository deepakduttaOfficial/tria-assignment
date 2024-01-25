import * as React from 'react';
// import { ROUTES } from '@constants';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
// import {OnboardingScreen} from '@containers';
import { OnboardingStackParamList } from './stack-param-list';
import { LogInScreen, OnboardingScreen } from '../containers';
import { ROUTES } from '../constants';
import Button from '../components/button';
import { useNavigation } from '@react-navigation/native';

const Stack = createNativeStackNavigator<OnboardingStackParamList>();
type OnboardingStackProps = {};

export const OnboardingStack: React.FC<OnboardingStackProps> = ({}) => {
  const navigation = useNavigation();
  return (
    <Stack.Navigator>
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
                  props.canGoBack && navigation.goBack();;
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
