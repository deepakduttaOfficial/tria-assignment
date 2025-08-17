import {StyleSheet} from 'react-native';

export const styles = StyleSheet.create({
  header: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  cardContainer: {
    gap: 40,
    paddingHorizontal: 0,
    marginTop: 20,
  },
  headerTextContainer: {
    gap: 10,
  },
  title: {
    fontSize: 20,
  },
  xpButtonStye: {backgroundColor: '#3A2F55', paddingHorizontal: 10},
  xpTextStyle: {color: '#fff'},
  bodyTitle: {
    color: '#FFFFFF80',
    fontSize: 13,
    paddingHorizontal: 20,
  },
  carouselContainer: {},
  appList: {
    marginTop: 20,
    marginLeft: 20,
  }
});
