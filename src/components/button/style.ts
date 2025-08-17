import {StyleSheet} from 'react-native';

export const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 58,
    backgroundColor: '#FAFAFA',
    paddingVertical: 16,
    paddingHorizontal: 15,
  },
  buttonText: {fontSize: 18, color: '#101010', fontWeight: '600'},
  linkButtonText: {
    color: '#FFFFFF66',
    fontSize: 15,
    fontWeight: '500',
    borderBottomWidth: 1,
    borderBottomColor: '#FFFFFF66',
    textDecorationLine: 'underline',
  },
  iconButton: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 14,
  },
  ghostButton: {
    backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 58,
    paddingVertical: 10,
    paddingHorizontal: 15,
  },
  ghostButtonText: {
    fontSize: 18,
    color: '#FAFAFA',
    fontWeight: '600',
  },
});
