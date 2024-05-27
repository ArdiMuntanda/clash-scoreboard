import React, { useEffect, useState } from 'react'
import { Text, View, StyleSheet, Modal, TouchableOpacity, FlatList, Dimensions, Platform } from 'react-native'
import RoundButton from '../components/RoundButton';
import { Fontisto } from '@expo/vector-icons';
import TeamItem from '../components/TeamItem';
import TeamForm from '../components/TeamForm';
import firebaseApp from '../firebase/firebaseApp';
import { collection, getDoc, getDocs, getFirestore, limit, query } from 'firebase/firestore';
import { color } from '../utils/colors';

const Teams = ({navigation}) => {
    const App = firebaseApp; 
    const firestore = getFirestore();
    const [modalOpen, setModal] = useState(false);
    const [teams, setTeams] = useState([]);
   
    useEffect (() => {
        const teamsQuery = query(
            collection(firestore, "Teams"),
        ); 
        try {
            getDocs(teamsQuery).then((snaps) => {
                snaps.forEach((snap) => {
                    const playersQuery= query(
                        collection(firestore, `Teams/${snap.id}/Players`),
                    );
                    getDocs(playersQuery).then((snapshot) => {
                        setTeams((previous) => { 
                            return [
                                ...previous,
                                {
                                    name: snap.data().teamName,
                                    playersNbr: snapshot.docs.length,
                            }] 
                        });
                    })
                })
    
            })
        } catch (error) {
            console.log(error)
        }

    return () => {
        setTeams([]);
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
                    <TeamForm nav={navigation} close={() => setModal(false)} />
                </View>
            </View>
        </Modal>
        <FlatList data={teams} contentContainerStyle={{flex: 1}} scrollEnabled={true}  renderItem={({item})=> <TeamItem team={item} />} style={styles.list} />
    </View>
  )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignContent: 'center',
        paddingTop: 10, 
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
    list: {
        width: "100%"
    },
    shadowAndroid: {
        elevation: 20,
        shadowColor: color.darkGray,
    }, 
    shadowIOS: {
        shadowColor: '#171717',
        shadowOffset: {width: -2, height: 4},
        shadowOpacity: 0.2,
        shadowRadius: 3,
    }

})
export default Teams