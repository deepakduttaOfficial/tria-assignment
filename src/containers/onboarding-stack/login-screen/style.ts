import {StyleSheet} from 'react-native';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: '#000000',
    flex: 1,
    paddingHorizontal: 20,
    paddingBottom: 10,
  },
  textContainer: {alignItems: 'center', marginTop: 10},
  subText: {color: '#FAFAFA', fontSize: 15},
  title: {fontSize: 25, color: '#ffffff', marginTop: 20},
  imageContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  iconButton: {backgroundColor: 'transparent'},
  iconButtonText: {fontSize: 16, color: '#ffffff', fontWeight: '600'},
  modalTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  popUpStyle: {
    gap: 12,
    paddingHorizontal: 10,
    marginBottom: 30,
  },
});
