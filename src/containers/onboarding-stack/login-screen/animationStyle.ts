import {useRef} from 'react';
import {Animated, Dimensions, Easing} from 'react-native';

export const animationStyle = ({
  startFrom = 100,
  translateX,
  translateXDuplicated,
}: {
  startFrom: number;
  translateX: any;
  translateXDuplicated: any;
}) => {
  const screenWidth = Dimensions.get('window').width;

  const moveItem1 = () => {
    Animated.timing(translateX, {
      toValue: screenWidth + startFrom + startFrom,
      duration: 5000,
      useNativeDriver: true,
      easing: Easing.linear,
    }).start(() => {
      translateX.setValue(startFrom);
      moveItem1();
    });
  };
  const moveItem2 = () => {
    Animated.timing(translateXDuplicated, {
      toValue: startFrom,
      duration: 5000,
      useNativeDriver: true,
    }).start(() => {
      translateXDuplicated.setValue(-startFrom);
      moveItem2();
    });
  };

  return {moveItem1, moveItem2, translateX, translateXDuplicated, screenWidth};
};
