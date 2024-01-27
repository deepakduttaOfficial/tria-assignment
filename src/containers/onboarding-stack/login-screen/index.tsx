import {View, Text, Image} from 'react-native';
import React, {useState} from 'react';
import {LoginScreenFc} from '../../../navigation/stack-param-list';
import Twitter from '../../../assets/png/twitter.png';
import Linkedin from '../../../assets/png/linkedin.png';
import Mail from '../../../assets/png/mail.png';
import Robot from '../../../assets/png/robot.png';
import Instagram from '../../../assets/png/instagram.png';
import Google from '../../../assets/svg/Google.svg';
import Apple from '../../../assets/svg/Apple.svg';
import MailIcon from '../../../assets/svg/mail.svg';
import X from '../../../assets/svg/X.svg';
import FaceBook from '../../../assets/svg/facebook.svg';
import Discord from '../../../assets/svg/Discord.svg';
import Button from '../../../components/button';
import LinearGradientWrapper from '../../../components/linearGradient/LinearGradient';
import {styles} from './style';
import GroupIcon from '../../../components/groupIcon';
import ModalWrapper from '../../../components/modal/Modal';

export const LogInScreen: LoginScreenFc = ({navigation}) => {
  const [modalVisible, setModalVisible] = useState(false);
  return (
    <View style={styles.container}>
      <View style={styles.textContainer}>
        <Text style={styles.subText}>Experience the speed with</Text>
        <Text style={styles.title}>Quick and Easy Setup</Text>
      </View>

      <View style={{marginTop: 30, padding: 10, flex: 1}}>
        <View style={styles.imageContainer}>
          <Image source={Twitter} />
          <Image source={Linkedin} />
          <Image source={Mail} />
        </View>
        <View
          style={[
            styles.imageContainer,
            {justifyContent: 'space-around', marginTop: 20},
          ]}>
          <Image source={Robot} />
          <Image source={Instagram} />
        </View>
      </View>
      <View style={{gap: 10}}>
        <Button
          type="button"
          onPress={() => {
            navigation.navigate('SignupScreen');
          }}>
          Sign up with Tria
        </Button>

        <LinearGradientWrapper>
          <Button
            type="button-icon"
            Icon={<Google />}
            iconPosition="left"
            style={styles.iconButton}>
            <Text style={styles.iconButtonText}>Continue with Google</Text>
          </Button>
        </LinearGradientWrapper>
        <LinearGradientWrapper>
          <Button
            type="button-icon"
            Icon={<Apple />}
            iconPosition="left"
            style={styles.iconButton}>
            <Text style={styles.iconButtonText}>Continue with Apple</Text>
          </Button>
        </LinearGradientWrapper>
        <LinearGradientWrapper>
          <Button
            type="button-icon"
            Icon={<MailIcon />}
            iconPosition="left"
            style={styles.iconButton}
            onPress={()=> {
              navigation.navigate('EmailLoginScreen')
            }}
            >
            <Text style={styles.iconButtonText}>
              Continue with Email/ Phone
            </Text>
          </Button>
        </LinearGradientWrapper>
        <LinearGradientWrapper>
          <Button
            type="button-icon"
            Icon={<GroupIcon icons={[X, Discord, FaceBook]} />}
            iconPosition="left"
            style={styles.iconButton}
            onPress={() => setModalVisible(true)}>
            <Text style={styles.iconButtonText}>Continue with Others</Text>
          </Button>
        </LinearGradientWrapper>

        <Button
          type="ghost"
          onPress={() => {
            navigation.navigate('UserNameLoginScreen');
          }}>
          Log in
        </Button>
      </View>

      <ModalWrapper
        modalVisible={modalVisible}
        setModalVisible={setModalVisible}>
        <Text style={styles.modalTitle}>Continue with Others</Text>
        <LinearGradientWrapper>
          <Button
            type="button-icon"
            Icon={<Discord />}
            iconPosition="left"
            style={styles.iconButton}>
            <Text style={styles.iconButtonText}>Continue with Discord</Text>
          </Button>
        </LinearGradientWrapper>
        <LinearGradientWrapper>
          <Button
            type="button-icon"
            Icon={<X />}
            iconPosition="left"
            style={styles.iconButton}>
            <Text style={styles.iconButtonText}>Continue with X</Text>
          </Button>
        </LinearGradientWrapper>
        <LinearGradientWrapper>
          <Button
            type="button-icon"
            Icon={<FaceBook />}
            iconPosition="left"
            style={styles.iconButton}>
            <Text style={styles.iconButtonText}>Continue with Facebook</Text>
          </Button>
        </LinearGradientWrapper>

        <LinearGradientWrapper>
          <Button
            type="button-icon"
            Icon={<Google />}
            iconPosition="left"
            style={styles.iconButton}>
            <Text style={styles.iconButtonText}>Continue with Google</Text>
          </Button>
        </LinearGradientWrapper>
      </ModalWrapper>
    </View>
  );
};
