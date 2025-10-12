import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { styles } from "./styles/registrarPedido";
import SeleccionarCliente from "./SeleccionarCliente"; 

const RegistrarPedido = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      {/* === ENCABEZADO === */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={26} color="#333" />
        </TouchableOpacity>

        <Text style={styles.title}>Nuevo pedido</Text>

        <TouchableOpacity
          onPress={() => alert("Pedido guardado")}
          style={styles.saveButton}
        >
          <Ionicons name="checkmark" size={26} color="#2563EB" />
        </TouchableOpacity>
      </View>

      {/* === CONTENIDO PRINCIPAL === */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 80 }}
      >
        {/* === COMPONENTE CLIENTE === */}
        <SeleccionarCliente />

        {/* === AQUÍ IRÁN LAS DEMÁS SECCIONES DEL PEDIDO === */}
        <View style={styles.section}>

        </View>
      </ScrollView>

      {/* === BOTÓN GUARDAR === */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.saveButtonPrimary}
          onPress={() => alert("Pedido guardado correctamente")}
        >
          <Text style={styles.saveButtonText}>Guardar pedido</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default RegistrarPedido;
