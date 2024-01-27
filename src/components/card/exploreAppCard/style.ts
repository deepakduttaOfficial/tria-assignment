import { Dimensions, StyleSheet } from "react-native";

const {width} = Dimensions.get('window');

export const styles = StyleSheet.create({
    container: {
        width: width / 4.4,
        height: width / 4.4,
        borderRadius: 10,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
    }
})