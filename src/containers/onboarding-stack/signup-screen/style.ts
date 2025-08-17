import {PixelRatio, StyleSheet} from 'react-native';
export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
    paddingHorizontal: 20,
    paddingVertical: 10,
    paddingBottom: 20,
    position: 'relative',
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
  bodyContainer: {
    // flex: 1,
    marginTop: 30,
  },
  bottomSection: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,
    backgroundColor: '#000000',
    paddingBottom: 20,
  },
  buttonStyle: {
    paddingHorizontal: 80,
    marginBottom: 20,
  },
  termsAndConditionsText: {
    fontSize: 15,
    color: '#FFFFFF66',
    position: 'relative',
  },
  animationContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
  },
  userNameInput: {
    height: 52,
    margin: 12,
    borderWidth: 1,
    backgroundColor: '#FFFFFF0D',
    borderRadius: 12,
    paddingHorizontal: 25,
    width: '100%',
  },
  formInput: {
    position: 'relative',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  placeHolder: {
    position: 'absolute',
    right: 25,
    color: '#FAFAFA33',
  },
  userNameContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
  freeButton: {
    backgroundColor: '#3D9DE1',
    paddingVertical: 8,
    paddingHorizontal: 20,
  },
  userNameText: {
    color: '#14AE5C',
    marginLeft: 5,
  },
  iconTextContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  textWhite: {color: 'white'}
});
