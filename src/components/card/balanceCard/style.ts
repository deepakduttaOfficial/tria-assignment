import {Dimensions, StyleSheet} from 'react-native';

const {width} = Dimensions.get('window');

export const styles = StyleSheet.create({
  cardContainer: {
    width: width / 3.6,
    backgroundColor: '#151515',
    paddingVertical: 20,
    borderRadius: 16,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'column',
    gap: 5,
  },
  text: {
    color: '#FAFAFACC',
  },
});
