import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image, Dimensions, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../types/navigation';
import { colors, fontSizes } from '../../constants/theme';
import { styles } from '../../styles/login.styles';
import CustomButton from '../../components/Button';
import { Ionicons } from '@expo/vector-icons';

type LoginScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Dashboard'>;

export default function Login() {
  const navigation = useNavigation<LoginScreenNavigationProp>();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isButtonDisabled, setIsButtonDisabled] = useState(true);

  const handlePress = () => {
    navigation.navigate('Dashboard');
  };

  const handleEmailChange = (text: string) => {
    setEmail(text);
    validateButtonState(text, password);
  };

  const handlePasswordChange = (text: string) => {
    setPassword(text);
    validateButtonState(email, text);
  };

  const validateButtonState = (email: string, password: string) => {
    const isValidEmail = /^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,7}$/.test(email);
    const isValidPassword = password.length > 0;
    setIsButtonDisabled(!(isValidEmail && isValidPassword));
  };

  return (
    <View style={styles.container}>
      <Image source={require('../../assets/logo.png')} style={styles.logo} />
      <Text style={styles.title}>Iniciar sesión</Text>
      <View style={styles.inputContainer}>
        <Text style={styles.subtitle}>¡Hola! Nos alegra verte de nuevo.</Text>
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.inputLabel}>Correo Electrónico</Text>
        <TextInput
          style={styles.input}
          placeholder="ejemplo@correo.com"
          placeholderTextColor={colors.placeholder}
          value={email}
          onChangeText={handleEmailChange}
          keyboardType="email-address"
          autoCapitalize="none"
        />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.inputLabel}>Contraseña</Text>
        <View style={styles.passwordContainer}>
          <TextInput
            style={styles.input}
            placeholder="********"
            placeholderTextColor={colors.placeholder}
            value={password}
            onChangeText={handlePasswordChange}
            secureTextEntry={!showPassword}
          />
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.eyeIconContainer}>
            <Ionicons 
              name={showPassword ? 'eye-off' : 'eye'}
              size={24}
              color={colors.textPrimary}
            />
          </TouchableOpacity>
        </View>
      </View>

      <CustomButton title="Iniciar sesión" onPress={handlePress} />

      <Text style={styles.footerText}>Punto Shein – Tu control en un solo lugar</Text>
    </View>
  );
}
