import {View, Text} from 'react-native';
import React from 'react';
import {XpCard} from '../../card/xpCard';
import {styles} from './style';
import ProfileImage from '../../../assets/svg/ProfileImage.svg';
import Notification from '../../../assets/svg/notification.svg';

const TopBar = () => {
  return (
    <View style={styles.container}>
      <XpCard
        xp={'234 XP In Quests'}
        buttonStyle={styles.xpCard}
        iconStyle={styles.iconStyle}
        xpStyle={styles.xpStyle}
      />
      <Notification />
      <ProfileImage style={styles.avatar}/>
    </View>
  );
};

export default TopBar;
