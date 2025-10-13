import React, { useState } from "react";
import { menuStyles, iconSize } from "../../../styles/menu.styles";
import { colors } from "../../../constants/theme";
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  Dimensions,
  ActivityIndicator,
  Image,
  TouchableWithoutFeedback,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Dashboard from "./Dashboard";
import { useNavigation } from "@react-navigation/native";
import { handleLogout } from "./logout/logout";

const { width } = Dimensions.get("window");
const drawerWidth = width * 0.72;

const DrawerDashboard = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [animation] = useState(new Animated.Value(-drawerWidth));
  const [loading, setLoading] = useState(false);
  const [activeItem, setActiveItem] = useState("Inicio");
  const navigation = useNavigation();

  const toggleDrawer = () => {
    Animated.timing(animation, {
      toValue: isOpen ? -drawerWidth : 0,
      duration: 250,
      useNativeDriver: true,
    }).start();
    setIsOpen(!isOpen);
  };

  const handleSelect = (item: string) => {
    setActiveItem(item);
    toggleDrawer();
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.white }}>
      <Dashboard toggleDrawer={toggleDrawer} />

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
        
        <View style={menuStyles.header}>
          <TouchableOpacity onPress={toggleDrawer} style={menuStyles.closeButton}>
            <Ionicons name="close" size={iconSize} color="#333" />
          </TouchableOpacity>

          <Image
            source={require("../../../assets/user.png")}
            style={menuStyles.avatar}
            resizeMode="cover"
          />
          <Text style={menuStyles.userRole}>Administrador</Text>
          <Text style={menuStyles.userName}>Yucels Anai</Text>
          <Text style={menuStyles.userEmail}>yucels.anai@gmail.com</Text>
        </View>

        
        <View style={menuStyles.drawerContent}>
          {[
            { name: "Inicio", icon: "home-outline", activeIcon: "home" },
            { name: "Pedidos", icon: "bag-handle-outline", activeIcon: "bag-handle" },
            { name: "Clientes", icon: "people-outline", activeIcon: "people" },
            { name: "Inventario", icon: "cube-outline", activeIcon: "cube" },
            { name: "Reportes", icon: "bar-chart-outline", activeIcon: "bar-chart" },
            { name: "Configuración", icon: "settings-outline", activeIcon: "settings" },
            { name: "Ayuda", icon: "help-circle-outline", activeIcon: "help-circle" },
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
                size={iconSize}
                color={activeItem === item.name ? colors.primary : colors.grayDark}
              />
              <Text
                style={[
                  menuStyles.drawerText,
                  { color: activeItem === item.name ? colors.primary : "#333" },
                ]}
              >
                {item.name}
              </Text>
            </TouchableOpacity>
          ))}

          <View style={menuStyles.divider} />

          
          <TouchableOpacity
            style={menuStyles.drawerItem}
            onPress={async () => {
              setLoading(true);
              await handleLogout(navigation); 
              setLoading(false);
            }}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator size="small" color="#E61610" />
            ) : (
              <>
                <Ionicons name="log-out-outline" size={iconSize} color="#E61610" />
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
