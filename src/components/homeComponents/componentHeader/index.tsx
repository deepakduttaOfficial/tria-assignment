import {View, Text, ViewStyle} from 'react-native';
import React from 'react';
import {styles} from './style';
import {XpCard} from '../../card/xpCard';

interface ComponentHeaderProps {
  title?: string;
  subText?: string;
  containerStyle?: ViewStyle | Array<ViewStyle | null | undefined>;
  isHeader?: boolean;
  isButton?: boolean;
  xpText?: string;
  buttonComponent?: React.ReactNode;
}

const ComponentHeader: React.FC<ComponentHeaderProps> = ({
  containerStyle,
  isButton = true,
  isHeader = true,
  subText,
  title,
  xpText,
  buttonComponent
}) => {
  return (
    <View style={[styles.container, containerStyle]}>
      {isHeader && (
        <View style={styles.header}>
          <Text style={styles.title}>{title}</Text>
          {isButton && (
            <XpCard
              xp={xpText}
              buttonStyle={styles.xpCard}
              iconStyle={styles.iconStyle}
              xpStyle={styles.xpStyle}
            />
          )}
          {buttonComponent}
        </View>
      )}

      <Text style={styles.subText}>{subText}</Text>
    </View>
  );
};

export default ComponentHeader;
