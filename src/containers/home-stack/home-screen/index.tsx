import {Text, View} from 'react-native';

import {BlurView} from '@react-native-community/blur';
import {BodyContainer} from '../../../components/card/bodyContainer';
import {HomeScreenFc} from '../../../navigation/stack-param-list';
import React from 'react';

export const HomeScreen: HomeScreenFc = () => {
  return (
    <BodyContainer>
      <View>
        <Text>HomeScreen</Text>
      </View>
    </BodyContainer>
  );
};
