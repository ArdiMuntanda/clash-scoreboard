import React from 'react'
import { Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { color } from '../utils/colors';
import { MaterialIcons } from '@expo/vector-icons';
import { FontAwesome } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

const GameItem = (props) => {
    const nav = useNavigation(); 
  return (
    <View style={[styles.container, Platform.OS === "ios" ? styles.shadowIOS : styles.shadowAndroid]}>
        <View style={styles.row}>
            <View style={styles.borderCol}>
                <View style={styles.icon}>
                    <MaterialCommunityIcons name="account-group" size={60} color={color.darkGray} />
                </View>
                <Text style={styles.teamName}>{props.data.team1.name}</Text>
            </View>
            <View>
                <Text style={styles.versus}>VS</Text>
            </View>
            <View style={styles.borderCol}>
                <View style={[styles.icon, {borderColor: color.darkGray}]}>
                    <MaterialCommunityIcons name="account-group" size={60} color={color.darkGray} />
                </View>
                <Text style={styles.teamName}>{props.data.team2.name}</Text>
            </View>
        </View>
        <View style={styles.line}></View>
        <View style={styles.actions}>
            <Text>
                {!props.data.is_played ? 'Pending ...'   
                : 'Game played'
                }
            </Text>
            <View style={styles.row2}>
                <TouchableOpacity><MaterialIcons name="edit" size={20} color={color.darkGray} /></TouchableOpacity>
                <TouchableOpacity><MaterialCommunityIcons name="delete" size={20} color={color.darkGray}/></TouchableOpacity>
                {!props.data.is_played && 
                    <TouchableOpacity onPress={()=> nav.navigate("Scoring", {screen: "GameList", ...props.data}) }><FontAwesome name="play" size={16} color={color.primary} /></TouchableOpacity>
                }
            </View>
        </View>
    </View>
  )
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: "white",
        width: "90%", 
        borderRadius: 5, 
        paddingVertical: 15, 
        paddingHorizontal: 20,
        marginHorizontal: 20, 
        marginTop: 20
    }, 
    row: {
        flexDirection: 'row', 
        justifyContent: 'center', 
        alignItems: 'center', 
        gap: 25
    },
    borderCol: {
        flexDirection: 'column', 
        alignItems: "center"
    },
    icon: {
        alignItems: 'center', 
        justifyContent: "center",
        width: 60, 
        height: 60, 
        borderRadius: 30, 
        overflow: 'hidden',
        borderColor: color.darkGray, 
        borderWidth: 5, 
        borderStyle: 'solid', 
        opacity: .80
    },
    versus: {
        fontSize: 18, 
        fontWeight: 'bold'

    }, 
    teamName: {
        margin: 5,
        fontWeight: 'bold'
    }, 
    actions: {
        flexDirection: 'row', 
        justifyContent: "space-between",
        alignItems: 'center',

    }, 
    row2: {
        flexDirection: 'row',
        alignItems: 'center', 
        gap: 15, 
    },
    line: {
        flex: 1, 
        backgroundColor: color.lightGray, 
        height: 1, 
        marginVertical: 5
    },
    shadowAndroid: {
        shadowColor: '#171717',
        shadowOpacity: 0.44,
        shadowRadius: 10.32,
        elevation: 16,  
    }, 
    shadowIOS: {
        shadowColor: '#171717',
        shadowOffset: {width: -2, height: 4},
        shadowOpacity: 0.2,
        shadowRadius: 3,
    }

})
export default GameItem