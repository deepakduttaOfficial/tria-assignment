import { Dimensions, StyleSheet } from "react-native";
const {width} = Dimensions.get('window');
export const styles = StyleSheet.create({
    tweetCard: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        width: width / 4,
        borderRadius: 10
    },
    subText: {
        color: '#808080'
    }
})