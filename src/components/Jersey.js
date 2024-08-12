import React from 'react'
import { Text, View, StyleSheet, TouchableOpacity, Platform } from 'react-native'
import { FontAwesome5 } from '@expo/vector-icons';
import { color } from '../utils/colors';

const Jersey = (props) => {
  return (
    <TouchableOpacity style={[styles.container, Platform.OS === "ios" ? styles.shadowIOS : styles.shadowAndroid]} onPress={() => { props.action(props.id, props.team) }}>
        <FontAwesome5 name="tshirt" size={35} color={props.color == "orange" ? color.primary : color.secondary} />
        <Text style={styles.number}>{props.number}</Text>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: "white",
        borderRadius: 30, 
        width: 60, 
        height: 60, 
        alignItems: 'center', 
        justifyContent: 'center', 
        margin: 10,  
    }, 
    icon: {
        alignItems: "center", 
        justifyContent: 'center',
    }, 
    number: {
        color: "white", 
        fontSize: 20, 
        position: "absolute", 
        top: 18,
        fontWeight: "bold"
    }, 
    shadowAndroid: {
        elevation: 20,
        shadowColor: '#52006A',
    }, 
    shadowIOS: {
        shadowColor: '#171717',
        shadowOffset: {width: -2, height: 4},
        shadowOpacity: 0.2,
        shadowRadius: 3,
    }
})

export default Jersey