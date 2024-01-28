import {Modal, Text, TouchableOpacity, View} from 'react-native';
import React, {Children} from 'react';

import Button from '../button';
import LinearGradientWrapper from '../linearGradient/LinearGradient';
import {styles} from './style';

interface ButtonModalProps {
  modalVisible: boolean;
  setModalVisible: React.Dispatch<React.SetStateAction<boolean>>;
  children?: React.ReactNode;
}

const ModalWrapper = ({
  modalVisible,
  setModalVisible,
  children,
}: ButtonModalProps) => {
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={modalVisible}
      onRequestClose={() => {
        setModalVisible(!modalVisible);
      }}>
      <TouchableOpacity
        activeOpacity={1}
        onPress={() => {
          setModalVisible(!modalVisible);
        }}
        style={styles.modalContainer}>
        <View style={{flex: 1}} />
        <View style={styles.contentContainer}>{children}</View>
      </TouchableOpacity>
    </Modal>
  );
};

export default ModalWrapper;
