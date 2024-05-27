import React, { useState } from 'react'
import { Text, View, StyleSheet, TouchableOpacity, Dimensions, Platform } from 'react-native'
import Jersey from '../components/Jersey'
import ScoreButton from '../components/ScoreButton'
import { FontAwesome5 } from '@expo/vector-icons';
import TeamScoreBloc from '../components/TeamScoreBloc';
import { color } from '../utils/colors';
import Timer from '../components/Timer';

const Scoring = ({route, navigation}) => {
    const {team1, team2, min_per_period, type, period_nbr} = route.params;
    const [actions, setActions] = useState([]);
    const [action, setAction] = useState(null);
    const [actionFinished, setActionFinished] = useState(true);

    function handleActionClick(value) {
        console.log("action click"+ value)
        if(actionFinished) {
            // starting by clicking on the action 
            setAction({
                team: null,
                player: null,
                action: value
            })
            setActionFinished(false)
        }
        // startin by clicking on the player jersey
    }

    function handlePlayerClick(player, team) {
        console.log("player click"+ player)

        if(action != null && !actionFinished) {
            // starting by clicking on the action
            setAction((previous) => {
                return {
                    ...previous,
                    team: team,
                    player: player,
                }
            })
    
            setActions((previous) => {
                return [
                    ...previous, 
                    action
                ]
            })

            console.log(action)
            setActionFinished(true);
        } else if (action == null && actionFinished) {
            // starting by clicking on the player jersey
        }

    }
  return <>
    <View style={styles.wrapper} >
        <View style={styles.jerseyContainer1}>
            <Jersey color="orange" number={5} action={handlePlayerClick} />
            <Jersey color="orange" number={3} action={handlePlayerClick} />
            <Jersey color="orange" number={1} action={handlePlayerClick} />
            <Jersey color="orange" number={4} action={handlePlayerClick} />
            <Jersey color="orange" number={2} action={handlePlayerClick} />
        </View>
        <View style={styles.pointContainer} >
            <ScoreButton text="3" visible={true} bg={color.paleOrange} value={3} action={handleActionClick} />
            <ScoreButton text="2" visible={true} bg={color.paleOrange} value={2} action={handleActionClick}/>
            <ScoreButton text="1" visible={true} bg={color.paleOrange} value={1} action={handleActionClick}/>

            <ScoreButton text="FOL" visible={true} bg={color.paleOrange} value={0} action={handleActionClick}/>
            <TeamScoreBloc teamName={team1.name} score={0} />
            <ScoreButton text="SUB" visible={true} bg={color.paleOrange}/>

            <ScoreButton text="" visible={false} bg={color.paleBlue}/>
            <Timer minute={min_per_period} period={period_nbr} bg="white"/>
            <ScoreButton text="" visible={false} bg={color.paleBlue}/>

            <ScoreButton text="FOL" visible={true} bg={color.paleBlue} value={0} action={handleActionClick}/>
            <TeamScoreBloc teamName={team2.name} score={0} />
            <ScoreButton text="SUB" visible={true} bg={color.paleBlue}/>

            <ScoreButton text="3" visible={true} bg={color.paleBlue} value={3} action={handleActionClick}/>
            <ScoreButton text="2" visible={true} bg={color.paleBlue} value={2} action={handleActionClick}/>
            <ScoreButton text="1" visible={true} bg={color.paleBlue} value={1} action={handleActionClick}/>
        </View>
        <View style={styles.jerseyContainer2}>
            <Jersey color="blue" number={5} action={handlePlayerClick} />
            <Jersey color="blue" number={3} action={handlePlayerClick} />
            <Jersey color="blue" number={1} action={handlePlayerClick} />
            <Jersey color="blue" number={4} action={handlePlayerClick} />
            <Jersey color="blue" number={2} action={handlePlayerClick} />
        </View>
        <View style={styles.bottom} >
            <TouchableOpacity style={[styles.bottomBtn1, Platform.OS === "ios" ? styles.shadowIOS : styles.shadowAndroid]}><FontAwesome5 name="list" size={22} color="black" /></TouchableOpacity>
            <View style={[styles.bottomBtn2, Platform.OS === "ios" ? styles.shadowIOS : styles.shadowAndroid]}><Text>Events here</Text></View>
            <TouchableOpacity style={[styles.bottomBtn3, Platform.OS === "ios" ? styles.shadowIOS : styles.shadowAndroid]}><FontAwesome5 name="undo" size={20} color="black" /></TouchableOpacity>
        </View>
    </View>
  </>
}

const styles = StyleSheet.create({
    wrapper: {
        flex: 1, 
        flexDirection: "column",
    },
    jerseyContainer1: {
        flexDirection: 'row',
        justifyContent: "space-around", 
        width: "100%", 
        paddingHorizontal: 5, 
    }, 
    jerseyContainer2: {
        flexDirection: 'row',
        justifyContent: "space-around", 
        width: "100%", 
        paddingHorizontal: 5,
    }, 
    pointContainer: {
        flex: 1, 
        flexDirection: 'row', 
        alignItems: 'center', 
        justifyContent: 'space-evenly', 
        gap: 10,
        paddingHorizontal: 10,
        paddingVertical: 10,
        width: Dimensions.get('window').width, 
        flexWrap: "wrap",  
    }, 
    bottom: {
        height: 75, 
        flexDirection: 'row', 
        justifyContent: 'space-evenly', 
        alignItems: 'center', 
        width: Dimensions.get('window').width,
        gap: 15, 
        paddingHorizontal: 10,
    }, 
    bottomBtn1:{
        flex: 1, 
        backgroundColor: "white", 
        height: "80%", 
        alignItems: 'center', 
        justifyContent: "center", 
        borderRadius: 5,
    },
    bottomBtn2:{
        flex: 2,
        backgroundColor: "white", 
        height: "80%",
        alignItems: 'center', 
        justifyContent: "center", 
        borderRadius: 5,
    },
    bottomBtn3:{
        flex: 1,
        backgroundColor: "white", 
        height: "80%",
        alignItems: 'center', 
        justifyContent: "center", 
        borderRadius: 5,
    }, 
    shadowAndroid: {
        elevation: 20,
        shadowColor: '#171717',
    }, 
    shadowIOS: {
        shadowColor: '#171717',
        shadowOffset: {width: -2, height: 4},
        shadowOpacity: 0.2,
        shadowRadius: 3,
    }
})

export default Scoring