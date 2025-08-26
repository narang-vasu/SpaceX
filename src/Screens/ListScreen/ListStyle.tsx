import { Dimensions, StyleSheet } from "react-native";

export const ListStyle = StyleSheet.create({
    conatiner1: {
        flex: 1,
        padding: 12,
    },
    input: { 
        height: 44,
        borderRadius: 8, 
        paddingHorizontal: 12, 
        backgroundColor: '#f5f5f5',
        marginBottom: 8,
        color: '#000',
        borderColor: '#808080',
        borderWidth: 1
    },
    renderBtn: { 
        flexDirection: 'row',
        padding: 12, 
        borderBottomWidth: 1, 
        borderColor: '#eee'
    },
    img1: { 
        width: 64,
        height: 64,
        borderRadius: 6,
        backgroundColor: '#ddd'
    },
    section: { 
        marginLeft: 12, 
        justifyContent: 'center', 
        flex: 1 
    },
    text1: { 
        fontSize: 16,
        fontWeight: '600',
        color: '#000'
    },
    text2: { 
        color: '#666',
        fontSize: 14,
        fontWeight: '400'
    },
    text3: {
        color: '#000',
        fontSize: 16,
        fontWeight: '600'
    },
    footerSection: {
        flex: 1,
        justifyContent: 'center',
        alignSelf: 'center',
        marginTop: Dimensions.get('screen').height * 0.4
    },
    text4: {
        alignSelf: 'center',
        fontSize: 14,
        fontWeight: '400'
    }
})