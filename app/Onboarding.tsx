import React, { useEffect } from 'react';
import { View, Image, StyleSheet, Dimensions, Text } from 'react-native';
import { useRouter } from 'expo-router';

const { width, height } = Dimensions.get('window');

export default function OnboardingScreen() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace('./(auth)/signup');
    }, 2000);
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.backgroundOverlay,
          {
            width: width * 1.1,
            height: height * 0.7,
            marginTop: height * 0.04,
            marginBottom: height * 0.22,
            marginLeft: -width * 0.15,
            marginRight: -width * 0.05,
          },
        ]}
      />
      <Image
        source={require('../assets/images/Splash_logo.png')}
        style={styles.logo}
        resizeMode="contain"
      />
      <View style={styles.progressContainer}>
        <Image
          source={require('../assets/images/perc.png')}
          style={styles.progressImage}
          resizeMode="contain"
        />
        <Text style={styles.progressText}>10%</Text>
      </View>
    </View>
  );
}




const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#D6006D',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  backgroundOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    backgroundColor: 'rgba(94, 39, 253, 0.25)',
    borderColor: '#5E27FD',
    borderWidth: 1,
    borderRadius: 400,
    zIndex: 1,
  },
  logo: {
    width: width * 0.55,
    height: height * 0.13,
    zIndex: 2,
    marginBottom: 40,
  },
  progressContainer: {
    alignItems: 'center',
    marginTop: 50,
    marginBottom: 64,
    marginLeft: 199 - width / 2 + 43 / 2, 
    marginRight: 198,
    zIndex: 2,
  },
  progressImage: {
    width: 43,
    height: 55,
  },
  progressText: {
    color: '#fff',
    fontSize: 18,
    marginTop: 8,
    textAlign: 'center',
  },
}); 