import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Dimensions, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const { width } = Dimensions.get('window');
const MAGENTA = '#D6006D';

export default function ResetPasswordScreen() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
      <View style={styles.container}>
        {/* Back Arrow and Heading Row */}
        <View style={styles.headerRow}>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={32} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.heading}>Forgot Password</Text>
        </View>
        {/* Description */}
        <Text style={styles.description}>
          Enter the new password for your account
        </Text>
        {/* Input Fields */}
        <TextInput
          style={styles.input}
          placeholder="New Password"
          placeholderTextColor="#ccc"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
        <TextInput
          style={styles.input}
          placeholder="Confirm Password"
          placeholderTextColor="#ccc"
          value={confirm}
          onChangeText={setConfirm}
          secureTextEntry
        />
        {/* Save Button */}
        <TouchableOpacity style={styles.saveButton} onPress={()=>router.push("/login")}>
          <Text style={styles.saveText}>Save Password</Text>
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
  saveButton: {
    backgroundColor: MAGENTA,
    borderRadius: 32,
    paddingVertical: 18,
    width: '100%',
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 28,
  },
  saveText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
});
