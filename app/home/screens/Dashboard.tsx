// frontend/app/home/screens/Dashboard.tsx
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../../types/navigation";
import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { styles } from "../../../styles/dashboard.styles";

type DashboardScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  "Dashboard"
>;


const resumenData = [
  { id: "1", title: "Por hacer", value: 45, subtitle: "Pendientes hoy", icon: "checkmark-done-outline", color: "#000000" },
  { id: "2", title: "Realizados", value: 124, subtitle: "Pedidos comprados", icon: "checkmark-circle", color: "#0C59CF" },
  { id: "3", title: "Por entregar", value: 15, subtitle: "En tránsito", icon: "car-outline", color: "#E61610" },
  { id: "4", title: "Historial", value: 45, subtitle: "Entregados", icon: "cube-outline", color: "#4C7A34" },
];

const actividadData = [
  {
    id: "1",
    title: "Pedido #12345 marcado como Recibido",
    meta: "por Ana · 3 artículos · total $1365",
    time: "hoy 12:45 pm",
  },
  {
    id: "2",
    title: "Pedido #56789 marcado como Comprado",
    meta: "por Luis · anticipo 50% · 1 artículo",
    time: "ayer 03:42 pm",
  },
  {
    id: "3",
    title: "Pedido #12546 creado (Por comprar)",
    meta: "por Ana · Cliente: Carlos R.",
    time: "21 sep 08:15 pm",
  },
];

const Dashboard = ({ toggleDrawer }: { toggleDrawer: () => void }) => {

  const navigation = useNavigation<DashboardScreenNavigationProp>();

  return (
    <ScrollView style={styles.scrollContainer} showsVerticalScrollIndicator={false}>
      {/* === AppBar === */}
      <View style={styles.appBar}>
        <TouchableOpacity style={styles.menuButton} onPress={toggleDrawer}>
          <Ionicons name="menu" size={28} color="#333" />
        </TouchableOpacity>
        <View style={styles.titleWrapper}>
          <Text style={styles.title}>Inicio</Text>
        </View> 
        
      </View>

      {/* === Tarjetas resumen === */}
      <View style={styles.cardsContainer}>
        {resumenData.map((item) => (
          <View key={item.id} style={[styles.card, { borderColor: item.color }]}>
            <View style={styles.iconChip}>
              <Ionicons name={item.icon as any} size={22} color={item.color} />
            </View>
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardValue}>{item.value}</Text>
            <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
          </View>
        ))}
      </View>

      {/* === Accesos rápidos === */}
      <View style={styles.quickAccessSection}>
        <Text style={styles.sectionTitle}>Accesos rápidos</Text>
        <View style={styles.quickAccessContainer}>

        <TouchableOpacity
          style={[styles.quickButton, styles.primaryButton]}
          onPress={() => navigation.navigate("RegistrarPedido")}
        >
          <Ionicons name="add-circle-outline" size={20} color="#2563EB" />
          <Text style={[styles.quickButtonText, { color: "#2563EB" }]}>
            Nuevo pedido
          </Text>
        </TouchableOpacity>

          <TouchableOpacity style={[styles.quickButton, styles.secondaryButton]}>
            <Ionicons name="people-outline" size={20} color="#333" />
            <Text style={styles.quickButtonText}>Clientes</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.quickButton, styles.secondaryButton]}>
            <Ionicons name="ellipsis-horizontal" size={20} color="#333" />
          </TouchableOpacity>
        </View>
      </View>

      {/* === Actividad reciente === */}
      <View style={styles.activitySection}>
        <View style={styles.activityHeader}>
          <Text style={styles.sectionTitle}>Actividad reciente</Text>
          <Text style={styles.linkText}>Ver todo</Text>
        </View>

        {actividadData.map((item) => (
          <TouchableOpacity key={item.id} style={styles.activityItem}>
            <View style={styles.activityContent}>
              <Text style={styles.activityTitle}>{item.title}</Text>
              <Text style={styles.activityMeta}>{item.meta}</Text>
            </View>
            <Text style={styles.activityTime}>{item.time}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
};

export default Dashboard;
