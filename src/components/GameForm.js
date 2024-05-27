import React, { useEffect, useState } from 'react'
import { StyleSheet, View, Text} from 'react-native'
import CustomButton from './CustomButton'; 
import { Dropdown } from 'react-native-element-dropdown';
import NumericInput from 'react-native-numeric-input';
import firebaseApp from '../firebase/firebaseApp';
import {addDoc, collection, doc, getDocs, getFirestore, query, setDoc} from 'firebase/firestore'; 


const GameForm = (props) => {
    const App = firebaseApp; 
    const firestore = getFirestore(); 
    
    const [team1, setTeam1] = useState("");
    const [team2, setTeam2] = useState("");
    const [type, setType] = useState("");
    const [minute, setMinute] = useState(5); 
    const [period, setPeriod] = useState(4); 
    
    const [teams, setTeams] = useState([]);
    const types = [{label: "CBC-5vs5", value: "5vs5"}, {label: "CBC-3vs3", value: "3vs3"}]
    
    useEffect(() => {
        const teamsQuery = query(
            collection(firestore, "Teams"),
        ); 

        try {
            getDocs(teamsQuery).then((snaps) => {
                snaps.forEach((team) => {
                    setTeams((previous)=> {
                        return [
                            ...previous,
                            {
                                label: team.data().teamName, 
                                value: {id: team.id, name: team.data().teamName}
                            }
                        ]
                    })
                })
            })
        } catch (error) {
            console.log(error); 
        }
    }, [])

    function handleSave () {
        // Save Game setting logic 
        const ref = collection(firestore, "Games")
       const data = {
            team1: team1,
            team2: team2, 
            type: type,
            min_per_period: minute,
            period_nbr: period,
            is_played: false,   
        }
        console.log(data)
       addDoc(ref, data).then(() => {
            console.log('Document writen');
            props.close(); 
        }).catch((error) => {
            console.log(error)
        })
    }

    function handleStart() {
        // Start Game logic 
        props.nav.navigate("Scoring")
    }

    
    function handleFormChange(e) {
        const {name,value} = e.target;
        setFormValues((old) => {
            return {
                ...old, 
                [name]: value
            }
        })
    } 
  return (
    <View style={styles.container}>
        <Text style={styles.title}>New Game</Text>

        <Text>Home Team</Text>
        <Dropdown data={teams} placeholder='Choose a team' value={team1}   onChange={(item) => setTeam1(item.value)} labelField="label"
        valueField="value" style={styles.dropdown} />

        <Text>Guest Team</Text>
        <Dropdown data={teams} placeholder='Choose a team' value={team2}   onChange={(item) => setTeam2(item.value)} labelField="label"
        valueField="value" style={styles.dropdown} />

        <Text>Type of game</Text>
        <Dropdown data={types} placeholder='Choose a type' value={type}   onChange={(item) => setType(item.value)} labelField="label"
        valueField="value" style={[styles.dropdown, {width: "50%"}]} />

        <View style={styles.nbrContainer}>
            <Text>Minute per periode </Text>
            <NumericInput value={minute} totalHeight={34}   containerStyle={styles.numInput} inputStyle={{borderColor: "black"  , fontSize: 18}} minValue={5} maxValue={15} onChange={(item) => setMinute(item)} />
        </View>
        <View style={styles.nbrContainer}>
            <Text>Number of period </Text>
            <NumericInput value={period} totalHeight={34}   containerStyle={styles.numInput} inputStyle={{borderColor: "black"  , fontSize: 16}} minValue={1} maxValue={8} onChange={(item) =>setPeriod(item)} />
        </View>
        

        <View style={styles.buttonContainer}>
            <CustomButton color="blue" title="Save" action={handleSave} />
            <CustomButton color="orange" title="Start Now" action={handleStart} />
        </View>
    </View>
  )
}

const styles = StyleSheet.create({
    container: {
        flex: 1, 
    },
    title: {
        fontSize: 22,
        fontWeight: "bold",
        marginBottom: 15
    },
    buttonContainer: {
        alignItems: 'center'
    }, 
    dropdown: {
        borderColor: "black", 
        borderWidth: 1, 
        borderStyle: 'solid', 
        borderRadius: 3, 
        paddingHorizontal: 10,
        width: "80%", 
        marginBottom: 15, 
        marginTop: 1
    },
    numInput: {
        borderColor: "black", 
        borderRadius: 3,
        backgroundColor: "#e3e2de"
    }, 
    nbrContainer: {
        flexDirection: "row",
        alignItems: "center",
        gap: 20, 
        marginBottom: 15
    }

})
export default GameForm