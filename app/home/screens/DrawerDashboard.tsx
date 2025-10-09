import React, { useState } from "react";
import { menuStyles } from "../../../styles/menu.styles";
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  Dimensions,
  Alert,
  ActivityIndicator,
  Image,
  TouchableWithoutFeedback
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Dashboard from "./Dashboard";
import { useNavigation } from "@react-navigation/native";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { API_URL } from "../../../constants/config";

const { width } = Dimensions.get("window");

const DrawerDashboard = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [animation] = useState(new Animated.Value(-width * 0.7));
  const [loading, setLoading] = useState(false);
  const [activeItem, setActiveItem] = useState("Inicio"); 
  const navigation = useNavigation();

  const toggleDrawer = () => {
    Animated.timing(animation, {
      toValue: isOpen ? -width * 0.7 : 0,
      duration: 250,
      useNativeDriver: true,
    }).start();
    setIsOpen(!isOpen);
  };

  const handleSelect = (item: string) => {
    setActiveItem(item);
    toggleDrawer();
    
  };

  const handleLogout = async () => {
    Alert.alert("Cerrar sesión", "¿Seguro que deseas cerrar tu sesión?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Sí, salir",
        style: "destructive",
        onPress: async () => {
          setLoading(true);
          try {
            await axios.post(`${API_URL}/api/app/autenticacion/logout`, {}, { withCredentials: true });
            await AsyncStorage.removeItem("userToken");
            toggleDrawer();
            navigation.reset({
              index: 0,
              routes: [{ name: "Login" as never }],
            });
            Alert.alert("Sesión cerrada", "Has cerrado sesión correctamente.");
          } catch (error: any) {
            const mensaje = error.response?.data?.mensaje || "No se pudo cerrar la sesión.";
            Alert.alert("Error", mensaje);
          } finally {
            setLoading(false);
          }
        },
      },
    ]);
  };

  return (
    <View style={{ flex: 1 }}>
      <View style={{ flex: 1 }}>
        <Dashboard toggleDrawer={toggleDrawer} />
      </View>

      {isOpen && (
        <TouchableWithoutFeedback onPress={toggleDrawer}>
          <View style={menuStyles.overlay} />
        </TouchableWithoutFeedback>
      )}

      <Animated.View
        style={[
          menuStyles.drawerContainer,
          { transform: [{ translateX: animation }] },
        ]}
      >
        {/* ENCABEZADO */}
        <View style={menuStyles.header}>
          <TouchableOpacity onPress={toggleDrawer} style={menuStyles.closeButton}>
            <Ionicons name="close" size={40} color="#333" />
          </TouchableOpacity>

          <Image
            source={require("../../../assets/user.png")} 
            style={menuStyles.avatar}
          />
          <Text style={menuStyles.userRole}>Administrador</Text>
          <Text style={menuStyles.userName}>Yucels Anai</Text>
          <Text style={menuStyles.userEmail}>yucels.anai@gmail.com</Text>
          
        </View>

        {/* LISTA DE OPCIONES */}
        <View style={menuStyles.drawerContent}>
          {[
            { name: "Inicio", icon: "home-outline", activeIcon: "home"},
            { name: "Pedidos", icon: "bag-handle-outline", activeIcon: "bag-handle" },
            { name: "Clientes", icon: "people-outline", activeIcon: "people" },
            { name: "Inventario", icon: "cube-outline", activeIcon: "cube" },
            { name: "Reportes", icon: "bar-chart-outline", activeIcon: "bar-chart" },
            { name: "Configuración", icon: "settings-outline",  activeIcon: "settings" },
            { name: "Ayuda", icon: "help-circle-outline", activeIcon: "help-circle"  },
          ].map((item) => (
            <TouchableOpacity
              key={item.name}
              style={[
                menuStyles.drawerItem,
                activeItem === item.name && menuStyles.activeItem,
              ]}
              onPress={() => handleSelect(item.name)}
            >
              <Ionicons

                name={(activeItem === item.name ? item.activeIcon : item.icon) as any}
                size={22}
                color={activeItem === item.name ? "#2563EB" : "#828282"}
              />
              <Text
                style={[
                  menuStyles.drawerText,
                  { color: activeItem === item.name ? "#2563EB" : "#333" },
                ]}
              >
                {item.name}
              </Text>
            </TouchableOpacity>
          ))}

          <View style={menuStyles.divider} />

          {/* CERRAR SESIÓN */}
          <TouchableOpacity
            style={menuStyles.drawerItem}
            onPress={handleLogout}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator size="small" color="#E61610" />
            ) : (
              <>
                <Ionicons name="log-out-outline" size={22} color="#E61610" />
                <Text style={[menuStyles.drawerText, { color: "#E61610" }]}>
                  Cerrar sesión
                </Text>
              </>
            )}
          </TouchableOpacity>
        </View>
      </Animated.View>
    </View>
  );
};

export default DrawerDashboard;
