// src/components/Button.tsx
import React, { useState } from 'react';
import { TouchableOpacity, Text, StyleSheet, Dimensions } from 'react-native';
import { colors, fontSizes } from '../constants/theme'; 

const { width } = Dimensions.get('window'); 

interface CustomButtonProps {
  title: string; 
  onPress: () => void; 
  style?: object; 
  backgroundColor?: string; 
  disabled?: boolean; 
}

const CustomButton: React.FC<CustomButtonProps> = ({
  title,
  onPress,
  style,
  backgroundColor = colors.primary, 
  disabled = false,
}) => {
  const [pressed, setPressed] = useState(false);

  return (
    <TouchableOpacity
      style={[styles.button, style, { backgroundColor: disabled ? colors.graySoft : backgroundColor }]}
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)} 
      onPress={onPress}
      activeOpacity={0.7}
      disabled={disabled}
    >
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    paddingVertical: 14,
    paddingHorizontal: width * 0.08,
    borderRadius: 12,
    width: '100%', 
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 15, 
  },
  buttonText: {
    color: colors.white,
    fontFamily: 'Poppins_500Medium',
    fontSize: fontSizes.txtBoton, 
    textAlign: 'center',
    textTransform: 'uppercase',
  },
});

export default CustomButton;
