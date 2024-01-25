import {View, Text} from 'react-native';
import React from 'react';
import X from '../../assets/svg/X.svg';
import FaceBook from '../../assets/svg/facebook.svg';
import Discord from '../../assets/svg/Discord.svg';
import {styles} from './style';

interface GroupIconProps {
  icons: any[];
}
const GroupIcon = ({icons}: GroupIconProps) => {
  return (
    <View style={styles.groupStyle}>
      {icons.map((Icon, index) => {
        return (
          <Icon key={index} style={[styles.iconStyle, {left: index * 10}]} />
        );
      })}
    </View>
  );
};

export default GroupIcon;
