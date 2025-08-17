import {Text, TextStyle, View, ViewStyle} from 'react-native';

import Button from '../../button';
import LinearGradientWrapper from '../../linearGradient/LinearGradient';
import React from 'react';
import Sparkles from '../../../assets/svg/sparkles.svg';
import {styles} from './style';

interface XpCardProps {
  xp?: string;
  style?: ViewStyle;
  xpStyle?: TextStyle;
  buttonStyle?: ViewStyle;
  iconStyle?: ViewStyle;
}

export const XpCard = ({
  xp,
  style,
  xpStyle,
  buttonStyle,
  iconStyle,
}: XpCardProps) => {
  return (
    <LinearGradientWrapper
      style={[styles.container, style]}
      colors={['#DDC85ACC', '#FFEE5805']}>
      <Button type="button-icon" style={[styles.buttonStyle, buttonStyle]}>
        <Sparkles style={[styles.iconStyle, iconStyle]} />
        <Text style={[styles.xpText, xpStyle]}>{xp}</Text>
      </Button>
    </LinearGradientWrapper>
  );
};
