import React from 'react'
import { StyleSheet, TouchableOpacity, View } from 'react-native'
import { color } from '../utils/colors'
import { FontAwesome5 } from '@expo/vector-icons';

const RoundButton = (props) => {
  return (
    <TouchableOpacity style={styles.button} onPress={() => props.action()}>
        <FontAwesome5 name="plus" size={18} color="white" />
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
    button: {
        backgroundColor: color.primary,
        height: 50, 
        width: 50, 
        borderRadius: 25, 
        position: 'absolute', 
        bottom: 30, 
        right: 30,
        alignItems: 'center', 
        justifyContent: 'center',
        zIndex: 100,
    }, 
})
export default RoundButton