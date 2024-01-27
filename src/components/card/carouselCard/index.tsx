import {View, Text, ViewStyle} from 'react-native';
import React from 'react';
import {styles} from './style';
import LinearGradientWrapper from '../../linearGradient/LinearGradient';

interface CarouselCardProps {
  children?: React.ReactNode;
  style?: ViewStyle;
  type?: 'linear' | 'normal';
  colors?: string[];
  start?: {x: number; y: number};
  end?: {x: number; y: number};
  locations?: number[];
}

const CarouselCard: React.FC<CarouselCardProps> = ({
  children,
  style,
  type = 'linear',
  colors = ['#1D1530', '#6D3799'],
  start={x: 0, y: 0},
  end={x: 1, y: 1},
  locations
}) => {
  const renderCard = () => {
    switch (type) {
      case 'linear':
        return (
          <LinearGradientWrapper
            style={[styles.container, style]}
            colors={colors}
            start={start}
            end={end}
            locations={locations}
            >
            {children}
          </LinearGradientWrapper>
        );
      default:
        return <View style={[styles.container, style]}>{children}</View>;
    }
  };
  return renderCard();
};

export default CarouselCard;
