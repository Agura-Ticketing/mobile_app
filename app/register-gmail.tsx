import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Dimensions, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const { width } = Dimensions.get('window');
const MAGENTA = '#D6006D';

function SocialIconButton({ icon, onPress }: { icon: React.ReactNode; onPress?: () => void }) {
  return (
    <TouchableOpacity style={styles.socialIconButton} onPress={onPress}>
      {icon}
    </TouchableOpacity>
  );
}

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

export default function RegisterGmailScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
      <View style={styles.container}>
        {/* Back Arrow and Heading Row */}
        <View style={styles.headerRow}>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={32} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.heading}>Register with Gmail</Text>
        </View>
        {/* Input Fields */}
        <InputField placeholder="Email" value={email} onChangeText={setEmail} />
        <InputField placeholder="Phone Number" value={phone} onChangeText={setPhone} />
        <InputField placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry />
        {/* Sign Up Button */}
        <TouchableOpacity style={styles.signupButton} onPress={() => router.push('/account-verification')}>
          <Text style={styles.signupText}>Sign Up</Text>
        </TouchableOpacity>
        {/* Social Icon Buttons */}
        <View style={styles.socialIconRow}>
          <SocialIconButton icon={<Ionicons name="logo-apple" size={32} color="#000" />} />
          <SocialIconButton icon={<Ionicons name="logo-google" size={32} color="#EA4335" />} />
          <SocialIconButton icon={<Ionicons name="call" size={32} color={MAGENTA} />} />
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
  signupButton: {
    backgroundColor: MAGENTA,
    borderRadius: 32,
    paddingVertical: 18,
    width: '100%',
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 28,
  },
  signupText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  socialIconRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    width: '100%',
    marginBottom: 32,
    gap: 24,
  },
  socialIconButton: {
    backgroundColor: '#fff',
    borderRadius: 20,
    width: 70,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 10,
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