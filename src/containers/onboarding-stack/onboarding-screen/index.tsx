import {Animated, Image, Text, View} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import {animationStyle, generateRotationInterpolation} from './animationStyle';

import Button from '../../../components/button';
import {OnboardingScreenFc} from '../../../navigation/stack-param-list';
import SplashImage from '../../../assets/png/splash.png';
import TriaImage from '../../../assets/png/tria.png';
import {styles} from './style';
import {useNavigation} from '@react-navigation/native';

export const OnboardingScreen: OnboardingScreenFc = () => {
  const animation = useRef(new Animated.Value(0)).current;
  const animated = useRef(new Animated.Value(0)).current;
  const navigation = useNavigation();
  const [isClick, setIsClick] = useState(false);
  const [spinAnimation, setSpinAnimation] = useState(false);
  const startAnimation = () => {
    Animated.timing(animation, {
      toValue: isClick ? 0 : 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  };

  useEffect(() => {
    startAnimation();
    return () => {};
  });

  useEffect(() => {
    const startAnimate = () => {
      animated.setValue(0);
      Animated.timing(animated, {
        toValue: 1,
        duration: 10000,
        useNativeDriver: true,
      }).start(({finished}) => {
        if (finished) {
          startAnimate();
        }
      });
    };
    setTimeout(async() => {
      setSpinAnimation(true);
      startAnimate();
    }, 550);
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <Text style={styles.title}>
          Experience omni-presence
        </Text>
      </View>

      <View
        style={styles.animationContainer}>
        <View style={{marginTop: 50}}>
          <Animated.Image
            source={SplashImage}
            style={[
              styles.splashImageStyle,
              {
                transform: [
                  {
                    scale: animation.interpolate({
                      inputRange: [0, 1],
                      outputRange: [0.9, 1],
                    }),
                  },
                ],
              },
            ]}
          />
          {animationStyle(animation).map((item, index) => {
            return (
              <Animated.Image
                key={index}
                source={item.imageUri}
                style={[
                  styles.childImageStyle,
                  {
                    transform: generateRotationInterpolation(
                      animated,
                      item.rotationPoint || 0,
                      item.scale,
                    ),
                  },
                  item.animation,
                ]}
              />
            );
          })}
        </View>
      </View>

      <View>
        <View style={styles.logoContainerStyle}>
          <Image source={TriaImage} />
          <Text style={styles.subText}>
            One name, {'\n'} all things Web3
          </Text>
        </View>
        <Button
          style={{marginTop: 50}}
          onPress={() => {
            navigation.navigate('LoginScreen');
          }}>
          Get started
        </Button>
        <Button
          type="link"
          style={{marginVertical: 20}}
          onPress={() => {
            navigation.navigate('HomeStack');
          }}>
          Continue as Guest
        </Button>
      </View>
    </View>
  );
};
