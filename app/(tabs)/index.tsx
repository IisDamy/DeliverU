import { Text, View , StatusBar, TextInput, TouchableOpacity} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { FlatList, ScrollView } from "react-native";
import { useState } from "react";
import {images} from "../../constants/index";
import { Image } from "react-native";
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import Fontisto from '@expo/vector-icons/Fontisto';
import SearchBar from "../components/SearchBar";

export default function Index() {

const [activeSortItem, setActiveSortItem] = useState('recent');

 const CATEGORIES = [
  {name: 'Jollof Rice', logo: 'FRIED_CHICKEN'},
  {name: 'Shawarma', logo: 'BURGER'},
  {name: 'Swallow', logo: 'PIZZA'},
  {name: 'Desserts', logo: 'DESSERT'},
  {name: 'Drinks', logo: 'DRINKS'},
  {name: 'Bookings', logo: 'NOODLES'},
]

const List = [
  'recent','favorite','rating','popular',
  'trending',
]

const Resturants = [
  {name:'item 7'},
  {name: 'nutri c'},
  {name: "uchi's"}
]
// add all icons later3.
// spalsh screen not working
// make pressable
  return (
   <SafeAreaView className="flex items-center justify-center">
      <StatusBar
        barStyle="light-content"
        translucent
        className="bg-green-100"
      />
      <View className="bg-green-100 px-2 w-screen flex items-center justify-center
      self-center z-[-1] absolute top-7 py-3 pb-7">
      <View className="flex flex-row justify-between w-full items-center">
        <View className="flex flex-row">
          <Image
          source={images.location}
          resizeMode="contain"
          tintColor={"#f8f8f8ff"}
          className="size-5 pl-2 text-white-100"
          />
          <Text className="text-white-100">Delivered to</Text>
          <Text className=" text-[#f3a844]"> Home</Text>
          <MaterialIcons name="keyboard-arrow-down" size={20} color="#f3a844" />
        </View>
        <View className="bell-notification relative right-3">
           <Fontisto name="bell" size={24} color="#f8f8f8ff" />
           <View className="bg-[#f3a844] rounded-full relative bottom-7 left-3 h-4 w-4 notification-bell flex items-center justify-center  text-white-100 left">
            <Text className=" bottom-[2px] text-[#f8f8f8ff]">1</Text>
           </View>  
        </View>
      </View>
      <SearchBar /> 
      </View>
      <ScrollView>

      </ScrollView>
     
      
   </SafeAreaView>
  );
}
