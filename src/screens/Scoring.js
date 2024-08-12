import React, { useEffect, useState } from 'react'
import { Text, View, StyleSheet, TouchableOpacity, Dimensions, Platform, FlatList, Modal } from 'react-native'
import Jersey from '../components/Jersey'
import ScoreButton from '../components/ScoreButton'
import { FontAwesome5 } from '@expo/vector-icons';
import TeamScoreBloc from '../components/TeamScoreBloc';
import { color } from '../utils/colors';
import Timer from '../components/Timer';
import { collection, getDocs, getFirestore, orderBy, query } from 'firebase/firestore';
import firebaseApp from '../firebase/firebaseApp';
import { Fontisto } from '@expo/vector-icons';


const Scoring = ({route, navigation}) => {
    const App = firebaseApp; 
    const firestore = getFirestore(); 
    const [home, setHome] = useState({
        id: null,
        name: null, 
        players: []
    });
    const [guest, setGuest] = useState({
        id: null,
        name: null, 
        players: []
    });
    const {team1, team2, min_per_period, type, period_nbr} = route.params;
    const [actions, setActions] = useState([]);
    const [action, setAction] = useState({
        team: null, 
        player: null, 
        action: null 
    });
    const [actionFinished, setActionFinished] = useState(true);
    const [modalOpen, setModal] = useState(false);

    useEffect(() => {   
        const teamsQuery = query(
            collection(firestore, "Teams"),
        ); 

        try {
            getDocs(teamsQuery).then((snaps) => {
                snaps.forEach((snap) => { 
                    const team = snap.data(); 
                    if (snap.id == team1.id) {
                        const playersQuery = query(collection(firestore, `Teams/${snap.id}/Players`));
                        try {
                            getDocs(playersQuery).then((res) => {
                                let players = []; 
                                res.forEach((player) => {
                                    const playerData = player.data();
                                    players.push({
                                        id: player.id, 
                                        name: playerData.name , 
                                        number: playerData.number
                                    })
                                })

                                setHome({
                                    name: team.teamName, 
                                    id: snap.id,
                                    players: players
                                })
                            })
                        } catch (error) {
                            console.log(error)
                        } 

                    } else if (snap.id == team2.id) {
                        const playersQuery = query(collection(firestore, `Teams/${snap.id}/Players`));
                        try {
                            getDocs(playersQuery).then((res) => {
                                let players = []; 
                                res.forEach((player) => {
                                    const playerData = player.data();
                                    players.push({
                                        id: res.id, 
                                        name: playerData.name , 
                                        number: playerData.number
                                    })
                                })

                                setGuest({
                                    name: team.teamName, 
                                    id: snap.id,
                                    players: players
                                })
                            })
                        } catch (error) {
                            console.log(error)
                        } 
                    } 
                })
            })
        } catch (error) {
            console.log(error);
        }

    } , [])

    function handleActionClick(value) {
        console.log("action click"+ value)
        setAction((prev) => {
            return {
                team: prev.team,
                player: prev.player,
                action: value
            }
        })
        if(actionFinished) {
            // starting by clicking on the action 
            setActionFinished(false)
        } else {
            console.log("action clicked second")
            // starting by clicking on the player jersey
            addToActions(action);

            setActionFinished(true);
            setAction({
                team: null,
                player: null,
                action: null
            }); 

        }

    }

    function handlePlayerClick(player, team) {
        console.log(player)
        setAction((previous) => {
            return {
                action: previous.action,
                player: player,
                team: team,
            }
        })

        if(!actionFinished) {
            // starting by clicking on the action
            addToActions(action); 

            setActionFinished(true);
            setAction({
                team: null,
                player: null,
                action: null
            }); 
        } else {
            // starting by clicking on the player jersey
            setActionFinished(false)
        }

    }

    function addToActions(action) {
        console.log(action);
        setActions((previous) => {
            return [
                ...previous, 
                action
            ]
        })

    }
  return <>
    <View style={styles.wrapper} >
        <Modal animationType="slide" 
        transparent={true} visible={modalOpen}  >
            <View style={styles.modalSection}>
                <View style={[styles.modalBloc, Platform.OS === "ios" ? styles.shadowIOS : styles.shadowAndroid]} >
                    <TouchableOpacity onPress={() =>setModal(false)} style={[styles.modalCloser]} >
                        <Fontisto name="close-a" size={22} color="black" />
                    </TouchableOpacity>
                    
                </View>
            </View>
        </Modal>
        <View>
            <FlatList contentContainerStyle={{flex: 1, justifyContent: 'space-around', flexDirection: 'row'}} style={styles.jerseyContainer1}  data={home.players}  scrollEnabled={false}  renderItem={({item})=> <Jersey team={home.id} id={item.id} name={item.name} number={item.number} action={handlePlayerClick} color="orange" />} />
            
        </View>
        <View style={styles.pointContainer} >
            <ScoreButton text="3" visible={true} bg={color.paleOrange} value={3} action={handleActionClick} />
            <ScoreButton text="2" visible={true} bg={color.paleOrange} value={2} action={handleActionClick}/>
            <ScoreButton text="1" visible={true} bg={color.paleOrange} value={1} action={handleActionClick}/>

            <ScoreButton text="FOL" visible={true} bg={color.paleOrange} value={0} action={handleActionClick}/>
            <TeamScoreBloc teamName={team1.name} score={0} />
            <ScoreButton text="SUB" visible={true} bg={color.paleOrange} action={() => {setModal(true)}} />

            <ScoreButton text="" visible={false} bg={color.paleBlue} action={null} />
            <Timer minute={min_per_period} period={period_nbr} bg="white"/>
            <ScoreButton text="" visible={false} bg={color.paleBlue} action={null} />

            <ScoreButton text="FOL" visible={true} bg={color.paleBlue} value={0} action={handleActionClick}/>
            <TeamScoreBloc teamName={team2.name} score={0} />
            <ScoreButton text="SUB" visible={true} bg={color.paleBlue} action={() => {setModal(true)}} />

            <ScoreButton text="3" visible={true} bg={color.paleBlue} value={3} action={handleActionClick}/>
            <ScoreButton text="2" visible={true} bg={color.paleBlue} value={2} action={handleActionClick}/>
            <ScoreButton text="1" visible={true} bg={color.paleBlue} value={1} action={handleActionClick}/>
        </View>
        <View style={styles.jerseyContainer1}>
            <View>
                <FlatList contentContainerStyle={{justifyContent: 'space-around', flexDirection: 'row'}} style={styles.jerseyContainer1}  data={guest.players}  scrollEnabled={false}  renderItem={({item})=> <Jersey team={guest.id} id={item.id} name={item.name} number={item.number} action={handlePlayerClick} color="blue" />} />
                
            </View>
            
        </View>
        <View style={styles.bottom} >
            <TouchableOpacity style={[styles.bottomBtn1, Platform.OS === "ios" ? styles.shadowIOS : styles.shadowAndroid]}><FontAwesome5 name="list" size={22} color="black" /></TouchableOpacity>

            <View style={[styles.bottomBtn2, Platform.OS === "ios" ? styles.shadowIOS : styles.shadowAndroid]}><Text>Event here</Text></View>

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
        width: "100%", 
        paddingHorizontal: 5, 
        height: 85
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
        height: 70, 
        flexDirection: 'row', 
        justifyContent: 'space-evenly', 
        alignItems: 'center', 
        width: Dimensions.get('window').width,
        gap: 15, 
        paddingHorizontal: 10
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
    }, 
    modalCloser: {
        position: 'absolute',
        top: 20, 
        right: 20
    }, 
    modalSection: {
        flex:1, 
        backgroundColor: "transparent"
    }, 
    modalBloc: {
        paddingVertical: 50, 
        paddingHorizontal: 20,
        height: "75%",
        width: "100%",
        backgroundColor: "white",
        position: 'absolute',
        bottom: -5, 
        borderRadius: 5,
        marginTop: 20
    }, 
})

export default Scoring