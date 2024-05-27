import React, { useState } from 'react'
import { createStackNavigator } from '@react-navigation/stack';
import Scoring from './Scoring';
import GameList from './GameList';


const Stack = createStackNavigator();

const Games = () => {
  return <Stack.Navigator initialRouteName='GameList' screenOptions={{headerShown: false}}> 
            <Stack.Screen name="GameList"  component={GameList}  />
            <Stack.Screen name="Scoring"  component={Scoring}  />
        </Stack.Navigator>
}


export default Games