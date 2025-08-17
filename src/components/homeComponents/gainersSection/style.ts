import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    cardContainer: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    firstSection: {
        display: 'flex',
        flexDirection: 'row',
        gap: 20,
        alignItems: 'center',
    },
    textImageContainer: {
        display: 'flex',
        flexDirection: 'row',
        gap: 20
    },
    title: {
        fontSize: 17,
        color: '#FAFAFA'
    },
    subText: {
        fontSize: 14,
        color: '#FAFAFA99'
    },
    successText: {
        color: '#32B853',
        fontSize: 13,
        textAlign: 'right'
    },
    textContainer: {
        gap: 5
    },
})