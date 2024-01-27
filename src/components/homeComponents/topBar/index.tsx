import {View, Text} from 'react-native';
import React from 'react';
import {XpCard} from '../../card/xpCard';
import { styles } from './style';

const TopBar = () => {
  return (
    <View style={styles.container}>
      <XpCard xp={'234 XP in Quests'} style={{backgroundColor: "transparent"}}/>
    </View>
  );
};

export default TopBar;
