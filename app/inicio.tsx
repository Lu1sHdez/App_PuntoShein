// src/app/inicio.tsx
import React from 'react';
import { View, Image, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native'; 
import { StackNavigationProp } from '@react-navigation/stack'; 
import { RootStackParamList } from '../types/navigation'; 
import { styles } from '../styles/inicio.styles';
import CustomButton from '../components/Button'; 

type InicioScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Inicio'>;

export default function Inicio() {
  const navigation = useNavigation<InicioScreenNavigationProp>(); 

  const handlePress = () => {
   
    navigation.navigate('Login'); 
  };

  return (
    <View style={styles.container}>
      <Image source={require('../assets/logo.png')} style={styles.logo} />
      <Text style={styles.title}>Bienvenido a Punto Shein</Text>
      <Text style={styles.subtitle}>Gestiona tus pedidos de forma rápida y sencilla</Text>
      <Image source={require('../assets/illustration.png')} style={styles.image} />
      <CustomButton title="Iniciar sesión" onPress={handlePress} />
      <Text style={styles.footerText}>Tu control en un solo lugar</Text>
    </View>
  );
}
