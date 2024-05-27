import React from 'react'
import { StyleSheet, View, Text } from 'react-native'

const Statistics = () => {
  return (
    <View style={styles.container}>
        <Text>Statistics Screen</Text>
    </View>
  )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center'
    }
})

export default Statistics