import React from 'react'
import { Text, TouchableOpacity, View, StyleSheet } from 'react-native'
import { color } from '../utils/colors'

const CustomButton = (props) => {
  return (
    <TouchableOpacity  style={[styles.container, {backgroundColor: `${props.color == "orange" ? color.primary : color.secondary}`}]} onPress={() => props.action()} >
        <Text style={styles.title}>{props.title}</Text>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
    container: {
        paddingVertical: 8,
        width:"70%", 
        marginTop: 15, 
        alignItems: 'center',
        borderRadius: 3
    }, 
    title: {
        color: "white",   
        textAlign: 'center' 
    }
})
export default CustomButton