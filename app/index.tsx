import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuthStore } from '@/store/auth-store';
import Colors from '@/constants/colors';

export default function SplashScreen() {
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();
  const [progress, setProgress] = useState(0);

  // Simulate progress loading
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 10;
      });
    }, 150);

    return () => clearInterval(interval);
  }, []);

  // Navigation after progress complete
  useEffect(() => {
    if (progress === 100) {
      setTimeout(() => {
        if (isAuthenticated) {
          router.replace('/(tabs)');
        } else {
          router.replace('/onboarding');
        }
      }, 500);
    }
  }, [progress, isAuthenticated, router]);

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
            <View style={[styles.loadingProgress, { width: `${progress}%` }]} />
          </View>
          <Text style={styles.loadingText}>{progress}%</Text>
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
    backgroundColor: Colors.text,
    borderRadius: 3,
  },
  loadingText: {
    color: Colors.text,
    fontSize: 14,
  },
});
