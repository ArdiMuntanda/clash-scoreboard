import React from 'react'
import { StyleSheet, TouchableOpacity, Text, Dimensions, Platform } from 'react-native'

const ScoreButton = (props) => {
    function handlePress() {
        if (props.action != null) {
            props.action(props.value);
        }
    }
  return <TouchableOpacity style={[props.type === "timer" ? styles.timer : styles.pointButton, 
  Platform.OS === "ios" ? styles.shadowIOS : styles.shadowAndroid,
  !props.visible ? styles.hidden : styles.visible, {backgroundColor: `${props.bg}`}
  ]} onPress={handlePress}>
            <Text style={styles.title}>{props.text}</Text>
            
    </TouchableOpacity>
}

const styles = StyleSheet.create({
    pointButton: {
        backgroundColor: "white", 
        height: "18%", 
        gap: 5, 
        alignItems: 'center', 
        justifyContent: "center", 
        borderRadius: 5,
        width: ((Dimensions.get('window').width)/3) - 25, 
    }, 
    hidden: {
        opacity: 0, 
    },
    visible: {
        opacity: 1,
    },
    timer: {
        height: "10%", 
        gap: 5, 
        backgroundColor: "white", 
        alignItems: 'center', 
        justifyContent: "center", 
        borderRadius: 5,
        width: ((Dimensions.get('window').width)/3) - 25, 
    }, 
    title: {
        fontSize: 25,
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
export default ScoreButton