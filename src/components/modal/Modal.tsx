import {View, Text, Modal} from 'react-native';
import React, { Children } from 'react';
import LinearGradientWrapper from '../linearGradient/LinearGradient';
import Button from '../button';
import { styles } from './style';

interface ButtonModalProps {
  modalVisible: boolean;
  setModalVisible: React.Dispatch<React.SetStateAction<boolean>>;
  children?: React.ReactNode
}

const ModalWrapper = ({modalVisible, setModalVisible, children}: ButtonModalProps) => {
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={modalVisible}
      onRequestClose={() => {
        setModalVisible(!modalVisible);
      }}>
      <View style={styles.modalContainer}>
        <View style={{flex: 1}} />
        <View
          style={styles.contentContainer}>
          {children}
        </View>
      </View>
    </Modal>
  );
};

export default ModalWrapper;
