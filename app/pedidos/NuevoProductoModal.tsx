import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Modal,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useAlert } from "../context/AlertContext";
import { styles } from "./styles/listaProductos";

type Producto = {
  id: string;
  nombre: string;
  talla?: string; 
  costo: number;
  precio: number;
  cantidad: number;
};

interface Props {
  visible: boolean;
  onClose: () => void;
  onAgregar: (nuevoProducto: Producto) => void;
  productoInicial?: Producto | null;
}

const NUEVO_PRODUCTO_TALLAS = ["Sin talla", "CH", "M", "G", "XG"];

const NuevoProductoModal = ({ visible, onClose, onAgregar, productoInicial = null,  }: Props) => {
  const {showAlert} = useAlert();
  const [form, setForm] = useState<Producto>({
    id: "",
    nombre: "",
    talla: "Sin talla",
    costo: NaN,
    precio: NaN,
    cantidad: 1,
  });

  const [ganancia, setGanancia] = useState<number>(0);
  const [total, setTotal] = useState<number>(0);
  const [precioInvalido, setPrecioInvalido] = useState<boolean>(false);
  const [costoInvalido, setCostoInvalido] = useState<boolean>(false);
  const [precioExagerado, setPrecioExagerado] = useState<boolean>(false);

  useEffect(() => {
    if (visible) {
      if (productoInicial) {
        setForm({
          id: productoInicial.id,
          nombre: productoInicial.nombre,
          talla: productoInicial.talla || "Sin talla",
          costo: productoInicial.costo,
          precio: productoInicial.precio,
          cantidad: productoInicial.cantidad,
        });
      } else {
        setForm({
          id: "",
          nombre: "",
          talla: "Sin talla",
          costo: NaN,
          precio: NaN,
          cantidad: 1,
        });
      }
    }
  }, [visible, productoInicial]);
  
  
  useEffect(() => {
    setCostoInvalido(!isNaN(form.costo) && form.costo > 50000);
    if (!isNaN(form.precio) && !isNaN(form.costo)) {
      setPrecioInvalido(form.precio < form.costo);
      setPrecioExagerado(form.precio > form.costo * 10);
      setGanancia(form.precio - form.costo);
    } else {
      setGanancia(0);
      setPrecioInvalido(false);
      setPrecioExagerado(false);
    }
    if (!isNaN(form.precio) && !isNaN(form.cantidad)) {
      setTotal(form.precio * form.cantidad);
    } else {
      setTotal(0);
    }
  }, [form.costo, form.precio, form.cantidad]);

  const agregarProducto = () => {
    if (!form.nombre) {
      showAlert("Campo obligatorio", "Debes ingresar el nombre del producto.", "warning");
      return;
    }
    if (isNaN(form.costo)) {
      showAlert("Campo obligatorio", "Debes ingresar el costo de compra.", "warning");
      return;
    }
    if (isNaN(form.precio)) {
      showAlert("Campo obligatorio", "Debes ingresar el precio de venta.", "warning");
      return;
    }
    if (costoInvalido) {
      showAlert("Costo inválido", "El costo ingresado parece exagerado. Verifica el valor.", "warning");
      return;
    }
    if (form.precio < form.costo) {
      showAlert("Precio inválido", "El precio no puede ser menor que el costo.", "warning");
      return;
    }
    if (precioExagerado) {
      showAlert("Precio exagerado", "El precio de venta parece demasiado alto.", "warning");
      return;
    }

    const nuevo = {
      ...form,
      id: Date.now().toString(),
      total: form.precio * form.cantidad,
    };

    onAgregar(nuevo);
    onClose();

    setForm({
      id: "",
      nombre: "",
      talla: "Sin talla",
      costo: NaN,
      precio: NaN,
      cantidad: 1,
    });
    showAlert("Éxito", "Producto agregado correctamente.", "success"); 
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.modalOverlay}>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : undefined}
          style={styles.modalContainer}
        >
          <ScrollView showsVerticalScrollIndicator={false}>
            <Text style={styles.modalTitle}>Nuevo producto</Text>

            
            <Text style={styles.label}>Nombre del producto</Text>
            <TextInput
              style={styles.input}
              placeholder="Ejemplo: Blusa blanca, pantalón, etc."
              value={form.nombre}
              onChangeText={(text) => setForm({ ...form, nombre: text })}
            />

            
            <Text style={styles.label}>Selecciona talla (si aplica)</Text>
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
              {NUEVO_PRODUCTO_TALLAS.map((talla) => (
                <TouchableOpacity
                  key={talla}
                  style={{
                    backgroundColor: form.talla === talla ? "#2563EB" : "#E5E7EB",
                    paddingVertical: 8,
                    paddingHorizontal: 16,
                    borderRadius: 20,
                    marginRight: 8,
                    marginBottom: 8,
                  }}
                  onPress={() => setForm({ ...form, talla })}
                >
                  <Text
                    style={{
                      color: form.talla === talla ? "#FFF" : "#333",
                      fontWeight: form.talla === talla ? "bold" : "normal",
                    }}
                  >
                    {talla}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            
            <Text style={styles.label}>Costo (precio de compra)</Text>
            <TextInput
              style={[
                styles.input,
                costoInvalido && { borderColor: "#EB5757", backgroundColor: "#FFF6F6" },
              ]}
              keyboardType="numeric"
              placeholder="Ejemplo: 150"
              value={isNaN(form.costo) ? "" : form.costo.toString()}
              onChangeText={(text) => {
                const value = parseFloat(text);
                setForm({ ...form, costo: !isNaN(value) && value >= 0 ? value : NaN });
              }}
            />
            {costoInvalido ? (
              <Text style={{ color: "#EB5757", fontSize: 15 }}>
                El costo parece demasiado alto, revisa el valor.
              </Text>
            ) : (
              <Text style={{ color: "#6b7280", fontSize: 15 }}>
                Ejemplo: si lo compraste en $150
              </Text>
            )}

            
            <Text style={styles.label}>Precio de venta</Text>
            <TextInput
              style={[
                styles.input,
                (precioInvalido || precioExagerado) && {
                  borderColor: "#EB5757",
                  backgroundColor: "#FFF6F6",
                },
              ]}
              keyboardType="numeric"
              placeholder="Ejemplo: 250"
              value={isNaN(form.precio) ? "" : form.precio.toString()}
              onChangeText={(text) => {
                const value = parseFloat(text);
                setForm({ ...form, precio: !isNaN(value) && value >= 0 ? value : NaN });
              }}
            />
            {precioInvalido ? (
              <Text style={{ color: "#EB5757", fontSize: 15 }}>
                El precio debe ser mayor al costo (${!isNaN(form.costo) ? form.costo : "0"}).
              </Text>
            ) : precioExagerado ? (
              <Text style={{ color: "#EB5757", fontSize: 15 }}>
                El precio parece exagerado (más de 10× el costo).
              </Text>
            ) : (
              <Text style={{ color: "#6b7280", fontSize: 15 }}>
                El precio debe ser mayor al costo para generar ganancia.
              </Text>
            )}

            
            <Text style={styles.label}>Cantidad</Text>
            <View style={styles.qtyRow}>
              <TouchableOpacity
                onPress={() =>
                  setForm((prev) => ({ ...prev, cantidad: Math.max(1, prev.cantidad - 1) }))
                }
              >
                <Ionicons name="remove-circle-outline" size={26} color="#2563EB" />
              </TouchableOpacity>
              <Text style={styles.qtyText}>{form.cantidad}</Text>
              <TouchableOpacity
                onPress={() => setForm((prev) => ({ ...prev, cantidad: prev.cantidad + 1 }))}
              >
                <Ionicons name="add-circle-outline" size={26} color="#2563EB" />
              </TouchableOpacity>
            </View>

            
            <View
              style={{
                marginTop: 14,
                padding: 10,
                borderRadius: 10,
                backgroundColor: "#F0F4FF",
              }}
            >
              <Text style={{ fontWeight: "bold", color: "#2563EB" }}>
                Ganancia: ${!isNaN(ganancia) ? ganancia.toFixed(2) : "0.00"}
              </Text>
              <Text style={{ color: "#333" }}>
                Total (venta × cantidad): ${!isNaN(total) ? total.toFixed(2) : "0.00"}
              </Text>
            </View>

            
            <View style={styles.buttonRow}>
              <TouchableOpacity
                style={[
                  styles.button,
                  styles.addBtn,
                  (precioInvalido || precioExagerado || costoInvalido) && { opacity: 0.6 },
                ]}
                onPress={agregarProducto}
                disabled={precioInvalido || precioExagerado || costoInvalido}
              >
                <Text style={styles.buttonTextAdd}>Agregar</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.button, styles.cancelBtn]} onPress={onClose}>
                <Text style={styles.buttonTextCancel}>Cancelar</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
};

export default NuevoProductoModal;
