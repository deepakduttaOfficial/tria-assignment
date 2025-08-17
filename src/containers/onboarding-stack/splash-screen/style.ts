import {StyleSheet} from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
    padding: 20,
  },
  logoContainerStyle: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageStyle: {
    width: 200,
    height: 200,
    borderRadius: 100,
    position: 'absolute',
    alignSelf: 'center',
    top: '50%',
    marginTop: -100,
  }
});
