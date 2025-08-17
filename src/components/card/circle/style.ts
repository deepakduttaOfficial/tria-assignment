import {Dimensions, StyleSheet} from 'react-native';
const width = Dimensions.get('window').width;
export const styles = StyleSheet.create({
  container: {
    borderRadius: 50,
    height: width * 0.15,
    width: width * 0.15,
    backgroundColor: '#33C16E',
  },
});
