import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuthStore } from '@/store/auth-store';
import Colors from '@/constants/colors';
import Button from '@/components/Button';
import Input from '@/components/Input';
import Header from '@/components/Header';
import AuthLayout from '@/components/AuthLayout';

export default function LoginScreen() {
  const router = useRouter();
  const { login, isLoading, error } = useAuthStore();

  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [validationErrors, setValidationErrors] = useState({
    email: '',
    phone: '',
    password: '',
  });

  const validateForm = () => {
    const errors = { email: '', phone: '', password: '' };
    if (!email && !phone) {
      errors.email = 'Enter email or phone';
      errors.phone = 'Enter email or phone';
    }
    if (!password) errors.password = 'Please enter your password';
    setValidationErrors(errors);
    return (!errors.email && !errors.phone && !errors.password);
  };

  const handleLogin = async () => {
    if (!validateForm()) return;

    const identifier = email || phone;

    try {
      await login({ identifier, password });
      router.replace('/(tabs)');
    } catch {
      // handled in store
    }
  };

  return (
    <AuthLayout>
      <Header title="Login" showBack />

      <View style={styles.content}>
        <View style={styles.inputContainer}>
          <Input
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            error={validationErrors.email}
            autoCapitalize="none"
            keyboardType="email-address"
          />

          <Input
            placeholder="Phone Number"
            value={phone}
            onChangeText={setPhone}
            error={validationErrors.phone}
            keyboardType="phone-pad"
          />

          <Input
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            error={validationErrors.password}
            isPassword
          />

          <TouchableOpacity
            onPress={() => router.push('/auth/forgot-password')}
            style={styles.forgotPasswordLink}
          >
            <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
          </TouchableOpacity>
        </View>

        {error && <Text style={styles.errorText}>{error}</Text>}

        <Button
          title="Login"
          onPress={handleLogin}
          loading={isLoading}
          style={styles.loginButton}
        />

        <View style={styles.signupContainer}>
          <Text style={styles.signupText}>Don't have an account? </Text>
          <TouchableOpacity onPress={() => router.push('/auth/register')}>
            <Text style={styles.signupLink}>Signup</Text>
          </TouchableOpacity>
        </View>
      </View>
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    justifyContent: 'space-between',
    marginTop: 16,
  },
  inputContainer: {
    width: '100%',
  },
  forgotPasswordLink: {
    alignSelf: 'flex-start',
    marginTop: 8,
  },
  forgotPasswordText: {
    color: Colors.text,
    fontSize: 14,
  },
  errorText: {
    color: Colors.error,
    marginTop: 16,
    textAlign: 'center',
  },
  loginButton: {
    marginTop: 32,
  },
  signupContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
  },
  signupText: {
    color: Colors.textSecondary,
    fontSize: 14,
  },
  signupLink: {
    color: Colors.primary,
    fontSize: 14,
    fontWeight: '500',
  },
});
