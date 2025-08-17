import {StyleSheet} from 'react-native';

export const styles = StyleSheet.create({
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  qrCard: {
    backgroundColor: '#33C16E',
    paddingHorizontal: 20,
    paddingVertical: 40,
    borderRadius: 16,
    position: 'relative',
  },
  imageContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatar: {
    position: 'absolute',
  },
  title: {
    color: '#FFFFFF',
    fontSize: 25,
  },
  subText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '400',
  },
  textContainer: {
    marginTop: 15,
  },
  actionCard: {
    paddingHorizontal: 10,
    paddingTop: 30,
    borderRadius: 16,
    position: 'relative',
  },
  actionTitle: {
    fontSize: 20,
  },
  actionSubTitle: {
    fontSize: 15,
  },
  circleContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 30,
    gap: 20,
  },
  bottomSection: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,
    marginVertical: 30,
  },
  buttonStyle: {
    paddingHorizontal: 80,
  },
  circleBlue: {
    backgroundColor: '#4C49D6',
    borderRadius: 200,
  },
  circleGreen: {
    backgroundColor: '#57CE7E',
  },
  circleRed: {
    backgroundColor: '#FF6D6D',
  },
  circleYellow: {
    backgroundColor: '#FFC700',
  },
});
