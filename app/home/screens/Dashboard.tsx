import React from 'react';
import { View, Text, TouchableOpacity, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../../constants/theme';
import { styles } from '../../../styles/dashboard.styles';

const data = [
  { id: '1', title: 'Por hacer', value: 5, icon: 'hourglass', color: colors.grayDark },
  { id: '2', title: 'Realizados', value: 10, icon: 'checkmark-circle', color: colors.primary },
  { id: '3', title: 'Por entregar', value: 3, icon: 'receipt', color: '#E61610' },
  { id: '4', title: 'Entregados', value: 12, icon: 'checkmark-done', color: '#4C7A34' },
];

const Dashboard = ({ toggleDrawer }: { toggleDrawer: () => void }) => {
  return (
    <View style={styles.container}>
      {/* === AppBar === */}
      <View style={styles.appBar}>
        <TouchableOpacity style={styles.menuButton} onPress={toggleDrawer}>
          <Ionicons name="menu" size={30} color={colors.textPrimary} />
        </TouchableOpacity>
        <View style={styles.titleContainer}>
          <Text style={styles.title}>Inicio</Text>
        </View>
        {/* Este View vacío sirve para equilibrar visualmente el espacio a la derecha */}
        <View style={{ width: 30 }} />
      </View>

      <FlatList
        data={data}
        renderItem={({ item }) => (
          <View style={[styles.card, { borderColor: item.color }]}>
            <View style={styles.cardContent}>
              <Ionicons name={item.icon} size={24} color={item.color} style={styles.cardIcon} />
              <View style={styles.cardTextContainer}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardValue}>{item.value}</Text>
              </View>
            </View>
          </View>
        )}
        keyExtractor={(item) => item.id}
        numColumns={2}
      />

      <View style={styles.quickAccessContainer}>
        <TouchableOpacity style={styles.quickAccessButton}>
          <Text style={styles.quickAccessButtonText}>Nuevo Pedido</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.quickAccessButton}>
          <Text style={styles.quickAccessButtonText}>Clientes</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.activityTitle}>Actividad reciente</Text>
    </View>
  );
};

export default Dashboard;
