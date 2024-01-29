import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    header:{
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    title: {
        fontSize: 16,
    
    },
    subText: {
        color: '#808080CC',
        fontSize: 13,
    },
    textContainer: {
        display: 'flex',
        flexWrap: 'wrap',
    },
    buttonStyle: {
        backgroundColor: '#1C1B3D',
        paddingHorizontal: 10,
    },
    carouselContainer: {paddingHorizontal: 10, gap: 40},
    xpText: {
        color: '#FFFFFF'
    }
})