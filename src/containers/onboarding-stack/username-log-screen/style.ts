import {StyleSheet} from 'react-native';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: '#000000',
    flex: 1,
    paddingHorizontal: 20,
    paddingBottom: 10,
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
  credential: {
    color: '#FFFFFF',
    fontSize: 24,
    marginBottom: 20,
  },
  passwordContainer: {
    gap: 10,
  },
  headerContainer: {flex: 1, justifyContent: 'space-between'}
});
