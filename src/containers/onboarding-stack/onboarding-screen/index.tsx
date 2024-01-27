import {Image, Text, View, Animated} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import {styles} from './style';
import Button from '../../../components/button';
import TriaImage from '../../../assets/png/tria.png';
import SplashImage from '../../../assets/png/splash.png';
import {animationStyle} from './animationStyle';
import {useNavigation} from '@react-navigation/native';
import {OnboardingScreenFc} from '../../../navigation/stack-param-list';
// import { OnboardingScreenFc } from '@navigation/stack-param-list';

export const OnboardingScreen: OnboardingScreenFc = () => {
  const animation = useRef(new Animated.Value(0)).current;
  const navigation = useNavigation();
  const [isClick, setIsClick] = useState(false);
  const startAnimation = () => {
    Animated.timing(animation, {
      toValue: isClick ? 0 : 1,
      duration: 400,
      useNativeDriver: true,
    }).start();
  };

  useEffect(() => {
    startAnimation();
    return () => {};
  });
  return (
    <View style={styles.container}>
      <View style={{alignItems: 'center', marginTop: 25}}>
        <Text style={{color: '#FAFAFA', fontSize: 16}}>
          Experience omni-presence
        </Text>
      </View>

      <View
        style={{
          // position: 'relative',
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
