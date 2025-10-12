import React, { useState } from "react";
import CustomButton from "../../components/Button";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  Alert,
  ActivityIndicator,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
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
      console.log("Error real del servidor:", error.response?.data || error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.container}>
          {/* LOGO */}
          <Image
            source={require("../../assets/logo.png")}
            style={styles.logo}
            resizeMode="contain"
          />

          {/* TÍTULO */}
          <Text style={styles.title}>Iniciar sesión</Text>
          <Text style={styles.subtitleText}>¡Hola! Nos alegra verte de nuevo</Text>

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

          {/* CONTRASEÑA */}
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

            <TouchableOpacity
              onPress={() => setMostrarContra(!mostrarContra)}
              style={styles.eyeIconContainer}
            >
              <Ionicons
                name={mostrarContra ? "eye-off-outline" : "eye-outline"}
                size={30}
                color="#4F4F4F"
              />
            </TouchableOpacity>
          </View>

          {loading ? (
            <View style={{ alignItems: "center", marginTop: 10 }}>
              <ActivityIndicator size="large" color="#4F4F4F" />
              <Text style={{ marginTop: 10, color: "#4F4F4F" }}>Cargando...</Text>
            </View>
          ) : (
            <CustomButton
              title="Iniciar sesión"
              onPress={handleLogin}
              style={{ marginTop: 10 }}
            />
          )}


          {/* PIE */}
          <Text style={styles.footerText}>
            © 2025 Punto Shein - Tu control en un solo lugar
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
