import * as React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {HomeScreen} from '../containers/home-stack/home-screen';
import {ROUTES} from '../constants';
import {BottomStackParamList} from './stack-param-list';
import ColorFilterIcon from "../assets/svg/colorfilter.svg"
import TopBar from '../components/homeComponents/topBar';

const Tab = createBottomTabNavigator<BottomStackParamList>();

export const BottomTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarStyle: {
          position: 'absolute',
          backgroundColor: '#101010',
          elevation: 0,
          borderTopWidth: 0,
          height: 60,
          bottom: 0,
        },
        tabBarShowLabel: false,
        tabBarHideOnKeyboard: true,
        tabBarActiveTintColor: '#FFFFFF',
        tabBarInactiveTintColor: '#000000',
        headerShown: false,
      }}>
      <Tab.Screen
        name={ROUTES.HOME_SCREEN}
        component={HomeScreen}
        options={{
          headerShown: true,
          title: '',
          headerStyle: {
            backgroundColor: '#000000'
          },
          tabBarIcon(props) {
            return <ColorFilterIcon {...props} />;
          },
          headerRight(props) {
            return <TopBar />;
          },
        }}
      />
    </Tab.Navigator>
  );
};
