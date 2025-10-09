import React, { useState } from "react";
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  Image, 
  Alert, 
  ActivityIndicator 
} from "react-native";
import {Ionicons}  from "@expo/vector-icons";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { styles } from "../../styles/login.styles";
import { API_URL } from "../../constants/config";

export default function Login({ navigation }: any) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [mostrarContra, setMostrarContra] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Por favor ingresa tu correo y contraseña");
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(`${API_URL}/api/app/autenticacion/login`, {
        correo: email,
        password,
      });

      const { usuario, token } = response.data;
      await AsyncStorage.setItem("userToken", token);

      Alert.alert(
        "Inicio de sesión exitoso",
        `Bienvenido ${usuario.nombre_usuario} (${usuario.rol})`,
        [
          {
            text: "Continuar",
            onPress: () =>
              navigation.reset({
                index: 0,
                routes: [{ name: "Dashboard" }],
              }),
          },
        ]
      );
    } catch (error: any) {
      const mensaje = error.response?.data?.mensaje || "Credenciales incorrectas";
      Alert.alert("Error de inicio de sesión", mensaje);

      if (mensaje !== "Credenciales inválidas.") {
        console.log("Error real del servidor:", error.response?.data || error.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      {/* LOGO */}
      <Image 
        source={require("../../assets/logo.png")} 
        style={styles.logo} 
        resizeMode="contain"
      />

      {/* TÍTULO */}
      <Text style={styles.title}>Iniciar sesión</Text>

      <View style={{ width: '100%', alignItems: 'flex-start' }}>
        {/* SUBTÍTULO */}
        <Text style={styles.subtitleText}>
          ¡Hola! nos alegra verte de nuevo
        </Text>
      </View>
        

      {/* CORREO */}
      <View style={styles.inputContainer}>
        <Text style={styles.inputLabel}>Correo electrónico</Text>
        <TextInput
          placeholder="Ingresa tu correo"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
          style={styles.input}
          placeholderTextColor={"#828282"}
        />
      </View>

      <View style={styles.passwordContainer}>
        <View style={{ flex: 1 }}>
          <Text style={styles.inputLabel}>Contraseña</Text>
          <TextInput
            placeholder="Ingresa tu contraseña"
            value={password}
            onChangeText={setPassword}
            style={styles.input}
            placeholderTextColor="#828282"
            secureTextEntry={!mostrarContra}
          />
        </View>

        {/* ICONO OJITO */}
        <TouchableOpacity
          onPress={() => setMostrarContra(!mostrarContra)}
          style={styles.eyeIconContainer}
        >
          <Ionicons
            name={mostrarContra ? "eye-off-outline" : "eye-outline"}
            size={30}
            color={mostrarContra ? "#4F4F4F" : "#4F4F4F"}
          />
        </TouchableOpacity>

      </View>


      {/* BOTÓN O CARGA */}
      {loading ? (
        <View style={{ alignItems: "center", marginTop: 10 }}>
          <ActivityIndicator size="large" color="#4F4F4F" />
          <Text style={{ marginTop: 10, color: "#4F4F4F" }}>Cargando...</Text>
        </View>
      ) : (
        <TouchableOpacity 
          style={{
            backgroundColor: "#2563EB",
            paddingVertical: 14,
            borderRadius: 8,
            width: "100%",
            marginTop: 10,
          }} 
          onPress={handleLogin}
        >
          <Text 
            style={{
              color: "#fff",
              textAlign: "center",
              fontFamily: "Poppins_600SemiBold",
              fontSize: 20,
              textTransform: 'uppercase',
            }}
          >
            Iniciar sesión
          </Text>
        </TouchableOpacity>
      )}

      {/* PIE DE PÁGINA */}
      <Text style={styles.footerText}>
        © 2025 Punto shein - Tu control en un solo lugar
      </Text>
    </View>
  );
}
