import React from "react";
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ListScreen from "./src/Screens/ListScreen/ListScreen";
import DetailScreen from "./src/Screens/DetailScreen/DetailScreen";
import SplashScreen from "./src/Screens/SplashScreen/SplashScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer >
      <Stack.Navigator initialRouteName="Splash" screenOptions={{headerShown: false}} >
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="List" component={ListScreen} />
        <Stack.Screen name="Detail" component={DetailScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  )
}