import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { brand } from '@/constants/Colors';

const { width } = Dimensions.get('window');

const DARK = '#222';

const categories = [
  { key: 'sports', label: 'Sports' },
  { key: 'art', label: 'Art' },
  { key: 'music', label: 'Music' },
  { key: 'tech', label: 'Tech' },
  { key: 'culture', label: 'Culture' },
  { key: 'film', label: 'Film' },
];

export default function EventCategoriesScreen() {
  const router = useRouter();
  const [selected, setSelected] = useState<string[]>(['sports', 'tech']);

  const toggleCategory = (key: string) => {
    setSelected((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
      <View style={styles.container}>
        {/* Back Arrow and Heading Row */}
        <View style={styles.headerRow}>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={32} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.heading}>Event Categories</Text>
        </View>
        {/* Description */}
        <Text style={styles.description}>
          Select the most event categories that interest you
        </Text>
        {/* Categories Layout */}
        <View style={styles.categoriesWrap}>
          <View style={styles.rowCenter}>
            <CategoryCircle
              label="Sports"
              selected={selected.includes('sports')}
              onPress={() => toggleCategory('sports')}
            />
          </View>
          <View style={styles.rowSpread}>
            <CategoryCircle
              label="Art"
              selected={selected.includes('art')}
              onPress={() => toggleCategory('art')}
            />
            <CategoryCircle
              label="Music"
              selected={selected.includes('music')}
              onPress={() => toggleCategory('music')}
            />
          </View>
          <View style={styles.rowCenter}>
            <CategoryCircle
              label="Tech"
              selected={selected.includes('tech')}
              onPress={() => toggleCategory('tech')}
            />
          </View>
          <View style={styles.rowSpread}>
            <CategoryCircle
              label="Culture"
              selected={selected.includes('culture')}
              onPress={() => toggleCategory('culture')}
            />
            <CategoryCircle
              label="Film"
              selected={selected.includes('film')}
              onPress={() => toggleCategory('film')}
            />
          </View>
        </View>
        
        <TouchableOpacity style={styles.saveButton}  onPress={() => router.push('../../Home/UpcomingEventsScreen')}>
          <Text style={styles.saveText}>Save Information</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

function CategoryCircle({ label, selected, onPress }: { label: string; selected: boolean; onPress: () => void }) {
  return (
    <TouchableOpacity
      style={[styles.categoryCircle, { backgroundColor: selected ? brand.primary : DARK }]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={[styles.categoryText, { color: selected ? '#fff' : '#ccc' }]}>{label}</Text>
    </TouchableOpacity>
  );
}

const CIRCLE_SIZE = width * 0.28;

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
    marginBottom: 32,
  },
  categoriesWrap: {
    width: '100%',
    marginBottom: 40,
  },
  rowCenter: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 18,
  },
  rowSpread: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 18,
  },
  categoryCircle: {
    width: CIRCLE_SIZE,
    height: CIRCLE_SIZE,
    borderRadius: CIRCLE_SIZE / 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 8,
    marginVertical: 4,
  },
  categoryText: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  saveButton: {
    backgroundColor: brand.primary,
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
