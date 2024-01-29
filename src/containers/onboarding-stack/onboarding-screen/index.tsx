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
    const startAnimation = () => {
      animated.setValue(0);
      Animated.timing(animated, {
        toValue: 1,
        duration: 10000,
        useNativeDriver: true,
      }).start(({finished}) => {
        if (finished) {
          startAnimation();
        }
      });
    };
    setTimeout(() => {
      setSpinAnimation(true);
      startAnimation();
    }, 550);
  }, []);

  return (
    <View style={styles.container}>
      <View style={{alignItems: 'center', marginTop: 25}}>
        <Text style={{color: '#FAFAFA', fontSize: 16}}>
          Experience omni-presence
        </Text>
      </View>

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
                  {
                    borderRadius: 50,
                    position: 'absolute',
                    alignSelf: 'center',
                    top: '50%',
                    marginTop: -50,
                    zIndex: -10,
                  },
                  {
                    transform: generateRotationInterpolation(
                      animated,
                      item.rotationPoint || 0,
                      item.scale,
                    ),
                  },
                  // !spinAnimation && item.animation,
                ]}
              />
            );
          })}
        </View>
      </View>

      <View>
        <View style={styles.logoContainerStyle}>
          <Image source={TriaImage} />
          <Text style={{textAlign: 'center', marginTop: 20}}>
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
          style={{marginTop: 20}}
          onPress={() => {
            navigation.navigate('HomeStack');
          }}>
          Continue as Guest
        </Button>
      </View>
    </View>
  );
};
