import {View, Text, TouchableOpacity} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import {WalletScreenFc} from '../../../navigation/stack-param-list';
import {BodyContainer} from '../../../components/card/bodyContainer';
import QRcode from '../../../assets/svg/QPcode.svg';
import {styles} from './style';
import LinearGradientWrapper from '../../../components/linearGradient/LinearGradient';
import QrAvatar from '../../../assets/svg/qr-avatar.svg';
import {ActionSheetRef} from 'react-native-actions-sheet';
import Button from '../../../components/button';
import CustomActionSheet from '../../../components/customActionSheet';
import Header from '../../../components/header';
import Circle from '../../../components/card/circle';

export const WalletScreen: WalletScreenFc = ({navigation}) => {
  const greenColor = ['#58AECE', '#2BBE5D'];
  const blueColor = ['#7C64EF', '#4844D7'];
  const redColor = ['#F5A623', '#F53E23'];
  const yellowColor = ['#FFD700', '#FFA500'];
  const [colors, setColors] = useState<string[]>(greenColor);

  const actionSheetRef = useRef<ActionSheetRef>(null);
  const activeSheet = () => {
    actionSheetRef.current?.show();
  };
  useEffect(() => {
    activeSheet();
  }, []);
  const colorChange = (color: string) => {
    switch (color) {
      case 'green':
        setColors(greenColor);
        break;
      case 'blue':
        setColors(blueColor);
        break;
      case 'red':
        setColors(redColor);
        break;
      case 'yellow':
        setColors(yellowColor);
        break;
      default:
        setColors(greenColor);
        break;
    }
  };
  console.log(colors);

  return (
    <BodyContainer>
      <View style={styles.container}>
        <TouchableOpacity activeOpacity={0.9} onPress={activeSheet}>
          <LinearGradientWrapper
            style={styles.qrCard}
            colors={colors}
            start={{x: 0, y: 0}}
            end={{x: 1, y: 1}}>
            <View style={styles.imageContainer}>
              <QRcode />
              <QrAvatar style={styles.avatar} />
            </View>
            <View style={styles.textContainer}>
              <Text style={styles.title}>Cathy@tria</Text>
              <Text style={styles.subText}>125 XP</Text>
            </View>
          </LinearGradientWrapper>
        </TouchableOpacity>
      </View>
      <CustomActionSheet actionSheetRef={actionSheetRef}>
        <View style={styles.actionCard}>
          <Header
            title="Choose wallet colour"
            subTitle="Choose the color that suits your persona. This color will be used in your card as well as throughout the wallet."
            titleStyle={styles.actionTitle}
            subTitleStyle={styles.actionSubTitle}
          />
          <View style={styles.circleContainer}>
            <Button
              type="none"
              onPress={() => {
                colorChange('blue');
              }}>
              <Circle style={styles.circleBlue} />
            </Button>
            <Button
              type="none"
              onPress={() => {
                colorChange('yellow');
              }}>
              <Circle style={styles.circleYellow} />
            </Button>
            <Button
              type="none"
              onPress={() => {
                colorChange('red');
              }}>
              <Circle style={styles.circleRed} />
            </Button>
            <Button
              type="none"
              onPress={() => {
                colorChange('green');
              }}>
              <Circle style={styles.circleGreen} />
            </Button>
          </View>
          <View style={styles.bottomSection}>
            <Button
              style={styles.buttonStyle}
              onPress={() => {
                actionSheetRef.current?.hide();
                navigation.navigate('HomeStack');
              }}>
              Next
            </Button>
            <Button
              type="link"
              onPress={() => {
                actionSheetRef.current?.hide();
                navigation.navigate('HomeStack');
              }}>
              Skip for now
            </Button>
          </View>
        </View>
      </CustomActionSheet>
    </BodyContainer>
  );
};
