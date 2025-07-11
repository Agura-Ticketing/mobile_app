import React from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useEventsStore } from '@/store/events-store';
import Colors from '@/constants/Colors';
import Header from '@/components/Header';
import EventCard from '@/components/EventCard';
import Carousel from '@/components/Carousel';
import SectionHeader from '@/components/SectionHeader';

export default function HomeScreen() {
  const router = useRouter();
  const { featuredEvents, userEvents } = useEventsStore();

  const handleSeeAllUpcoming = () => {
    router.push('/events/upcoming');
  };

  const handleSeeAllUserEvents = () => {
    router.push('/events/user');
  };

  const handleSearchPress = () => {
    router.push('/search');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Header showLogo showProfile showSearch onSearchPress={handleSearchPress} />
      
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <SectionHeader 
          title="Upcoming Events" 
          onSeeAllPress={handleSeeAllUpcoming}
        />
        
        <View style={styles.carouselContainer}>
          <Carousel>
            {featuredEvents.map((event) => (
              <TouchableOpacity 
                key={event.id}
                onPress={() => router.push(`/event/${event.id}`)}
              >
                <EventCard event={event} variant="featured" />
              </TouchableOpacity>
            ))}
          </Carousel>
        </View>
        
        <SectionHeader 
          title="Your Events" 
          onSeeAllPress={handleSeeAllUserEvents}
        />
        
        {userEvents.map((event) => (
          <EventCard key={event.id} event={event} />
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  carouselContainer: {
    marginBottom: 32,
  },
});