import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  FlatList,
  Pressable,
  ActivityIndicator,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import axios from "axios";
import { API_URL } from "../../constants/config";
import { styles } from "./styles/seleccionarCliente";
import NuevoClienteModal from "./NuevoClienteModal"; 

type Props = {
  onClienteSeleccionado?: (cliente: any) => void;
};

const SeleccionarCliente: React.FC<Props> = ({ onClienteSeleccionado = () => {} }) => {
  const [cliente, setCliente] = useState("Seleccionar");
  const [clientes, setClientes] = useState<any[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [modalNuevoVisible, setModalNuevoVisible] = useState(false);
  const [loading, setLoading] = useState(false);

  const fetchClientes = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/api/app/clientes/obtener`);
      setClientes(response.data || []);
    } catch (error) {
      console.error("Error al obtener clientes:", error);
      Alert.alert("Error", "No se pudieron obtener los clientes.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClientes();
  }, []);

  const seleccionar = (clienteSeleccionado: any) => {
    const nombreCompleto = `${clienteSeleccionado.nombre} ${clienteSeleccionado.apellido_paterno} ${
      clienteSeleccionado.apellido_materno || ""
    }`;

    setCliente(nombreCompleto.trim());
    setModalVisible(false);
    onClienteSeleccionado(clienteSeleccionado);
  };

  return (
    <View style={styles.section}>
      {/* === Selector principal === */}
      <View style={styles.rowContainer}>
        <Text style={styles.label}>Cliente:</Text>

        <TouchableOpacity
          style={styles.dropdownInline}
          onPress={() => setModalVisible(true)}
        >
          <Text style={styles.dropdownText}>{cliente}</Text>
          <Ionicons name="chevron-down" size={18} color="#333" />
        </TouchableOpacity>
      </View>

      {/* === Botón para crear nuevo cliente === */}
      <TouchableOpacity
        style={styles.newClientBtn}
        onPress={() => setModalNuevoVisible(true)}
      >
        <Text style={[styles.addLink, { textDecorationLine: "none" }]}>+ </Text>
        <Text style={[styles.addLink, { textDecorationLine: "underline" }]}>
          Nuevo cliente
        </Text>
      </TouchableOpacity>

      {/* === Modal Seleccionar Cliente === */}
      <Modal
        animationType="fade"
        transparent
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContainer, { maxHeight: "70%" }]}>
            <Text style={styles.modalTitle}>Seleccionar cliente</Text>

            {loading ? (
              <ActivityIndicator size="large" color="#2563EB" />
            ) : clientes.length === 0 ? (
              <Text style={styles.emptyText}>No hay clientes registrados.</Text>
            ) : (
              <FlatList
                data={clientes}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                  <Pressable
                    style={styles.modalItem}
                    onPress={() => seleccionar(item)}
                  >
                    <Text style={styles.modalItemText}>
                      {item.nombre} {item.apellido_paterno} {item.apellido_materno}
                    </Text>
                    <Text style={styles.modalSubText}>{item.telefono}</Text>
                  </Pressable>
                )}
              />
            )}

            <TouchableOpacity
              style={styles.modalCloseBtn}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.modalCloseText}>Cerrar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <NuevoClienteModal
        visible={modalNuevoVisible}
        onClose={() => setModalNuevoVisible(false)}
        onClienteCreado={async (nuevoCliente) => {
          await fetchClientes();
          if (nuevoCliente) {
            seleccionar(nuevoCliente); 
          }
        }}
      />
    </View> 
  );
};

export default SeleccionarCliente;
