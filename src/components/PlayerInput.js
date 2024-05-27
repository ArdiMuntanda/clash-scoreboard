import React, { useState } from 'react'
import { StyleSheet, TextInput, View } from 'react-native'
import { color } from '../utils/colors'

const PlayerInput = (props) => {
    const [number, setNumber] = useState("");
    const [name, setName] = useState(""); 

    function handleNumberChange(item) {
        setNumber(item); 
        props.callback(props.index, props.index, item, name);
    }
    function handleNameChange(item) {
        setName(item);
        props.callback(props.index, props.index, number, item);
    }

    function executeCallback() {
        
        console.log("callback:", number);
        console.log("callback:", name);
    }
    
  return (
    <View style={styles.container}>
        <TextInput keyboardType='numeric' placeholder='##' maxLength={3} style={[styles.input, {width: "20%"}]} value={number} onChangeText={handleNumberChange} />
        <TextInput placeholder='Enter the player name' style={[styles.input, {width:"80%"}]} value={name} onChangeText={handleNameChange}/>
    </View>
  )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row', 
        alignItems: 'center', 
        justifyContent: 'space-between',
        gap: 10,
        width: "80%"
    },
    input: {
        borderWidth: 1,
        borderColor: color.darkGray, 
        borderStyle: 'solid', 
        borderRadius: 3, 
        paddingVertical: 3, 
        paddingHorizontal: 15,
        justifyContent: 'center',
        marginTop: 1, 
        marginBottom: 15
    }
})
export default PlayerInput