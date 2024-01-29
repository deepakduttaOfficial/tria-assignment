import {Image, Text, View} from 'react-native';

import {BodyContainer} from '../../../components/card/bodyContainer';
import Button from '../../../components/button';
import Input from '../../../components/input';
import React from 'react';
import Right from '../../../assets/svg/right.svg';
import SignUpScreenImage1 from '../../../assets/png/SignUpScreenImage2.png';
import {SignupScreenFc} from '../../../navigation/stack-param-list';
import {styles} from './style';

export const SignupScreen: SignupScreenFc = ({navigation}) => {
  return (
    <>
      <BodyContainer isKeyboardView={true}>
        <View>
          <View style={styles.header}>
            <Text style={styles.title}>Create Tria name</Text>
            <Text style={styles.subTitle}>your username to web3</Text>
          </View>

          <View style={styles.bodyContainer}>
            <View style={styles.animationContainer}>
              <Image source={SignUpScreenImage1} />
              <Image source={SignUpScreenImage1} />
              <Image source={SignUpScreenImage1} />
            </View>
            <View style={styles.animationContainer}>
              <Image source={SignUpScreenImage1} />
              <Image source={SignUpScreenImage1} />
              <Image source={SignUpScreenImage1} />
            </View>
            <Input style={{color: 'white'}} type="text" text="@tria" />
            <View style={styles.userNameContainer}>
              <View style={styles.iconTextContainer}>
                <Right />
                <Text style={styles.userNameText}>username available</Text>
              </View>
              <Button style={styles.freeButton} textStyles={{color: '#ffffff'}}>
                Free
              </Button>
            </View>
          </View>
        </View>
      </BodyContainer>
      <View style={styles.bottomSection}>
        <Text style={styles.termsAndConditionsText}>
          Tapping on next, you agree to our T&C.
        </Text>
        <Button
          style={styles.buttonStyle}
          onPress={() => {
            navigation.navigate('PasswordScreen');
          }}>
          Next
        </Button>
      </View>
    </>
  );
};
