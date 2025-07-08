import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuthStore } from '@/store/auth-store';
import Colors from '@/constants/colors';

export default function SplashScreen() {
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      if (isAuthenticated) {
        router.replace('/(tabs)');
      } else {
        router.replace('/onboarding');
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, [isAuthenticated, router]);

  return (
    <LinearGradient
      colors={[Colors.primaryDark, Colors.primary, Colors.primaryLight]}
      style={styles.container}
    >
      <View style={styles.content}>
        <Text style={styles.logo}>
          <Text style={styles.logoFirst}>a</Text>
          <Text style={styles.logoSecond}>gura</Text>
        </Text>
        
        <View style={styles.loadingContainer}>
          <View style={styles.loadingBar}>
            <View style={styles.loadingProgress} />
          </View>
          <Text style={styles.loadingText}>10%</Text>
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    fontSize: 48,
    fontWeight: 'bold',
    marginBottom: 100,
  },
  logoFirst: {
    color: Colors.text,
  },
  logoSecond: {
    color: Colors.text,
  },
  loadingContainer: {
    alignItems: 'center',
    position: 'absolute',
    bottom: -100,
    width: '80%',
  },
  loadingBar: {
    height: 6,
    width: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: 8,
  },
  loadingProgress: {
    height: '100%',
    width: '10%',
    backgroundColor: Colors.text,
    borderRadius: 3,
  },
  loadingText: {
    color: Colors.text,
    fontSize: 14,
  },
});