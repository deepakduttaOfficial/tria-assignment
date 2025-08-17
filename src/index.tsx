import * as React from 'react';
import {AppNavigator} from './navigation';
import {NavigationContainer} from '@react-navigation/native';

const Root = () => {
  return (
    <NavigationContainer>
      <AppNavigator />
    </NavigationContainer>
  );
};

export default Root;
