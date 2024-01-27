import { View, Text } from 'react-native'
import React from 'react'
import { HomeScreenFc } from '../../../navigation/stack-param-list'
import { BodyContainer } from '../../../components/card/bodyContainer'
import { BlurView } from "@react-native-community/blur";

export const HomeScreen: HomeScreenFc = () => {
  return (
    <BodyContainer>
      <View>
        <Text>HomeScreen</Text>
      </View>
    </BodyContainer>
  )
}