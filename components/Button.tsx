// src/components/Button.tsx
import React, { useState } from 'react';
import { TouchableOpacity, Text, StyleSheet, Dimensions } from 'react-native';
import { colors, fontSizes } from '../constants/theme'; // Importamos colores y fuentes

const { width } = Dimensions.get('window'); // Obtener el ancho de la pantalla

interface CustomButtonProps {
  title: string; // Texto del botón
  onPress: () => void; // Función a ejecutar cuando se presiona el botón
  style?: object; // Estilos adicionales
  backgroundColor?: string; // Prop para color de fondo personalizado
  disabled?: boolean; // Prop para deshabilitar el botón
}

const CustomButton: React.FC<CustomButtonProps> = ({
  title,
  onPress,
  style,
  backgroundColor = colors.primary, // Si no se pasa, usa el color predeterminado
  disabled = false,
}) => {
  const [pressed, setPressed] = useState(false);

  return (
    <TouchableOpacity
      style={[styles.button, style, { backgroundColor: disabled ? colors.graySoft : backgroundColor }]} // Usamos el color de fondo dinámico
      onPressIn={() => setPressed(true)} // Cuando se presiona
      onPressOut={() => setPressed(false)} // Cuando se deja de presionar
      onPress={onPress}
      activeOpacity={0.7} // Ajustamos la opacidad al presionar para hacerlo menos oscuro
      disabled={disabled} // Deshabilitar el botón si es necesario
    >
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    paddingVertical: 14,
    paddingHorizontal: width * 0.08, // Usamos el 8% del ancho de la pantalla para el espaciado horizontal
    borderRadius: 12,
    width: '100%', // El botón ocupa todo el ancho disponible
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 15, // Espacio adicional hacia abajo
  },
  buttonText: {
    color: colors.white,
    fontFamily: 'Poppins_500Medium',
    fontSize: fontSizes.txtBoton, // Usamos el tamaño de texto del botón responsivo
    textAlign: 'center',
    textTransform: 'uppercase',
  },
});

export default CustomButton;
