import {Dimensions, StyleSheet} from 'react-native';
const screenWidth = Dimensions.get('window').width;
const oneSixthWidth = screenWidth / 7.5;
export const styles = StyleSheet.create({
  inputContainerStyle: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 2
  },
  inputStyle: {
    fontSize: 20,
    backgroundColor: '#FFFFFF0D',
    borderRadius: 12,
    paddingHorizontal: 20,
    paddingVertical: 12,
    width: oneSixthWidth,
    color: '#fff',
  },
  cardStyle: {
    marginBottom: 100,
  },
  container: {flex: 1, justifyContent: 'space-between'}
});
