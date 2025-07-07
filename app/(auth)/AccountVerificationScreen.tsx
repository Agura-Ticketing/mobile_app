import React, { useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Dimensions, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { brand } from '@/constants/Colors';
import PersonalInfoScreen from './PersonalInfoScreen';
const { width } = Dimensions.get('window');


export default function AccountVerificationScreen() {
  const router = useRouter();
  const [code, setCode] = React.useState(['', '', '', '', '']);
  const inputs = Array.from({ length: 5 }, () => useRef(null));

  const handleChange = (text: string, idx: number) => {
    if (text.length > 1) text = text.slice(-1);
    const newCode = [...code];
    newCode[idx] = text;
    setCode(newCode);
    if (text && idx < 4) {
      // @ts-ignore
      inputs[idx + 1].current.focus();
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
      <View style={styles.container}>
        {/* Back Arrow and Heading Row */}
        <View style={styles.headerRow}>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={32} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.heading}>Account Verification</Text>
        </View>
       
        <Text style={styles.description}>
          We have sent verification code on your email or phone use it to activate your account
        </Text>
       
        <View style={styles.codeRow}>
          {code.map((digit, idx) => (
            <TextInput
              key={idx}
              ref={inputs[idx]}
              style={styles.codeInput}
              value={digit}
              onChangeText={text => handleChange(text, idx)}
              keyboardType="number-pad"
              maxLength={1}
              returnKeyType="next"
              autoFocus={idx === 0}
            />
          ))}
        </View>
       
        <TouchableOpacity style={styles.verifyButton} onPress={() => router.push('/(auth)/PersonalInfoScreen')}>
          <Text style={styles.verifyText}>Verify Account</Text>
        </TouchableOpacity>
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
  description: {
    color: '#ccc',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 32,
  },
  codeRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    width: '100%',
    marginBottom: 40,
    gap: 12,
  },
  codeInput: {
    width: 56,
    height: 56,
    backgroundColor: '#222',
    borderRadius: 12,
    color: '#fff',
    fontSize: 28,
    textAlign: 'center',
    marginHorizontal: 6,
  },
  verifyButton: {
    backgroundColor: brand.primary,
    borderRadius: 32,
    paddingVertical: 18,
    width: '100%',
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 28,
  },
  verifyText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
}); 