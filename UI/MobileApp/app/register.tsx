import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  StyleSheet, 
  TouchableOpacity, 
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView
} from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Feather } from '@expo/vector-icons';
import BasicHeader from '../src/components/Header/BasicHeader';
import LandingButton from '../src/components/Buttons/LandingButton';
import GradientText from '../src/components/Styles/GradientText';
import { Colors } from '../src/themes/colors';
import type { IRegister } from '../src/types/Register/IRegister';

const RegisterPage = () => {
  const [formData, setFormData] = useState<IRegister>({
    nombre: '',
    email: '',
    password: ''
  });

  const [showPassword, setShowPassword] = useState(false);
  const [isFocusedNombre, setIsFocusedNombre] = useState(false);
  const [isFocusedEmail, setIsFocusedEmail] = useState(false);
  const [isFocusedPassword, setIsFocusedPassword] = useState(false);

  const handleChange = (name: keyof IRegister, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    console.log('Registro intentado con:', formData);
    // TODO: Implementar lógica backend a futur
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      
      <LinearGradient
        colors={['#1e293b', Colors.bgDark]}
        style={StyleSheet.absoluteFillObject}
      />
      
      <BasicHeader />
      <ScrollView contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled">
        <View style={styles.registerBox}>
          
          <View style={styles.header}>
            <Image 
              source={require('../src/assets/Logo.png')} 
              style={styles.logo} 
              resizeMode="contain"
            />
            <GradientText text="Crea Tu Cuenta" style={styles.title} />
            <Text style={styles.subtext}>Join DocuNexus and centralize your knowledge</Text>
          </View>

          <View style={styles.form}>
            
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Nombre de Usuario</Text>
              <TextInput
                style={[styles.input, isFocusedNombre && styles.inputFocused]}
                placeholder="Tu Nombre de Usuario"
                placeholderTextColor={Colors.textMuted}
                value={formData.nombre}
                onChangeText={(text) => handleChange('nombre', text)}
                onFocus={() => setIsFocusedNombre(true)}
                onBlur={() => setIsFocusedNombre(false)}
                autoCapitalize="none"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Correo Electrónico</Text>
              <TextInput
                style={[styles.input, isFocusedEmail && styles.inputFocused]}
                placeholder="Tu Correo Electrónico"
                placeholderTextColor={Colors.textMuted}
                value={formData.email}
                onChangeText={(text) => handleChange('email', text)}
                onFocus={() => setIsFocusedEmail(true)}
                onBlur={() => setIsFocusedEmail(false)}
                autoCapitalize="none"
                keyboardType="email-address"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Contraseña</Text>
              <View style={[styles.passwordWrapper, isFocusedPassword && styles.inputFocused]}>
                <TextInput
                  style={styles.passwordInput}
                  placeholder="Tu Password"
                  placeholderTextColor={Colors.textMuted}
                  value={formData.password}
                  onChangeText={(text) => handleChange('password', text)}
                  secureTextEntry={!showPassword}
                  onFocus={() => setIsFocusedPassword(true)}
                  onBlur={() => setIsFocusedPassword(false)}
                />
                <TouchableOpacity 
                  onPress={() => setShowPassword(!showPassword)}
                  style={styles.eyeIcon}
                >
                  <Feather name={showPassword ? "eye-off" : "eye"} size={20} color={Colors.textMuted} />
                </TouchableOpacity>
              </View>
            </View>

            <LandingButton variant="primary" onPress={handleSubmit} style={styles.registerBtn}>
              Registrarse
            </LandingButton>
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>
              ¿Ya tienes cuenta?{' '}
              <Text 
                style={styles.loginLink}
                onPress={() => router.push('/login')} 
              >
                Inicia Sesión
              </Text>
            </Text>
          </View>

        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bgDark,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 24,
  },
  registerBox: {
    backgroundColor: '#111827',
    padding: 30,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 15,
    elevation: 5,
  },
  header: {
    alignItems: 'center',
    marginBottom: 25,
  },
  logo: {
    height: 50,
    width: 50,
    marginBottom: 16,
  },
  title: {
    fontSize: 30,
    fontWeight: '800',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtext: {
    fontSize: 15,
    color: Colors.textMuted,
    textAlign: 'center',
  },
  form: {
    width: '100%',
  },
  inputGroup: {
    marginBottom: 18,
  },
  label: {
    color: Colors.textMuted,
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#1f2937',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 8,
    padding: 14,
    color: Colors.textMain,
    fontSize: 16,
  },
  inputFocused: {
    borderColor: Colors.accentBlue,
  },
  passwordWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1f2937',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 8,
  },
  passwordInput: {
    flex: 1,
    padding: 14,
    color: Colors.textMain,
    fontSize: 16,
  },
  eyeIcon: {
    padding: 14,
  },
  registerBtn: {
    marginTop: 10,
  },
  footer: {
    marginTop: 24,
    alignItems: 'center',
  },
  footerText: {
    color: Colors.textMuted,
    fontSize: 14,
  },
  loginLink: {
    color: Colors.accentBlue,
    fontWeight: '600',
  }
});

export default RegisterPage;