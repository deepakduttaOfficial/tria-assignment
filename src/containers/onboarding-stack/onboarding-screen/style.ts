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
  splashImageStyle: {
    width: 200,
    height: 200,
    borderRadius: 100,
    position: 'absolute',
    alignSelf: 'center',
    top: '50%',
    marginTop: -100,
  },
  childImageStyle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    position: 'absolute',
    alignSelf: 'center',
    top: '50%',
    marginTop: -30,
    zIndex: -10,
  },
  headerContainer: {alignItems: 'center', marginTop: 25},
  title: {color: '#FAFAFA', fontSize: 16},
  animationContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  subText: {textAlign: 'center', marginTop: 20}
});
