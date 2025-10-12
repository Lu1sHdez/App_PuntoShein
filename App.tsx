// src/App.tsx
import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ActivityIndicator, View, Text } from 'react-native';
import fuente from './styles/fuente';
import Inicio from './app/inicio';
import Login from './app/auth/login';
import DrawerDashboard from './app/home/screens/DrawerDashboard';
import RegistrarPedido from './app/pedidos/RegistrarPedido';


const Stack = createStackNavigator();

export default function App() {
  const fontsLoaded = fuente();
  const [initialRoute, setInitialRoute] = useState<'Inicio' | 'Login' | 'Dashboard'>('Inicio');
  const [checkingSession, setCheckingSession] = useState(true);

  useEffect(() => {
    const checkSession = async () => {
      try {
        // Buscar si hay token guardado (usuario logueado)
        const token = await AsyncStorage.getItem('userToken');

        if (token) {
          console.log('Token detectado, se mantiene la sesión activa');
          setInitialRoute('Dashboard'); // Entra directo al Dashboard
        } else {
          console.log('No hay token, ir al inicio');
          setInitialRoute('Inicio'); // Ir a pantalla de bienvenida o login
        }
      } catch (error) {
        console.error('Error al verificar la sesión:', error);
        setInitialRoute('Inicio');
      } finally {
        setCheckingSession(false);
      }
    };

    checkSession();
  }, []);

  // Mientras carga fuentes o verifica la sesión
  if (!fontsLoaded || checkingSession) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#2563eb" />
        <Text style={{ marginTop: 50, color: '#2563eb' }}>Cargando...</Text>
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName={initialRoute}>
        
        <Stack.Screen
          name="Inicio"
          component={Inicio}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="Login"
          component={Login}
          options={{ headerShown: true, title: 'Iniciar sesión' }}
        />

        <Stack.Screen
          name="Dashboard"
          component={DrawerDashboard}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="RegistrarPedido"
          component={RegistrarPedido}
          options={{ headerShown: false }}
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
}
