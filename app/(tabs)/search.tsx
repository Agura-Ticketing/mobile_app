import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useEventsStore } from '@/store/events-store';
import Colors from '@/constants/Colors';
import Header from '@/components/Header';
import SearchBar from '@/components/SearchBar';
import EventCard from '@/components/EventCard';
import SectionHeader from '@/components/SectionHeader';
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

export default function SearchScreen() {
  const router = useRouter();
  const { 
    setSearchQuery, 
    getFilteredEvents, 
    selectedCategories, 
    setSelectedCategories 
  } = useEventsStore();
  
  const [searchText, setSearchText] = useState('');
  const [localSelectedCategories, setLocalSelectedCategories] = useState<EventCategory[]>(selectedCategories);
  
  const filteredEvents = getFilteredEvents();

  const handleSearch = (text: string) => {
    setSearchText(text);
    setSearchQuery(text);
  };

  const toggleCategory = (category: EventCategory) => {
    let newCategories: EventCategory[];
    
    if (localSelectedCategories.includes(category)) {
      newCategories = localSelectedCategories.filter(c => c !== category);
    } else {
      newCategories = [...localSelectedCategories, category];
    }
    
    setLocalSelectedCategories(newCategories);
    setSelectedCategories(newCategories);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Header showLogo showProfile />
      
      <View style={styles.searchContainer}>
        <SearchBar
          value={searchText}
          onChangeText={handleSearch}
        />
      </View>
      
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.categoriesContainer}>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesScrollContent}
          >
            {categories.map((category) => (
              <CategoryButton
                key={category}
                category={category}
                selected={localSelectedCategories.includes(category)}
                onPress={() => toggleCategory(category)}
              />
            ))}
          </ScrollView>
        </View>
        
        <SectionHeader 
          title="Upcoming Events" 
          showSeeAll={false}
        />
        
        {filteredEvents.map((event) => (
          <TouchableOpacity 
            key={event.id}
            onPress={() => router.push(`/event/${event.id}`)}
          >
            <EventCard event={event} />
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  searchContainer: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  categoriesContainer: {
    marginBottom: 24,
  },
  categoriesScrollContent: {
    paddingVertical: 8,
  },
});