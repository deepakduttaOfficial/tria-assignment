import * as React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {HomeScreen} from '../containers/home-stack/home-screen';
import {ROUTES} from '../constants';
import {BottomStackParamList} from './stack-param-list';
import ColorFilter from '../assets/svg/colorfilter.svg';
import ColorFilterActive from '../assets/svg/colorfilterActive.svg';
import Home from '../assets/svg/home.svg';
import HomeActive from '../assets/svg/homeActive.svg';
import Clock from '../assets/svg/clock.svg';
import ClockActive from '../assets/svg/clockActive.svg';
import Search from '../assets/svg/charm_search.svg';
import SearchActive from '../assets/svg/searchActive.svg';
import Menu from '../assets/svg/menu.svg';
import TopBar from '../components/homeComponents/topBar';
import {View} from 'react-native';

const Tab = createBottomTabNavigator<BottomStackParamList>();

export const BottomTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarStyle: {
          position: 'absolute',
          backgroundColor: '#101010e0',
          elevation: 0,
          borderTopWidth: 0,
          height: 60,
        },
        tabBarShowLabel: false,
        tabBarHideOnKeyboard: true,
      }}
      sceneContainerStyle={{backgroundColor: 'transparent'}}>
      <Tab.Screen
        name={ROUTES.HOME_SCREEN}
        component={HomeScreen}
        options={{
          headerShown: true,
          title: '',
          headerStyle: {
            backgroundColor: '#000000',
          },
          tabBarIcon(props) {
            return props.focused ? <HomeActive /> : <Home />;
          },
          headerRight(props) {
            return <TopBar />;
          },
        }}
      />
      <Tab.Screen
        name={ROUTES.SEARCH_SCREEN}
        component={HomeScreen}
        options={{
          headerShown: true,
          title: '',
          headerStyle: {
            backgroundColor: '#000000',
          },
          tabBarIcon(props) {
            return props.focused ? <SearchActive /> : <Search />;
          },
          headerRight(props) {
            return <TopBar />;
          },
        }}
      />
      <Tab.Screen
        name={ROUTES.DASHBOARD_SCREEN}
        component={HomeScreen}
        options={{
          headerShown: true,
          title: '',
          headerStyle: {
            backgroundColor: '#000000',
          },
          tabBarIcon(props) {
            return props.focused ? <ColorFilterActive /> : <ColorFilter />;
          },
          headerRight(props) {
            return <TopBar />;
          },
          headerLeft(props) {
            return <Menu style={{marginLeft: 20}} />;
          },
        }}
      />
      <Tab.Screen
        name={ROUTES.HISTORY_SCREEN}
        component={HomeScreen}
        options={{
          headerShown: true,
          title: '',
          headerStyle: {
            backgroundColor: '#000000',
          },
          tabBarIcon(props) {
            return props.focused ? <ClockActive /> : <Clock />;
          },
          headerRight(props) {
            return <TopBar />;
          },
        }}
      />
    </Tab.Navigator>
  );
};
