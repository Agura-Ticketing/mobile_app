import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, Dimensions, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { brand } from '@/constants/Colors';

const { width } = Dimensions.get('window');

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
          <Text style={styles.heading}>Don't Have Account ?</Text>
        </View>
        
        <Image
          source={require('../../assets/images/signup.png')}
          style={styles.illustration}
          resizeMode="contain"
        />
        
        <Text style={styles.title}>
          Buy your <Text style={styles.magenta}>Event ticket</Text> with Agura Platform
        </Text>
      
        <Text style={styles.subtitle}>
          Sign up to our app and start buying your ticket easily and faster
        </Text>
        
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
            onPress={() => router.push('/(auth)/RegisterGmailScreen')}
          />
          <SocialButton
            icon={<Ionicons name="call" size={28} color={brand.primary} />}
            text="Register with Phone"
          />
        </View>
        {/* Footer */}
        <Text style={styles.footer}>
          Already have an account ? <Text style={styles.login} onPress={() => router.push('/(auth)/Login')}>Login</Text>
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
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
    marginTop: 8,
    textAlign: 'center',
  },
  illustration: {
    width: width * 0.8,
    height: width * 0.5,
    marginBottom: 16,
    marginTop: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 6,
  },
  magenta: {
    color: brand.primary,
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 14,
    color: '#ccc',
    textAlign: 'center',
    marginBottom: 12,
  },
  socials: {
    width: '100%',
    marginVertical: 10,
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
    fontSize: 13,
    color: '#fff',
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 10,
  },
  login: {
    color: '#D6006D',
    fontWeight: 'bold',
    fontSize: 13,
  },
}); 