import React from 'react'
import { Text, View, StyleSheet, Dimensions } from 'react-native'

const TeamScoreBloc = (props) => {
  return (
    <View style={styles.container}>
        <Text style={styles.team}>{props.teamName}</Text>
        <Text style={styles.points}>{props.score}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
    container: {
        height: "18%", 
        width: ((Dimensions.get('window').width)/3) - 25, 
        alignItems: 'center',
    },
    team: {
        fontSize: 16, 
        fontWeight: "bold",
        textTransform: "uppercase", 
        textAlign: 'center',
    }, 
    points: {
        fontSize: 25, 
        fontWeight: "bold"
    }
})

export default TeamScoreBloc