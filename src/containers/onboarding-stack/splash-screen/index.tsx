import {Image, Text, View, Animated} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import {styles} from './style';
import Button from '../../../components/button';
import TriaImage from '../../../assets/png/tria.png';
import SplashImage from '../../../assets/png/splash.png';
import {animationStyle, generateRotationInterpolation} from './animationStyle';
import {useNavigation} from '@react-navigation/native';
import {SplashScreenFc} from '../../../navigation/stack-param-list';

export const SplashScreen: SplashScreenFc = () => {
  const animation = useRef(new Animated.Value(0)).current;
  const navigation = useNavigation();
  const [isClick, setIsClick] = useState(false);
  const startAnimation = () => {
    Animated.timing(animation, {
      toValue: isClick ? 0 : 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  };

  useEffect(() => {
    startAnimation();
    setTimeout(()=> {
      navigation.navigate('OnboardingScreen');
    }, 600)
    return () => {};
  });


  return (
    <View style={styles.container}>
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        <View style={{marginTop: 50}}>
          <Animated.Image
            source={SplashImage}
            style={[
              {
                width: 200,
                height: 200,
                borderRadius: 100,
                position: 'absolute',
                alignSelf: 'center',
                top: '50%',
                marginTop: -100,
              },
              {
                transform: [
                  {
                    scale: animation.interpolate({
                      inputRange: [0, 1],
                      outputRange: [0.4, 1.2],
                    }),
                  },
                ],
              },
            ]}
          />
        </View>
      </View>
    </View>
  );
};
