import {View, Text} from 'react-native';
import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {HomeStackParamList} from './stack-param-list';
import { ROUTES } from '../constants';
import { HomeScreen } from '../containers/home-stack/home-screen';
import { BottomTabNavigator } from './bottom-stack';

const Stack = createNativeStackNavigator<HomeStackParamList>();
type HomeStackProps = {};
export const HomeStack: React.FC<HomeStackProps> = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={ROUTES.BOTTOM_STACK}
        component={BottomTabNavigator}
        options={{
          headerShown: false,
        }}
      />
    </Stack.Navigator>
  );
};
