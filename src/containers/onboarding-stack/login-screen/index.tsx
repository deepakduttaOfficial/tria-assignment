import {View, Text, Image} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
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
import {
  GoogleSignin,
  statusCodes,
} from '@react-native-google-signin/google-signin';
import auth from '@react-native-firebase/auth';
import CustomActionSheet from '../../../components/customActionSheet';
import {ActionSheetRef} from 'react-native-actions-sheet';

GoogleSignin.configure({
  webClientId:
    '638880497291-9r8hs6d7ggmmrk9i2au687o887h3nf0b.apps.googleusercontent.com',
  offlineAccess: false,
  scopes: ['profile', 'email'],
});
export const LogInScreen: LoginScreenFc = ({navigation}) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [loading, setLoading] = useState(false);

  const signInWithGoogle = async () => {
    try {
      setLoading(true);
      await GoogleSignin.hasPlayServices({showPlayServicesUpdateDialog: true});
      const {idToken} = await GoogleSignin.signIn();
      console.log(idToken, 'idToken');
      
      // Create a Google credential with the token
      const googleCredential = auth.GoogleAuthProvider.credential(idToken);

      // Sign-in the user with the credential
      return auth().signInWithCredential(googleCredential);

    } catch (error) {
      console.log(JSON.stringify(error), 'error');

      // if (error.code === statusCodes.SIGN_IN_CANCELLED) {
      //   // User canceled the sign in
      // } else if (error.code === statusCodes.IN_PROGRESS) {
      //   // Operation (e.g. sign in) is in progress already
      // } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
      //   // Play services not available or outdated
      // } else {
      //   // Some other error happened
      // }
    } finally {
      setLoading(false);
    }
  };

  const actionSheetRef = useRef<ActionSheetRef>(null);
  const activeSheet = () => {
    actionSheetRef.current?.show();
  };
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
            style={styles.iconButton}
            onPress={signInWithGoogle}>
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
            onPress={() => {
              navigation.navigate('EmailLoginScreen');
            }}>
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
            onPress={activeSheet}>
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

      <CustomActionSheet
        actionSheetRef={actionSheetRef}
        defaultOverlayOpacity={0.8}>
        <View style={styles.popUpStyle}>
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
        </View>
      </CustomActionSheet>
    </View>
  );
};
