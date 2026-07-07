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
import type { ILogin } from '../src/types/Login/ILogin';

const LoginPage = () => {
  const [formData, setFormData] = useState<ILogin>({
    username: '',
    password: ''
  });

  const [showPassword, setShowPassword] = useState(false);
  const [isFocusedUsername, setIsFocusedUsername] = useState(false);
  const [isFocusedPassword, setIsFocusedPassword] = useState(false);

  const handleChange = (name: keyof ILogin, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    console.log('Login intentado con:', formData);
    // TODO: Implementar Backend a futur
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
        <View style={styles.loginBox}>
          
          <View style={styles.header}>
            <Image 
              source={require('../src/assets/Logo.png')} 
              style={styles.logo} 
              resizeMode="contain"
            />
            <GradientText text="Inicia Sesión" style={styles.title} />
            <Text style={styles.subtext}>Secure access to technical growth</Text>
          </View>

          <View style={styles.form}>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Usuario</Text>
              <TextInput
                style={[styles.input, isFocusedUsername && styles.inputFocused]}
                placeholder="Nombre de usuario o Email"
                placeholderTextColor={Colors.textMuted}
                value={formData.username}
                onChangeText={(text) => handleChange('username', text)}
                onFocus={() => setIsFocusedUsername(true)}
                onBlur={() => setIsFocusedUsername(false)}
                autoCapitalize="none"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Contraseña</Text>
              <View style={[styles.passwordWrapper, isFocusedPassword && styles.inputFocused]}>
                <TextInput
                  style={styles.passwordInput}
                  placeholder="Tu contraseña"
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

            <LandingButton variant="primary" onPress={handleSubmit} style={styles.loginBtn}>
              Log In
            </LandingButton>
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>
              ¿No tienes cuenta?{' '}
              <Text 
                style={styles.registerLink}
                onPress={() => router.push('/register')}
              >
                Regístrate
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
  loginBox: {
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
    marginBottom: 30,
  },
  logo: {
    height: 50,
    width: 50,
    marginBottom: 16,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    marginBottom: 8,
  },
  subtext: {
    fontSize: 16,
    color: Colors.textMuted,
  },
  form: {
    width: '100%',
  },
  inputGroup: {
    marginBottom: 20,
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
  loginBtn: {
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
  registerLink: {
    color: Colors.accentBlue,
    fontWeight: '600',
  }
});

export default LoginPage;