import {View, Text} from 'react-native';
import React, {forwardRef} from 'react';
import ActionSheet, {
  ActionSheetProps,
  ActionSheetRef,
} from 'react-native-actions-sheet';
import { styles } from './style';

interface CustomActionSheetProps extends ActionSheetProps {
  children: React.ReactNode;
  actionSheetRef?: React.Ref<ActionSheetRef>;
}

const CustomActionSheet = ({
  children,
  actionSheetRef,
  ...props
}: CustomActionSheetProps) => {
  return (
    <ActionSheet
      id={'sheetId'}
      gestureEnabled={true}
      ref={actionSheetRef}
      closable
      containerStyle={styles.containerStyle}
      {...props}>
      {children}
    </ActionSheet>
  );
};

export default CustomActionSheet;
