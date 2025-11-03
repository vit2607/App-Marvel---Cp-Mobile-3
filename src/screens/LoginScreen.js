import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Image,
  ScrollView,
  ActivityIndicator
} from 'react-native';

const FIAP_COLORS = {
  primary: '#E91C5D',
  secondary: '#C4185C',
  background: '#F5F5F5',
  text: '#333333',
  white: '#FFFFFF'
};

export default function LoginScreen({ navigation, onLogin }) {
  const [email, setEmail] = useState('FIAP');
  const [password, setPassword] = useState('1234');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Erro', 'Por favor, preencha todos os campos');
      return;
    }

    setLoading(true);

    try {
      // Verificação local para FIAP/1234
      if (email.toUpperCase() === 'FIAP' && password === '1234') {
        // Simular chamada API bem-sucedida
        Alert.alert('Sucesso', 'Login realizado com sucesso!', [
          {
            text: 'OK',
            onPress: () => {
              onLogin();
            },
          },
        ]);
        setLoading(false);
        return;
      }

      // Fallback para API Reqres se não for FIAP/1234
      const response = await fetch('https://reqres.in/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: 'eve.holt@reqres.in',
          password: 'cityslicka',
        }),
      });

      const data = await response.json();

      if (response.ok && data.token) {
        Alert.alert('Sucesso', 'Login realizado com sucesso!', [
          { text: 'OK', onPress: onLogin }
        ]);
      } else {
        Alert.alert('Erro', data.error || 'Credenciais inválidas');
      }
    } catch (error) {
      Alert.alert('Erro', 'Erro de conexão. Tente novamente.');
      console.error('Login error:', error);
    } finally {
      setLoading(false);
    }
  };

  const navigateToAbout = () => {
    navigation.navigate('About');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <View style={styles.header}>
        <Text style={styles.marvelLogo}>MARVEL</Text>
        <Text style={styles.subtitle}>Heroes App</Text>
        <Text style={styles.fiapText}>FIAP - CheckPoint 3</Text>
      </View>

      <View style={styles.heroSection}>
        <Text style={styles.heroEmoji}>🦸‍♂️</Text>
        <Text style={styles.heroText}>Iron Man</Text>
        <Text style={styles.heroSubtext}>Personagem Padrão</Text>
      </View>

      <View style={styles.loginForm}>
        <Text style={styles.loginTitle}>Acesse sua conta</Text>
        
        <View style={styles.inputContainer}>
          <Text style={styles.inputLabel}>Usuário:</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            placeholder="Digite FIAP"
            autoCapitalize="characters"
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.inputLabel}>Senha:</Text>
          <TextInput
            style={styles.input}
            value={password}
            onChangeText={setPassword}
            placeholder="Digite 1234"
            secureTextEntry
          />
        </View>

        <TouchableOpacity 
          style={[styles.button, styles.loginButton]} 
          onPress={handleLogin}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color={FIAP_COLORS.white} />
          ) : (
            <Text style={styles.buttonText}>ENTRAR</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.button, styles.aboutButton]} 
          onPress={navigateToAbout}
        >
          <Text style={styles.aboutButtonText}>SOBRE</Text>
        </TouchableOpacity>

        <View style={styles.apiInfo}>
          <Text style={styles.apiTitle}>APIs Utilizadas:</Text>
          <Text style={styles.apiText}>🔐 Login: reqres.in/api/login</Text>
          <Text style={styles.apiText}>🦸 Marvel: developer.marvel.com</Text>
        </View>

        <View style={styles.credentialsHint}>
          <Text style={styles.hintTitle}>Credenciais de teste:</Text>
          <Text style={styles.hintText}>Usuário: FIAP</Text>
          <Text style={styles.hintText}>Senha: 1234</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: FIAP_COLORS.background,
  },
  contentContainer: {
    flexGrow: 1,
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
    paddingTop: 20,
  },
  marvelLogo: {
    fontSize: 36,
    fontWeight: 'bold',
    color: FIAP_COLORS.primary,
    letterSpacing: 3,
  },
  subtitle: {
    fontSize: 18,
    color: FIAP_COLORS.text,
    marginTop: 5,
  },
  fiapText: {
    fontSize: 14,
    color: FIAP_COLORS.secondary,
    marginTop: 5,
    fontWeight: '600',
  },
  heroSection: {
    alignItems: 'center',
    backgroundColor: FIAP_COLORS.white,
    borderRadius: 15,
    padding: 25,
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  heroEmoji: {
    fontSize: 60,
    marginBottom: 10,
  },
  heroText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: FIAP_COLORS.primary,
  },
  heroSubtext: {
    fontSize: 14,
    color: FIAP_COLORS.text,
    marginTop: 5,
  },
  loginForm: {
    backgroundColor: FIAP_COLORS.white,
    borderRadius: 15,
    padding: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  loginTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: FIAP_COLORS.text,
    textAlign: 'center',
    marginBottom: 25,
  },
  inputContainer: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: FIAP_COLORS.text,
    marginBottom: 8,
  },
  input: {
    borderWidth: 2,
    borderColor: '#E0E0E0',
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
    backgroundColor: FIAP_COLORS.white,
  },
  button: {
    borderRadius: 10,
    padding: 15,
    alignItems: 'center',
    marginBottom: 15,
  },
  loginButton: {
    backgroundColor: FIAP_COLORS.primary,
  },
  aboutButton: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: FIAP_COLORS.primary,
  },
  buttonText: {
    color: FIAP_COLORS.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  aboutButtonText: {
    color: FIAP_COLORS.primary,
    fontSize: 16,
    fontWeight: 'bold',
  },
  apiInfo: {
    marginTop: 25,
    padding: 15,
    backgroundColor: '#F8F9FA',
    borderRadius: 10,
  },
  apiTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: FIAP_COLORS.text,
    marginBottom: 8,
  },
  apiText: {
    fontSize: 12,
    color: FIAP_COLORS.text,
    marginBottom: 3,
  },
  credentialsHint: {
    marginTop: 15,
    padding: 15,
    backgroundColor: '#E8F5E8',
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#4CAF50',
  },
  hintTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginBottom: 8,
  },
  hintText: {
    fontSize: 12,
    color: '#2E7D32',
    marginBottom: 3,
  },
});