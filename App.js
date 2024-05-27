import 'react-native-gesture-handler';
import {createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { NavigationContainer } from '@react-navigation/native';
import Games from './src/screens/Games';
import Teams from './src/screens/Teams';
import Header from './src/components/Header';
import { color } from './src/utils/colors';
import Statistics from './src/screens/Statistics';

const Tab = createMaterialTopTabNavigator(); 
export default function App() {
  return (
    <NavigationContainer>
      <Header />
      <Tab.Navigator initialRouteName='Games' screenOptions={{tabBarIndicatorStyle: {backgroundColor: color.primary}}}>
        <Tab.Screen name="Teams" component={Teams} />
        <Tab.Screen name="Games"  component={Games} />
        <Tab.Screen name="Statistics"  component={Statistics} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

