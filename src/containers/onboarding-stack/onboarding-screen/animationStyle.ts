import SplashImage from '../../../assets/png/splash.png';
import Ethereum from '../../../assets/png/Ethereum.png';
import Celo from '../../../assets/png/Celo.png';
import Binance from '../../../assets/png/Binance.png';
import Fantom from '../../../assets/png/Fantom.png';
import Polygon from '../../../assets/png/Polygon.png';
import BTCStacks from '../../../assets/png/BTCStacks.png';
import Optimism from '../../../assets/png/Optimism.png';
export const animationStyle = (animation: any) => {
  const animationStyle = [
    {
      position: 'top',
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
              outputRange: [0.7, 0.8],
            }),
          },
        ],
      },
      imageUri: Ethereum,
    },
    {
      position: 'bottom',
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
              outputRange: [0.1, 0.5],
            }),
          },
        ],
      },
      imageUri: BTCStacks,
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
              outputRange: [0.5, 0.8],
            }),
          },
        ],
      },
      imageUri: Optimism,
    },
  ];
  return animationStyle;
};
