import React, { useEffect, useState } from 'react'
import { Text, View, StyleSheet, Modal, TouchableHighlight, TouchableOpacity, Platform, FlatList } from 'react-native'
import RoundButton from '../components/RoundButton'
import { Fontisto } from '@expo/vector-icons';
import GameForm from '../components/GameForm';
import GameItem from '../components/GameItem';
import { collection, getDocs, getFirestore, orderBy, query } from 'firebase/firestore';
import firebaseApp from '../firebase/firebaseApp';


const GameList = ({navigation}) => {
    const App = firebaseApp; 
    const firestore = getFirestore(); 
    const [modalOpen, setModal] = useState(false); 
    const [data, setData] = useState([]);

    useEffect (() => {
        const gamesQuery = query(
            collection(firestore, "Games"),
        ); 
        try {
            getDocs(gamesQuery).then((snaps) => {
                snaps.forEach((snap) => {
                    const game = snap.data();
                    setData((previous) => {
                        return [
                            ...previous, 
                            {
                                team1:{
                                    id: game.team1.id,
                                    name: game.team1.name
                                },
                                team2:{
                                    id: game.team2.id, 
                                    name: game.team2.name
                                },
                                type: game.type,
                                min_per_period: game.min_per_period,
                                period_nbr: game.period_nbr,
                                is_played: game.is_played
                            }
                        ]
                    })
                })
    
            })
        } catch (error) {
            console.log(error)
        }

        return () => {
            setData([]);
        }
        
    }, []);

  return (
    <View style={styles.container}>
        <RoundButton action={() => {setModal(true)}} />
        <Modal animationType="slide" 
        transparent={true} visible={modalOpen}  >
            <View style={styles.modalSection}>
                <View style={[styles.modalBloc, Platform.OS === "ios" ? styles.shadowIOS : styles.shadowAndroid]}>
                    <TouchableOpacity onPress={() =>setModal(false)} style={[styles.modalCloser]} >
                        <Fontisto name="close-a" size={22} color="black" />
                    </TouchableOpacity>
                    <GameForm nav={navigation} close={() => setModal(false)} />
                </View>
            </View>
        </Modal>
        <FlatList data={data} contentContainerStyle={{flex: 1}} renderItem={({item}) => <GameItem data={item} />} />

    </View>
  )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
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
export default GameList