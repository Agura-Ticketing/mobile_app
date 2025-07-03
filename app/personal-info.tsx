import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Dimensions, ScrollView, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';

const { width } = Dimensions.get('window');
const MAGENTA = '#D6006D';

export default function PersonalInfoScreen() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [gender, setGender] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const [image, setImage] = useState<string | null>(null);

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });
    if (!result.canceled && result.assets && result.assets.length > 0) {
      setImage(result.assets[0].uri);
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
          <Text style={styles.heading}>Personal Information</Text>
        </View>
        {/* Description */}
        <Text style={styles.description}>
          Please fill in with your personal information
        </Text>
        {/* Photo Picker */}
        <TouchableOpacity style={styles.photoCircle} onPress={pickImage}>
          {image ? (
            <Image source={{ uri: image }} style={styles.photoPreview} />
          ) : (
            <Ionicons name="person" size={64} color="#222" />
          )}
        </TouchableOpacity>
        <TouchableOpacity onPress={pickImage}>
          <Text style={styles.addPhoto}>Add Photo</Text>
        </TouchableOpacity>
        {/* Username Input */}
        <TextInput
          style={styles.input}
          placeholder="Username"
          placeholderTextColor="#ccc"
          value={username}
          onChangeText={setUsername}
        />
        {/* Gender Dropdown */}
        <TouchableOpacity
          style={styles.input}
          onPress={() => setShowDropdown(!showDropdown)}
          activeOpacity={0.8}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <Text style={{ color: gender ? '#fff' : '#ccc', fontSize: 18 }}>
              {gender || 'Gender'}
            </Text>
            <Ionicons name={showDropdown ? 'chevron-up' : 'chevron-down'} size={24} color="#fff" />
          </View>
        </TouchableOpacity>
        {showDropdown && (
          <View style={styles.dropdown}>
            <TouchableOpacity onPress={() => { setGender('Male'); setShowDropdown(false); }} style={styles.dropdownItem}>
              <Text style={styles.dropdownText}>Male</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => { setGender('Female'); setShowDropdown(false); }} style={styles.dropdownItem}>
              <Text style={styles.dropdownText}>Female</Text>
            </TouchableOpacity>
          </View>
        )}
        {/* Next Button */}
        <TouchableOpacity style={styles.nextButton} onPress={()=>router.push("/event-categories")}>
          <Text style={styles.nextText}>Next</Text>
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
    marginBottom: 16,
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
    marginBottom: 24,
  },
  photoCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#222',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    marginTop: 8,
    overflow: 'hidden',
  },
  photoPreview: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  addPhoto: {
    color: MAGENTA,
    fontWeight: 'bold',
    fontSize: 18,
    marginBottom: 16,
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
  dropdown: {
    width: '100%',
    backgroundColor: '#222',
    borderRadius: 16,
    marginBottom: 18,
    overflow: 'hidden',
  },
  dropdownItem: {
    paddingVertical: 16,
    paddingHorizontal: 18,
  },
  dropdownText: {
    color: '#fff',
    fontSize: 18,
  },
  nextButton: {
    backgroundColor: MAGENTA,
    borderRadius: 32,
    paddingVertical: 18,
    width: '100%',
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 28,
  },
  nextText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
});
