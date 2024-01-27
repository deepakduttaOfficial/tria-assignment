import { View, Text, ViewStyle } from 'react-native'
import React from 'react'
import { styles } from './style'

interface ExploreAppCardProps {
  children?: React.ReactNode
  style?: ViewStyle
}

const ExploreAppCard: React.FC<ExploreAppCardProps> = ({
  children,
  style,
}) => {
  return (
    <View style={[styles.container, style]}>
      {children}
    </View>
  )
}

export default ExploreAppCard