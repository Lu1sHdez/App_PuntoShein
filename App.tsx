// src/App.tsx
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import useCustomFonts from './styles/fuente'; 
import Inicio from './app/inicio'; 
import Login from './app/auth/login'; 
import Dashboard from './app/home/screens/Dashboard'; 

const Stack = createStackNavigator();

export default function App() {
  const fontsLoaded = useCustomFonts(); // Usamos el hook para cargar las fuentes

  if (!fontsLoaded) {
    return null; // No mostramos nada mientras las fuentes se cargan
  }

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Inicio">
        {/* Pantalla de Inicio sin cabecera */}
        <Stack.Screen 
          name="Inicio" 
          component={Inicio} 
          options={{ headerShown: false }} 
        />

        {/* Pantalla de Login con cabecera */}
        <Stack.Screen 
          name="Login" 
          component={Login} 
          options={{ headerShown: true }} 
        />

        {/* Pantalla de Dashboard (después de login) */}
        <Stack.Screen 
          name="Dashboard" 
          component={Dashboard} 
          options={{ headerShown: false }} // Deshabilitar encabezado en Dashboard
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
