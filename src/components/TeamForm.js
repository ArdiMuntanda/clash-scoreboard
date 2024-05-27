import React, { useState } from 'react'
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { color } from '../utils/colors';
import { FontAwesome5 } from '@expo/vector-icons';
import PlayerInput from './PlayerInput';
import CustomButton from './CustomButton';
import firebaseApp from '../firebase/firebaseApp';
import { addDoc, collection, getFirestore } from 'firebase/firestore';


const TeamForm = (props) => {
    const app = firebaseApp; 
    const firestore= getFirestore(); 
    const [teamName, setTeamName] = useState(''); 
    const [players, setPlayers]= useState([{
        id: 0,
        number: "", 
        name: "", 
    }]);    
    
    
    function spawnPlayer() {
        setPlayers((previous) => {
            const next = [
                ...previous,
                {
                    id: previous[previous.length-1].id + 1,
                    name: "",
                    number: ""
                }
            ]
            return next; 
        })
    }

    function handlePlayers(index,id, number, name) {
        setPlayers((previous) =>{
            previous[index] = {
                id: id, 
                number: number, 
                name: name
            }
            const next= previous;
            return next; 
        })
        console.log(players);
    }

    function handleFormSubmit() {

        const ref = collection(firestore, "Teams"); 
        addDoc(ref, {teamName: teamName})
        .then((data) => { 
            const ref2 = collection(firestore, `Teams/${data.id}/Players`);
            try {
                players.forEach((player) => {
                    addDoc(ref2, {
                        number: player.number,
                        name: player.name
                    })
                })

                props.close();
                props.nav.navigate("Teams");
            } catch {
                console.log("issue while saving players")
            }
            
        }).catch((error) => {
            console.log('teamName:', error)
        })
    }    
  return (
    <View style={styles.container}>
        <Text style={styles.title}>New Team</Text>
        <ScrollView>
            <Text>Team Name</Text>
            <TextInput value={teamName} style={styles.textInput}  onChangeText={(item) => setTeamName(item)}  placeholder='Enter a team name' />

            <View style={styles.playerSection}>
                <Text style={{fontWeight: "bold", fontSize: 18}}>Player</Text>
                <TouchableOpacity  onPress={spawnPlayer}>
                    <FontAwesome5 name="plus" size={18} color={color.darkGray} />
                </TouchableOpacity>
            </View>
        {players.map((player, index) => {
            return (<PlayerInput key={player.id} callback={handlePlayers} index={index}  />);
        })}
        </ScrollView>
        <CustomButton title="Save" action={handleFormSubmit} />
    </View>
  )
}

const styles = StyleSheet.create({
    title: {
        fontSize: 22, 
        fontWeight: "bold",
        marginBottom: 15
    },
    textInput: {
        borderWidth: 1,
        borderColor: color.darkGray, 
        borderStyle: 'solid', 
        borderRadius: 3, 
        paddingVertical: 3, 
        paddingHorizontal: 15,
        justifyContent: 'center',
        width: "80%", 
        marginTop: 1, 
        marginBottom: 15
    }, 
    playerSection: {
        flexDirection: 'row',
        width: "90%",
        alignItems: 'center',
        justifyContent: 'space-between', 
        marginBottom: 20,
        marginTop: 5        
    }
})

export default TeamForm