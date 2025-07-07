import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Dimensions, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { brand } from '@/constants/Colors';

const { width } = Dimensions.get('window');


function InputField({ placeholder, secureTextEntry = false, value, onChangeText }: any) {
  return (
    <TextInput
      style={styles.input}
      placeholder={placeholder}
      placeholderTextColor="#ccc"
      secureTextEntry={secureTextEntry}
      value={value}
      onChangeText={onChangeText}
    />
  );
}

export default function LoginScreen() {
  const router = useRouter();
  const [user, setUser] = useState('');
  const [password, setPassword] = useState('');

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
      <View style={styles.container}>
        {/* Back Arrow and Heading Row */}
        <View style={styles.headerRow}>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={32} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.heading}>Login</Text>
        </View>
       
        <InputField placeholder="Phone Number or Gmail" value={user} onChangeText={setUser} />
        <InputField placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry />
        
     
        <TouchableOpacity style={styles.forgotButton} onPress={() => router.push('./ForgotPasswordScreen')}>
          <Text style={styles.forgotText}>Forgot Password</Text>
        </TouchableOpacity>

       
        <TouchableOpacity style={styles.loginButton}>
          <Text style={styles.loginText}>Login</Text>
        </TouchableOpacity>
      
        <Text style={styles.footer}>
          Don't have an account ?{' '}
          <Text style={styles.signup} onPress={() =>router.push('/(auth)/SignUp')}>Signup</Text>
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    backgroundColor: '#000',
  },
  container: {
    flex: 1,
    backgroundColor: '#000',
    paddingHorizontal: 20,
    alignItems: 'center',
    paddingTop: 40,
    paddingBottom: 32,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    marginBottom: 24,
  },
  backButton: {
    marginRight: 8,
  },
  heading: {
    color: '#fff',
    fontSize: 26,
    fontWeight: 'bold',
  },
  input: {
    width: '100%',
    backgroundColor: '#222',
    borderRadius: 16,
    paddingVertical: 18,
    paddingHorizontal: 18,
    color: '#fff',
    fontSize: 18,
    marginBottom: 18,
  },
  forgotButton: {
    alignSelf: 'flex-start',
    marginBottom: 18,
  },
  forgotText: {
    color: '#fff',
    fontSize: 15,
  },
  loginButton: {
    backgroundColor: brand.primary,
    borderRadius: 32,
    paddingVertical: 18,
    width: '100%',
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 28,
  },
  loginText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  footer: {
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 12,
  },
  signup: {
    color: brand.primary,
    fontWeight: 'bold',
  },
}); 