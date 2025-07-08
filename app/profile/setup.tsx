import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { Camera } from 'lucide-react-native';
import { useAuthStore } from '@/store/auth-store';
import Colors from '@/constants/colors';
import Button from '@/components/Button';
import Input from '@/components/Input';
import Header from '@/components/Header';

export default function ProfileSetupScreen() {
  const router = useRouter();
  const { updateUser } = useAuthStore();
  
  const [username, setUsername] = useState('');
  const [gender, setGender] = useState('');
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [validationError, setValidationError] = useState('');

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      setProfileImage(result.assets[0].uri);
    }
  };

  const validateForm = () => {
    if (!username) {
      setValidationError('Please enter a username');
      return false;
    }
    
    setValidationError('');
    return true;
  };

  const handleNext = () => {
    if (!validateForm()) return;
    
    updateUser({
      username,
      gender,
      profileImage: profileImage || undefined,
    });
    
    router.push('/profile/categories');
  };

  return (
    <View style={styles.container}>
      <Header title="Personal Information" showBack />
      
      <View style={styles.content}>
        <Text style={styles.description}>
          Please fill in with your personal information
        </Text>
        
        <TouchableOpacity style={styles.profileImageContainer} onPress={pickImage}>
          {profileImage ? (
            <Image
              source={{ uri: profileImage }}
              style={styles.profileImage}
            />
          ) : (
            <View style={styles.profileImagePlaceholder}>
              <Camera size={24} color={Colors.textSecondary} />
            </View>
          )}
          <Text style={styles.addPhotoText}>Add Photo</Text>
        </TouchableOpacity>
        
        <View style={styles.inputContainer}>
          <Input
            placeholder="Username"
            value={username}
            onChangeText={setUsername}
            error={validationError}
          />
          
          <View style={styles.genderSelector}>
            <TouchableOpacity
              style={[
                styles.genderOption,
                gender === 'Male' && styles.selectedGender,
              ]}
              onPress={() => setGender('Male')}
            >
              <Text
                style={[
                  styles.genderText,
                  gender === 'Male' && styles.selectedGenderText,
                ]}
              >
                Male
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[
                styles.genderOption,
                gender === 'Female' && styles.selectedGender,
              ]}
              onPress={() => setGender('Female')}
            >
              <Text
                style={[
                  styles.genderText,
                  gender === 'Female' && styles.selectedGenderText,
                ]}
              >
                Female
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[
                styles.genderOption,
                gender === 'Other' && styles.selectedGender,
              ]}
              onPress={() => setGender('Other')}
            >
              <Text
                style={[
                  styles.genderText,
                  gender === 'Other' && styles.selectedGenderText,
                ]}
              >
                Other
              </Text>
            </TouchableOpacity>
          </View>
        </View>
        
        <Button
          title="Next"
          onPress={handleNext}
          style={styles.nextButton}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 40,
    alignItems: 'center',
  },
  description: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 32,
    textAlign: 'center',
  },
  profileImageContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.card,
  },
  profileImagePlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.card,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addPhotoText: {
    color: Colors.primary,
    marginTop: 8,
    fontSize: 14,
  },
  inputContainer: {
    width: '100%',
    marginBottom: 32,
  },
  genderSelector: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  genderOption: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: Colors.card,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  selectedGender: {
    backgroundColor: Colors.primary,
  },
  genderText: {
    color: Colors.text,
    fontSize: 14,
  },
  selectedGenderText: {
    fontWeight: 'bold',
  },
  nextButton: {
    width: '100%',
  },
});