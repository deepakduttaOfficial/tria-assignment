import {StyleSheet} from 'react-native';

export const styles = StyleSheet.create({
  cardContainer: {
    borderWidth: 0.3,
    borderColor: '#808080',
    gap: 20
  },
  header: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 16,
    color: '#808080'
  },
  subText: {
    color: '#808080',
    fontSize: 13,
  },
  textContainer: {
    display: 'flex',
    flexWrap: 'wrap',
  },
  userNameContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10
  },
});
