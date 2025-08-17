import {
  View,
  Text,
  ViewStyle,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
  Touchable,
  TouchableWithoutFeedback,
  KeyboardAvoidingViewProps,
} from 'react-native';
import React from 'react';
import {styles} from './style';

interface BodyContainerProps extends KeyboardAvoidingViewProps {
  children?: React.ReactNode;
  style?: ViewStyle;
  isKeyboardView?: boolean;
}

export const BodyContainer = ({
  children,
  style,
  isKeyboardView,
  ...props
}: BodyContainerProps) => {
  const renderComponent = () => {
    switch (isKeyboardView) {
      case true:
        return (
          <KeyboardAvoidingView
            style={[styles.container, style]}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            {...props}>
            <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
              {children}
            </TouchableWithoutFeedback>
          </KeyboardAvoidingView>
        );

      default:
        return <View style={[styles.container, style]}>{children}</View>;
    }
  };
  return renderComponent();
};
