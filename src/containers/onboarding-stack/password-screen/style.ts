import {StyleSheet} from 'react-native';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: '#000000',
    flex: 1,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  header: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 35,
    fontWeight: '500',
  },
  subTitle: {
    color: '#FAFAFA66',
    fontSize: 16,
  },
  passwordMessageTitle: {
    color: '#FAFAFA',
    fontSize: 24
  },
  passwordCaption: {
    color: '#FFFFFF66',
    fontSize: 15,
    marginTop: 10,
  },
  bottomSection: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,
    marginBottom: 40,
  },
  buttonStyle: {
    paddingHorizontal: 80,
  },
  userNameText: {
    color: '#14AE5C',
    marginLeft: 5,
  },
  iconTextContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
  bodyContainer: {flex: 1, justifyContent: 'space-between'}
});
