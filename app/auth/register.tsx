import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import Colors from '@/constants/Colors';
import Header from '@/components/Header';
import SocialLoginButton from '@/components/SocialLoginButton';

export default function RegisterScreen() {
  const router = useRouter();

  const handleRegisterWithApple = () => router.push('/profile/setup');
  const handleRegisterWithGoogle = () => router.push('/profile/setup');
  const handleRegisterWithGmail = () => router.push('/auth/register-email');
  const handleRegisterWithPhone = () => router.push('/auth/register-phone');
  const handleLogin = () => router.push('/auth/login');

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
      <Header title="Don't Have Account?" showBack />

      <View style={styles.content}>
        <View style={styles.imageContainer}>
          <Image
            source={require('@/assets/images/signup.png')}
            style={styles.image}
            contentFit="contain"
          />
        </View>

        <Text style={styles.title}>
          Buy your <Text style={styles.highlight}>Event ticket</Text> with{'\n'}
          Agura Platform
        </Text>

        <Text style={styles.description}>
          Sign up to our app and start buying your ticket easily and faster
        </Text>

        <View style={styles.socialButtonsContainer}>
          <SocialLoginButton
            provider="apple"
            onPress={handleRegisterWithApple}
            style={styles.socialButton}
          />
          <SocialLoginButton
            provider="google"
            onPress={handleRegisterWithGoogle}
            style={styles.socialButton}
          />
          <SocialLoginButton
            provider="gmail"
            onPress={handleRegisterWithGmail}
            style={styles.socialButton}
          />
          <SocialLoginButton
            provider="phone"
            onPress={handleRegisterWithPhone}
            style={styles.socialButton}
          />
        </View>

        <View style={styles.loginContainer}>
          <Text style={styles.loginText}>Already have an account? </Text>
          <TouchableOpacity onPress={handleLogin}>
            <Text style={styles.loginLink}>Login</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 40,
    alignItems: 'center',
  },
  imageContainer: {
    width: '100%',
    height: 200,
    marginBottom: 24,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: Colors.text,
    textAlign: 'center',
    marginBottom: 16,
    lineHeight: 30,
  },
  highlight: {
    color: Colors.primary,
  },
  description: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: 32,
  },
  socialButtonsContainer: {
    width: '100%',
    marginBottom: 24,
  },
  socialButton: {
    backgroundColor: '#fff',
    marginBottom: 12,
  },
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  loginText: {
    color: Colors.textSecondary,
    fontSize: 14,
  },
  loginLink: {
    color: Colors.primary,
    fontSize: 14,
    fontWeight: '500',
  },
});
