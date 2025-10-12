import React from "react";
import { View, Image, Text, ScrollView } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../types/navigation";
import { styles } from "../styles/inicio.styles";
import CustomButton from "../components/Button";

type InicioNav = StackNavigationProp<RootStackParamList, "Inicio">;

export default function Inicio() {
  const navigation = useNavigation<InicioNav>();

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <Image source={require("../assets/logo.png")} style={styles.logo} resizeMode="contain" />

      <Text style={styles.title}>Bienvenido a Punto Shein</Text>
      <Text style={styles.subtitle}>
        Gestiona tus pedidos de forma rápida y sencilla
      </Text>

      <Image
        source={require("../assets/illustration.png")}
        style={styles.image}
        resizeMode="contain"
      />

      <CustomButton title="Iniciar sesión" onPress={() => navigation.navigate("Login")} />
      <Text style={styles.footerText}>Tu control en un solo lugar</Text>
    </ScrollView>
  );
}
