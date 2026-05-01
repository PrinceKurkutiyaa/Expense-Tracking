import React, { useState,useContext } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  KeyboardAvoidingView, 
  Platform 
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { TransactionContext } from './context/TransactionContext';

export default function LoginScreen() {
  const [name, setName] = useState('');
  const [pin, setPin] = useState('');
  const router = useRouter();

  const { setUserName } = useContext(TransactionContext);

const handleLogin = () => {
    if (name.trim().length > 0) {
      setUserName(name); //global state
      router.replace('/(tabs)');
    } else {
      alert("Please enter your name to continue!");
    }
  };
  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <View style={styles.content}>
          <View style={styles.logoContainer}>
            <Ionicons name="wallet" size={80} color="#E1F05E" />
            <Text style={styles.title}>ExpenseTracker</Text>
            <Text style={styles.subtitle}>Manage your finances easily</Text>
          </View>

          {/* Input Fields */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Your Name</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. Alex"
              placeholderTextColor="#8A8A9D"
              value={name}
              onChangeText={setName}
            />

            <Text style={styles.label}>Security PIN</Text>
            <TextInput
              style={styles.input}
              placeholder="****"
              placeholderTextColor="#8A8A9D"
              secureTextEntry
              keyboardType="numeric"
              maxLength={4}
              value={pin}
              onChangeText={setPin}
            />
          </View>

          {/* Login Button */}
          <TouchableOpacity 
            style={styles.button} 
            activeOpacity={0.8}
            onPress={handleLogin}
          >
            <Text style={styles.buttonText}>Get Started</Text>
            <Ionicons name="arrow-forward" size={20} color="#12121A" />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#12121A', 
  },
  keyboardView: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'center',
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 50,
  },
  title: {
    color: '#FFF',
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 16,
  },
  subtitle: {
    color: '#8A8A9D',
    fontSize: 14,
    marginTop: 8,
  },
  inputContainer: {
    marginBottom: 40,
  },
  label: {
    color: '#E1F05E',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
    marginLeft: 4,
  },
  input: {
    backgroundColor: '#1C1C26',
    borderRadius: 16,
    paddingHorizontal: 20,
    paddingVertical: 16,
    color: '#FFF',
    fontSize: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#2A2A36',
  },
  button: {
    backgroundColor: '#E1F05E', 
    borderRadius: 16,
    paddingVertical: 18,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
  },
  buttonText: {
    color: '#12121A',
    fontSize: 18,
    fontWeight: 'bold',
    marginRight: 8,
  },
});