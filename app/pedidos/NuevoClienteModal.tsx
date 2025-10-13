import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  TextInput,
  ScrollView,
  ActivityIndicator,
  Alert,
} from "react-native";
import axios from "axios";
import { colors } from "../../constants/theme";
import { API_URL } from "../../constants/config";
import { styles } from "./styles/nuevoCliente";
import { useAlert } from "../context/AlertContext";

type Props = {
  visible: boolean;
  onClose: () => void;
  onClienteCreado: (clienteCreado: any) => Promise<void>; 
};


const NuevoClienteModal: React.FC<Props> = ({ visible, onClose, onClienteCreado }) => {
  const {showAlert} = useAlert();

  const [loading, setLoading] = useState(false);
  const [nuevoCliente, setNuevoCliente] = useState({
    nombre: "",
    apellido_paterno: "",
    apellido_materno: "",
    telefono: "",
    correo: "",
    direccion: "",
    genero: "",
  });

  const guardarNuevoCliente = async () => {
    const { nombre, apellido_paterno, telefono } = nuevoCliente;

    if (!nombre || !apellido_paterno || !telefono) {
      showAlert(
        "Campos requeridos",
        "Completa los campos obligatorios: nombre, apellido paterno y teléfono.",
        "warning"
      );      
      return;
    }

    if (!/^\d{10}$/.test(telefono)) {
      showAlert("Teléfono inválido", "Debe contener exactamente 10 dígitos.", "warning");
      return;
    }

    try {
      setLoading(true);
      const response = await axios.post(`${API_URL}/api/app/clientes/registrar`, {
        ...nuevoCliente,
        genero: nuevoCliente.genero || "Otro",
      });
      
      const clienteCreado = response.data.cliente || response.data;
      
      
      await onClienteCreado(clienteCreado);
      
      showAlert("Éxito", "Cliente registrado correctamente.", "success");
      setNuevoCliente({
        nombre: "",
        apellido_paterno: "",
        apellido_materno: "",
        telefono: "",
        correo: "",
        direccion: "",
        genero: "",
      });
      
      onClose();
    } catch (error: any) {
      console.error("Error al crear cliente:", error);
      const msg = error.response?.data?.mensaje || "No se pudo crear el cliente.";
      showAlert("Error", msg, "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal animationType="slide" transparent visible={visible} onRequestClose={onClose}>
      <View style={styles.modalOverlay}>
        <View style={[styles.modalContainer, { maxHeight: "80%" }]}>
          <Text style={styles.modalTitle}>Registrar nuevo cliente</Text>

          <ScrollView>
            <TextInput
              style={styles.input}
              placeholder="Nombre *"
              value={nuevoCliente.nombre}
              onChangeText={(text) => setNuevoCliente({ ...nuevoCliente, nombre: text })}
            />
            <TextInput
              style={styles.input}
              placeholder="Apellido paterno *"
              value={nuevoCliente.apellido_paterno}
              onChangeText={(text) =>
                setNuevoCliente({ ...nuevoCliente, apellido_paterno: text })
              }
            />
            <TextInput
              style={styles.input}
              placeholder="Apellido materno"
              value={nuevoCliente.apellido_materno}
              onChangeText={(text) =>
                setNuevoCliente({ ...nuevoCliente, apellido_materno: text })
              }
            />
            <TextInput
              style={styles.input}
              placeholder="Teléfono (10 dígitos) *"
              keyboardType="numeric"
              maxLength={10}
              value={nuevoCliente.telefono}
              onChangeText={(text) =>
                setNuevoCliente({ ...nuevoCliente, telefono: text })
              }
            />
            <TextInput
              style={styles.input}
              placeholder="Correo electrónico"
              keyboardType="email-address"
              value={nuevoCliente.correo}
              onChangeText={(text) =>
                setNuevoCliente({ ...nuevoCliente, correo: text })
              }
            />
            <TextInput
              style={styles.input}
              placeholder="Dirección"
              value={nuevoCliente.direccion}
              onChangeText={(text) =>
                setNuevoCliente({ ...nuevoCliente, direccion: text })
              }
            />

            <Text style={[styles.label, { marginTop: 8 }]}>Género</Text>
            <View style={styles.genderContainer}>
              {[
                { label: "Hombre", value: "H" },
                { label: "Mujer", value: "M" },
                { label: "Otro", value: "Otro" },
              ].map((opcion) => (
                <TouchableOpacity
                  key={opcion.value}
                  style={[
                    styles.genderOption,
                    nuevoCliente.genero === opcion.value &&
                      styles.genderOptionSelected,
                  ]}
                  onPress={() =>
                    setNuevoCliente((prev) => ({ ...prev, genero: opcion.value }))
                  }
                >
                  <Text
                    style={[
                      styles.genderText,
                      nuevoCliente.genero === opcion.value &&
                        styles.genderTextSelected,
                    ]}
                  >
                    {opcion.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>

          
          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={[styles.actionButton, { backgroundColor: colors.primary }]}
              onPress={guardarNuevoCliente}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#FFF" />
              ) : (
                <Text style={styles.actionButtonText}>Guardar</Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.actionButton, { backgroundColor: colors.grayDark }]}
              onPress={onClose}
              disabled={loading}
            >
              <Text style={styles.actionButtonText}>Cancelar</Text>
            </TouchableOpacity>
          </View>

        </View>
      </View>
    </Modal>
  );
};

export default NuevoClienteModal;
