import { Stack } from "expo-router";
import './globals.css'
import {useFonts} from 'expo-font';
import { useEffect } from "react";
import * as SplashScreen from 'expo-splash-screen';


// not working for some reason
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {

  

  const [fontsLoaded, error] = useFonts({
    "Poppins-Regular": require("../assets/fonts/Poppins-Regular.ttf"),
    "Poppins-Bold": require("../assets/fonts/Poppins-Bold.ttf"),
    "Poppins-SemiBold": require("../assets/fonts/Poppins-SemiBold.ttf"),
    "Poppins-Medium": require("../assets/fonts/Poppins-Medium.ttf"),
    "Poppins-Black": require("../assets/fonts/Poppins-Black.ttf"),
    "Poppins-Light": require("../assets/fonts/Poppins-Light.ttf"),
    "Poppins-ExtraBold": require("../assets/fonts/Poppins-ExtraBold.ttf"),
    "Poppins-Thin": require("../assets/fonts/Poppins-Thin.ttf"),
  })


  useEffect(()=>{
    if(error) throw error;
    if (fontsLoaded) {SplashScreen.hideAsync();}
   
  },[fontsLoaded, error])

  return <Stack screenOptions={{headerShown:false}}/>;
}
