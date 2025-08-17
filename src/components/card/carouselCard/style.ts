import {Dimensions, StyleSheet} from 'react-native';

const {width} = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: {
    width: width / 1.24,
    borderRadius: 14,
    paddingVertical: 20,
    paddingHorizontal: 20,
  },
});
