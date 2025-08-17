import {Animated, TransformsStyle} from 'react-native';

import BTCStacks from '../../../assets/png/BTCStacks.png';
import Binance from '../../../assets/png/Binance.png';
import Celo from '../../../assets/png/Celo.png';
import Ethereum from '../../../assets/png/Ethereum.png';
import Fantom from '../../../assets/png/Fantom.png';
import Optimism from '../../../assets/png/Optimism.png';
import Polygon from '../../../assets/png/Polygon.png';

interface IAnimationStyle {
  animation: TransformsStyle;
  imageUri: any;
  rotationPoint?: number;
  scale?: number[];
}

export const animationStyle = (animation: any) => {
  const animationStyle: IAnimationStyle[] = [
    {
      animation: {
        transform: [
          {
            translateY: animation.interpolate({
              inputRange: [0, 1],
              outputRange: [0, -150],
            }),
          },
          {
            translateX: animation.interpolate({
              inputRange: [0, 1],
              outputRange: [0, 20],
            }),
          },
          {
            scale: animation.interpolate({
              inputRange: [0, 1],
              outputRange: [0.8, 1.0],
            }),
          },
        ],
      },
      imageUri: Ethereum,
      rotationPoint: 0.05,
      scale: [0.8, 1.0],
    },
    {
      animation: {
        transform: [
          {
            translateY: animation.interpolate({
              inputRange: [0, 1],
              outputRange: [0, 110],
            }),
          },
          {
            translateX: animation.interpolate({
              inputRange: [0, 1],
              outputRange: [0, -50],
            }),
          },
          {
            scale: animation.interpolate({
              inputRange: [0, 1],
              outputRange: [0.7, 1],
            }),
          },
        ],
      },
      imageUri: Celo,
      rotationPoint: 0.6,
      scale: [0.7, 1],
    },
    {
      animation: {
        transform: [
          {
            translateY: animation.interpolate({
              inputRange: [0, 1],
              outputRange: [0, 120],
            }),
          },
          {
            translateX: animation.interpolate({
              inputRange: [0, 1],
              outputRange: [0, 80],
            }),
          },
          {
            scale: animation.interpolate({
              inputRange: [0, 1],
              outputRange: [0.7, 1],
            }),
          },
        ],
      },
      imageUri: Polygon,
      rotationPoint: 0.45,
      scale: [0.7, 1],
    },
    {
      animation: {
        transform: [
          {
            translateY: animation.interpolate({
              inputRange: [0, 1],
              outputRange: [0, -70],
            }),
          },
          {
            translateX: animation.interpolate({
              inputRange: [0, 1],
              outputRange: [0, 110],
            }),
          },
          {
            scale: animation.interpolate({
              inputRange: [0, 1],
              outputRange: [0.7, 1],
            }),
          },
        ],
      },
      imageUri: Binance,
      rotationPoint: 0.2,
      scale: [0.7, 1],
    },
    {
      animation: {
        transform: [
          {
            translateY: animation.interpolate({
              inputRange: [0, 1],
              outputRange: [0, 40],
            }),
          },
          {
            translateX: animation.interpolate({
              inputRange: [0, 1],
              outputRange: [0, 110],
            }),
          },
          {
            scale: animation.interpolate({
              inputRange: [0, 1],
              outputRange: [0.7, 1],
            }),
          },
        ],
      },
      imageUri: Fantom,
      rotationPoint: 0.32,
      scale: [0.7, 1],
    },
    {
      animation: {
        transform: [
          {
            translateY: animation.interpolate({
              inputRange: [0, 1],
              outputRange: [0, 10],
            }),
          },
          {
            translateX: animation.interpolate({
              inputRange: [0, 1],
              outputRange: [0, -120],
            }),
          },
          {
            scale: animation.interpolate({
              inputRange: [0, 1],
              outputRange: [0.6, 0.9],
            }),
          },
        ],
      },
      imageUri: BTCStacks,
      rotationPoint: 0.75,
      scale: [0.6, 0.9],
    },
    {
      animation: {
        transform: [
          {
            translateY: animation.interpolate({
              inputRange: [0, 1],
              outputRange: [0, -100],
            }),
          },
          {
            translateX: animation.interpolate({
              inputRange: [0, 1],
              outputRange: [0, -100],
            }),
          },
          {
            scale: animation.interpolate({
              inputRange: [0, 1],
              outputRange: [0.7, 1.0],
            }),
          },
        ],
      },
      imageUri: Optimism,
      rotationPoint: 0.9,
      scale: [0.7, 1.0],
    },
  ];
  return animationStyle;
};

export const generateRotationInterpolation = (
  animated: any,
  startRotationPoint: number,
  itemScale?: number[],
) => {
  const generateInterpolation = (sinCos: any) => {
    const snapshot = 50;
    const radius = 130;
    const inputRange = [];
    const outputRange = [];

    for (let i = 0; i <= snapshot; ++i) {
      const value = i / snapshot;
      const phase = value * Math.PI * 2 + startRotationPoint * Math.PI * 2;
      const move = sinCos(phase) * radius;
      inputRange.push(value);
      outputRange.push(move);
    }

    return animated.interpolate({inputRange, outputRange});
  };

  const translateX = generateInterpolation(Math.sin);
  const translateY = generateInterpolation((value: any) => -Math.cos(value));
  const scale = animated.interpolate({
    inputRange: [0, 1],
    outputRange: itemScale || [0.5, 1],
  });

  return [{translateY}, {translateX}, {scale}];
};
