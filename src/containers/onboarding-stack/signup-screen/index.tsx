import {View, Text, Image} from 'react-native';
import React from 'react';
import {styles} from './style';
import {SignupScreenFc} from '../../../navigation/stack-param-list';
import Button from '../../../components/button';
import SignUpScreenImage1 from '../../../assets/png/SignUpScreenImage2.png';
import Right from '../../../assets/svg/right.svg';
import Input from '../../../components/input';
import {BodyContainer} from '../../../components/card/bodyContainer';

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
            <Input type="text" text="@tria" />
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
