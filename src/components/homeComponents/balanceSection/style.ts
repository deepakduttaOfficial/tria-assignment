import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        marginTop: 20,
        gap: 50,
    },
    balanceContainer: {
        gap: 20
    },
    cardContainer: {
        display: 'flex',
        flexDirection: 'row',
        gap: 5,
        justifyContent: 'space-between',
    },
    balance: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    balanceText: {
        fontSize: 25,
        fontWeight: '300',
        color: '#FAFAFA66',
    },
    balanceAmount: {
        color: '#FAFAFA',
        fontSize: 30
    },
    interestContainer: {
        display: 'flex',
        flexDirection: 'row',
        gap: 10,
    },
    successText: {
        color: '#38CF1F',
        fontSize: 16,
        fontWeight: '300',
    },
    successTextDay: {
        color: '#FAFAFAB2'
    }
})