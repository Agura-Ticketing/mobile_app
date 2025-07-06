import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, Dimensions, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const { width } = Dimensions.get('window');
const MAGENTA = '#D6006D';
const router=useRouter()

function SocialButton({ icon, text, color, onPress }: { icon: React.ReactNode; text: string; color?: string; onPress?: () => void }) {
  return (
    <TouchableOpacity style={styles.socialButton} onPress={onPress}>
      <View style={styles.socialIcon}>{icon}</View>
      <Text style={styles.socialText}>{text}</Text>
    </TouchableOpacity>
  );
}

export default function SignUpScreen({ navigation }: any) {
  return (
    <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
      <View style={styles.container}>
        {/* Back Arrow and Heading Row */}
        <View style={styles.headerRow}>
          <TouchableOpacity style={styles.backButton} onPress={() =>router.back()}>
            <Ionicons name="arrow-back" size={32} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.heading}>Don’t Have Account ?</Text>
        </View>
        {/* Illustration */}
        <Image
          source={require('../assets/images/signup.png')}
          style={styles.illustration}
          resizeMode="contain"
        />
        {/* Title */}
        <Text style={styles.title}>
          Buy your <Text style={styles.magenta}>Event ticket</Text> with Agura Platform
        </Text>
        {/* Subtitle */}
        <Text style={styles.subtitle}>
          Sign up to our app and start buying your ticket easily and faster
        </Text>
        {/* Social Buttons */}
        <View style={styles.socials}>
          <SocialButton
            icon={<Ionicons name="logo-apple" size={28} color="#000" />}
            text="Register with Apple"
          />
          <SocialButton
            icon={<Ionicons name="logo-google" size={28} color="#EA4335" />}
            text="Register with Google"
          />
          <SocialButton
            icon={<Ionicons name="mail" size={28} color="#EA4335" />}
            text="Register with Gmail"
            onPress={() => router.push('/register-gmail')}
          />
          <SocialButton
            icon={<Ionicons name="call" size={28} color={MAGENTA} />}
            text="Register with Phone"
          />
        </View>
        {/* Footer */}
        <Text style={styles.footer}>
          Already have an account ? <Text style={styles.login} onPress={() => router.push('/login')}>Login</Text>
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
    marginBottom: 10,
  },
  backButton: {
    marginRight: 8,
  },
  heading: {
    color: '#fff',
    fontSize: 26,
    fontWeight: 'bold',
  },
  illustration: {
    width: width * 0.8,
    height: width * 0.5,
    marginBottom: 16,
    marginTop: 8,
  },
  title: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
  },
  magenta: {
    color: MAGENTA,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#ccc',
    fontSize: 15,
    textAlign: 'center',
    marginBottom: 24,
  },
  socials: {
    width: '100%',
    marginBottom: 24,
  },
  socialButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 32,
    paddingVertical: 16,
    paddingHorizontal: 24,
    marginBottom: 16,
   
  },
  socialIcon: {
    marginRight: 16,
    width: 32,
    alignItems: 'center',
  },
  socialText: {
    color: '#000',
    fontSize: 18,
    fontWeight: 'bold',
  },
  footer: {
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 12,
  },
  login: {
    color: MAGENTA,
    fontWeight: 'bold',
  },
}); 