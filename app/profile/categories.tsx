import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuthStore } from '@/store/auth-store';
import { useEventsStore } from '@/store/events-store';
import Colors from '@/constants/colors';
import Button from '@/components/Button';
import Header from '@/components/Header';
import CategoryButton from '@/components/CategoryButton';
import { EventCategory } from '@/mocks/events';

const categories: EventCategory[] = [
  'Sports',
  'Art',
  'Music',
  'Tech',
  'Culture',
  'Film',
];

export default function CategoriesScreen() {
  const router = useRouter();
  const { updateUser } = useAuthStore();
  const { setSelectedCategories } = useEventsStore();
  
  const [selectedCategories, setSelected] = useState<EventCategory[]>([]);

  const toggleCategory = (category: EventCategory) => {
    if (selectedCategories.includes(category)) {
      setSelected(selectedCategories.filter(c => c !== category));
    } else {
      setSelected([...selectedCategories, category]);
    }
  };

  const handleSave = () => {
    updateUser({
      categories: selectedCategories,
    });
    
    setSelectedCategories(selectedCategories);
    router.replace('/(tabs)');
  };

  return (
    <View style={styles.container}>
      <Header title="Event Categories" showBack />
      
      <View style={styles.content}>
        <Text style={styles.description}>
          Select the most event categories that interest you
        </Text>
        
        <ScrollView 
          contentContainerStyle={styles.categoriesContainer}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.categoriesGrid}>
            {categories.map((category) => (
              <CategoryButton
                key={category}
                category={category}
                selected={selectedCategories.includes(category)}
                onPress={() => toggleCategory(category)}
              />
            ))}
          </View>
        </ScrollView>
        
        <Button
          title="Save Information"
          onPress={handleSave}
          style={styles.saveButton}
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
  },
  description: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 32,
    textAlign: 'center',
  },
  categoriesContainer: {
    flexGrow: 1,
    paddingBottom: 24,
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
  },
  saveButton: {
    width: '100%',
  },
});