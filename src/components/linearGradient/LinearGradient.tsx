import React from 'react';
import LinearGradient, {
  LinearGradientProps,
} from 'react-native-linear-gradient';

const LinearGradientWrapper = ({
  children,
  style,
  colors = ['#1B1B1B', '#292239'],
  start = {x: 0, y: 0},
  end = {x: 1, y: 0},
}: Partial<LinearGradientProps>) => {
  return (
    <LinearGradient
      colors={colors}
      start={start}
      end={end}
      style={[{borderRadius: 58}, style]}>
      {children}
    </LinearGradient>
  );
};

export default LinearGradientWrapper;
