import {StyleSheet} from 'react-native';

export const styles = StyleSheet.create({
  formInput: {
    position: 'relative',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeHolder: {
    position: 'absolute',
    right: 25,
    color: '#FAFAFA33',
    // top: 6
  },
  userNameInput: {
    height: 52,
    margin: 12,
    borderWidth: 1,
    backgroundColor: '#FFFFFF0D',
    borderRadius: 12,
    paddingHorizontal: 25,
    width: '100%',
    color: 'white',
  },
  label: {
    color: '#FFFFFF66',
    alignSelf: 'flex-start',
  },
  iconStyle: {height: 20, width: 20}
});
