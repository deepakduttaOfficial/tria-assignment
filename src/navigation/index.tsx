import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {Text} from 'react-native';
import Button from '../components/button';
import {NavigationContainer, useNavigation} from '@react-navigation/native';
const navigationRef = React.createRef();
const Stack = createNativeStackNavigator();
import BackArrowIcon from '../assets/svg/arrow-left.svg';
// import {ROUTES} from '@constants/routes';
import {OnboardingStack} from './onboarding-stack';
import { ROUTES } from '../constants';


export const AppNavigator = () => {
  // LogBox.ignoreLogs(['Warning: ...', 'Warning: Failed', 'Warning: Each']); // Ignore log notification by message
  // LogBox.ignoreAllLogs();
  const navigation = useNavigation();

  const handlePress = () => {
    // Navigate back when the back button is pressed
    navigation.goBack();
  };
  return (
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}>
        <Stack.Screen
          name={ROUTES.ONBOARDING_STACK}
          component={OnboardingStack}
        />
        {/* <Stack.Screen
          name={'LogInScreen'}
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
                    props.canGoBack && handlePress();
                  }}
                  type="back-icon">
                  Back
                </Button>
              );
            },
          }}
        /> */}
      </Stack.Navigator>
  );
};

export * from './onboarding-stack';
