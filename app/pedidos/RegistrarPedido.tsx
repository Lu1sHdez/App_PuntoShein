import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  TextInput,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import axios from "axios";
import { API_URL } from "../../constants/config";
import { styles } from "./styles/registrarPedido";
import SeleccionarCliente from "./SeleccionarCliente";
import ListaProductosPedido from "./ListaProductosPedido";
import { useAlert } from "../context/AlertContext"; 
import OpcionesPago from "./Funciones/OpcionesPago";
const RegistrarPedido = () => {
  const navigation = useNavigation();
  const { showAlert } = useAlert(); 

  const [clienteSeleccionado, setClienteSeleccionado] = useState<any | null>(null);
  const [productos, setProductos] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const [opcionPago, setOpcionPago] = useState<
    "anticipo" | "total" | "personalizado"
  >("anticipo");
  const [montoPersonalizado, setMontoPersonalizado] = useState("");

  const total = productos.reduce((acc, p) => acc + p.precio * p.cantidad, 0);

  let anticipo = total * 0.5;
  if (opcionPago === "total") anticipo = total;
  if (opcionPago === "personalizado" && montoPersonalizado) {
    anticipo = parseFloat(montoPersonalizado);
  }

  const restante = total - anticipo;

  
  const validarMonto = () => {
    if (anticipo < total * 0.5) {
      showAlert(
        "Monto inválido",
        `El anticipo no puede ser menor al 50% del total (${(total * 0.5).toFixed(2)})`,
        "warning"
      );
      return false;
    }
    if (anticipo > total) {
      showAlert(
        "Monto inválido",
        `El anticipo no puede ser mayor al total (${total.toFixed(2)})`,
        "warning"
      );
      return false;
    }
    return true;
  };

  
  const guardarPedido = async () => {
    if (!clienteSeleccionado) {
      showAlert(
        "Cliente no seleccionado",
        "Selecciona un cliente antes de agregar productos.",
        "warning"
      );
      return;
    }

    if (productos.length === 0) {
      showAlert("Sin productos", "Agrega al menos un producto antes de guardar el pedido.", "warning");
      return;
    }

    if (!validarMonto()) return;

    try {
      setLoading(true);

      const payload = {
        clienteId: clienteSeleccionado.id,
        productos: productos.map((p) => ({
          nombre: p.nombre,
          incluyeTalla: p.incluyeTalla,
          talla: p.talla || null,
          costo: p.costo,
          precio: p.precio,
          cantidad: p.cantidad,
        })),
        total,
        anticipo,
        restante,
        metodoPago:
          opcionPago === "anticipo"
            ? "Anticipo 50%"
            : opcionPago === "total"
            ? "Pago completo"
            : "Monto personalizado",
      };

      console.log("Enviando pedido:", payload);
      const response = await axios.post(`${API_URL}/api/app/pedidos/registrar`, payload);

      showAlert("Pedido registrado", "El pedido se ha guardado correctamente.", "success");

      console.log("Respuesta del backend:", response.data);

      
      setProductos([]);
      setClienteSeleccionado(null);
      setMontoPersonalizado("");
      setOpcionPago("anticipo");

      
      setTimeout(() => navigation.goBack(), 1000);

    } catch (error: any) {
      console.error("Error al guardar pedido:", error);
      const msg = error.response?.data?.mensaje || "No se pudo guardar el pedido.";
      showAlert("Error", msg, "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={26} color="#333" />
        </TouchableOpacity>
        <Text style={styles.title}>Nuevo pedido</Text>
        {loading ? (
          <ActivityIndicator color="#2563EB" />
        ) : (
          <Ionicons name="cart-outline" size={26} color="#2563EB" />
        )}
      </View>

      
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100, paddingTop: 10 }}
      >
        
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Datos del cliente</Text>
          <SeleccionarCliente onClienteSeleccionado={setClienteSeleccionado} />
        </View>

        
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Productos seleccionados</Text>
          <ListaProductosPedido
            productos={productos}
            setProductos={setProductos}
            clienteSeleccionado={clienteSeleccionado}
          />
        </View>

        {productos.length > 0 && (
          <OpcionesPago
            opcionPago={opcionPago}
            setOpcionPago={setOpcionPago}
            montoPersonalizado={montoPersonalizado}
            setMontoPersonalizado={setMontoPersonalizado}
            total={total}
            anticipo={anticipo}
            restante={restante}
          />
        )}

        {productos.length > 0 && (
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Resumen del pedido</Text>
            <View style={styles.summaryRow}>
              <Ionicons name="person-outline" size={18} color="#2563EB" />
              <Text style={styles.summaryText}>
                Cliente:{" "}
                {clienteSeleccionado
                  ? `${clienteSeleccionado.nombre} ${clienteSeleccionado.apellido_paterno}`
                  : "No seleccionado"}
              </Text>
            </View>
            <View style={styles.summaryRow}>
              <Ionicons name="pricetag-outline" size={18} color="#2563EB" />
              <Text style={styles.summaryText}>Productos: {productos.length}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Ionicons name="cash-outline" size={18} color="#2563EB" />
              <Text style={styles.summaryText}>Total: ${total.toFixed(2)}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Ionicons name="trending-down-outline" size={18} color="#2563EB" />
              <Text style={styles.summaryText}>Anticipo: ${anticipo.toFixed(2)}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Ionicons name="trending-up-outline" size={18} color="#2563EB" />
              <Text style={styles.summaryText}>Restante: ${restante.toFixed(2)}</Text>
            </View>
          </View>
        )}

        
        <View style={styles.card}>
          <TouchableOpacity
            style={[styles.saveButtonPrimary, loading && { opacity: 0.6 }]}
            onPress={guardarPedido}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#FFF" />
            ) : (
              <Text style={styles.saveButtonText}>Continuar con pago</Text>
            )}
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default RegistrarPedido;
