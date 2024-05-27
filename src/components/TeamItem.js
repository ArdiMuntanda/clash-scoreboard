import React from 'react'
import { Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { MaterialIcons } from '@expo/vector-icons';
import { color } from '../utils/colors';

const TeamItem = (props) => {
    // console.log(props.team);
  return (
    <View style={[styles.container, Platform.OS === "ios" ? styles.shadowIOS : styles.shadowAndroid]}>
        <View style={{flexDirection: 'row', alignItems: 'center', gap: 15}}>
            <View style={styles.icon}>
                <MaterialCommunityIcons name="account-group" size={50} color={color.darkGray} />
            </View>
            <View>
                <Text style={styles.name}>{props.team.name}</Text>
                <Text style={{color: color.darkGray}}>{props.team.playersNbr} players</Text>
            </View>
        </View>
        <View style={styles.actions}>
            <TouchableOpacity><MaterialIcons name="edit" size={24} color={color.darkGray} /></TouchableOpacity>
            <TouchableOpacity><MaterialCommunityIcons name="delete" size={24} color={color.darkGray}/></TouchableOpacity>
        </View>
    </View>
  )
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: "white", 
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 13,
        borderRadius: 5,
        marginBottom: 10,
        marginTop: 10, 
        marginHorizontal: 20,
    },
    icon: {
        alignItems: 'flex-end', 
        justifyContent: "center",
        width: 52, 
        height: 52, 
        borderRadius: 26, 
        overflow: 'hidden',
        borderColor: color.darkGray, 
        borderWidth: 5, 
        borderStyle: 'solid', 
        opacity: .80
    },
    name: {
        fontSize: 20,
        fontWeight: 'bold', 
        color: color.darkGray
    },
    actions: {
        flexDirection: 'row',
        gap: 15, 
        alignItems: 'center',
        justifyContent: "center"
    }, 
    shadowAndroid: {
        elevation: 20,
        shadowColor: color.darkGray,
    }, 
    shadowIOS: {
        shadowColor: '#171717',
        shadowOffset: {width: -2, height: 4},
        shadowOpacity: 0.2,
        shadowRadius: 3,
    }
})

export default TeamItem