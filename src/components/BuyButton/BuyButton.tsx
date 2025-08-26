import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { AntDesign } from "@expo/vector-icons"
import { styles } from './styles';

export function BuyButton() {
  return (
    <TouchableOpacity style={styles.container}>
        <AntDesign name='shoppingcart' size={24} color="white" style={styles.icon}/>
        <Text style={styles.text}>Buy this</Text>
    </TouchableOpacity>
  );
}