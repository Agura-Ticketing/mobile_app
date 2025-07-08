import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Calendar, MapPin, Clock, Share2 } from 'lucide-react-native';
import { useEventsStore } from '@/store/events-store';
import Colors from '@/constants/colors';
import Button from '@/components/Button';
import Header from '@/components/Header';

export default function EventDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { allEvents } = useEventsStore();
  
  const event = allEvents.find(e => e.id === id);
  
  if (!event) {
    return (
      <SafeAreaView style={styles.container}>
        <Header showBack />
        <View style={styles.notFoundContainer}>
          <Text style={styles.notFoundText}>Event not found</Text>
          <Button 
            title="Go Back" 
            onPress={() => router.back()} 
            style={styles.goBackButton}
          />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Header showBack />
      
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: event.image }}
            style={styles.image}
            contentFit="cover"
          />
          
          <View style={styles.shareButtonContainer}>
            <TouchableOpacity style={styles.shareButton}>
              <Share2 size={20} color={Colors.text} />
            </TouchableOpacity>
          </View>
        </View>
        
        <View style={styles.contentContainer}>
          <Text style={styles.title}>{event.title}</Text>
          <Text style={styles.price}>{event.price}</Text>
          
          <View style={styles.detailsContainer}>
            <View style={styles.detailRow}>
              <Calendar size={20} color={Colors.primary} />
              <Text style={styles.detailText}>{event.date}</Text>
            </View>
            
            <View style={styles.detailRow}>
              <MapPin size={20} color={Colors.primary} />
              <Text style={styles.detailText}>{event.location}</Text>
            </View>
            
            <View style={styles.detailRow}>
              <Clock size={20} color={Colors.primary} />
              <Text style={styles.detailText}>7:00 PM - 11:00 PM</Text>
            </View>
          </View>
          
          <View style={styles.categoryContainer}>
            <Text style={styles.categoryBadge}>{event.category}</Text>
          </View>
          
          <Text style={styles.sectionTitle}>About Event</Text>
          <Text style={styles.description}>{event.description}</Text>
        </View>
      </ScrollView>
      
      <View style={styles.footer}>
        <Button
          title="Buy Ticket"
          onPress={() => {}}
          style={styles.buyButton}
        />
      </View>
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
    paddingBottom: 100,
  },
  notFoundContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  notFoundText: {
    fontSize: 18,
    color: Colors.textSecondary,
    marginBottom: 20,
  },
  goBackButton: {
    width: 200,
  },
  imageContainer: {
    position: 'relative',
    width: '100%',
    height: 250,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  shareButtonContainer: {
    position: 'absolute',
    top: 16,
    right: 16,
  },
  shareButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  contentContainer: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 8,
  },
  price: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.primary,
    marginBottom: 16,
  },
  detailsContainer: {
    marginBottom: 24,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  detailText: {
    fontSize: 16,
    color: Colors.text,
    marginLeft: 12,
  },
  categoryContainer: {
    marginBottom: 24,
  },
  categoryBadge: {
    backgroundColor: Colors.primary,
    color: Colors.text,
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 20,
    fontSize: 14,
    fontWeight: '500',
    alignSelf: 'flex-start',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 12,
  },
  description: {
    fontSize: 14,
    lineHeight: 22,
    color: Colors.textSecondary,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Colors.background,
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  buyButton: {
    width: '100%',
  },
});