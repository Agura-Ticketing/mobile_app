import React, { useRef, useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions, Animated, Easing } from 'react-native';
import { useRouter } from 'expo-router';

const { width } = Dimensions.get('window');
const images = [
  require('../assets/images/m1.png'),
  require('../assets/images/m2.png'),
];

export default function OnboardingScreen() {
  const [activeIndex, setActiveIndex] = useState(0);
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const nextFadeAnim = useRef(new Animated.Value(0)).current;
  const router=useRouter()

  useEffect(() => {
    const interval = setInterval(() => {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 900,
          useNativeDriver: true,
          easing: Easing.linear,
        }),
        Animated.timing(nextFadeAnim, {
          toValue: 1,
          duration: 900,
          useNativeDriver: true,
          easing: Easing.linear,
        }),
      ]).start(() => {
        setActiveIndex((prev) => {
          const next = (prev + 1) % images.length;
          fadeAnim.setValue(1);
          nextFadeAnim.setValue(0);
          return next;
        });
      });
    }, 4000);
    return () => clearInterval(interval);
  }, [fadeAnim, nextFadeAnim]);

  const nextIndex = (activeIndex + 1) % images.length;

  return (
    <View style={styles.container}>
      <View style={styles.imagesRow}>
        <Animated.Image
          source={images[activeIndex]}
          style={[styles.mainImage, { opacity: fadeAnim }]}
        />
        <Animated.Image
          source={images[nextIndex]}
          style={[styles.sideImage, { opacity: nextFadeAnim }]}
        />
      </View>
      <View style={styles.dotsRow}>
        {images.map((_, idx) => (
          <View
            key={idx}
            style={[
              styles.dot,
              idx === activeIndex ? styles.activeDot : styles.inactiveDot,
            ]}
          />
        ))}
      </View>
      <Text style={styles.heading}>
        Enjoy Endless Events{"\n"}Experiences with <Text style={styles.agura}>Agura</Text>
      </Text>
      <View style={styles.underline} />
      <Text style={styles.description}>
        Agura Ticketing platform is here for your events grab{"\n"}your tickets have fun in one platform
      </Text>
      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.loginButton} onPress={() => router.push('/login')}>
          <Text style={styles.loginText}>Login</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.signupButton} onPress={()=>router.push("/signup")}>
          <Text style={styles.signupText}>Sign Up</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const MAGENTA = '#D6006D';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  imagesRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginBottom: 24,
  },
  mainImage: {
    width: width * 0.65,
    height: width * 0.5,
    borderRadius: 32,
    marginRight: -40,
    zIndex: 2,
    backgroundColor: '#222',
  },
  sideImage: {
    width: width * 0.35,
    height: width * 0.28,
    borderRadius: 28,
    marginLeft: -20,
    zIndex: 1,
    backgroundColor: '#222',
  },
  dotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
    justifyContent: 'center',
  },
  dot: {
    width: 32,
    height: 12,
    borderRadius: 8,
    marginHorizontal: 6,
  },
  activeDot: {
    backgroundColor: MAGENTA,
    width: 32,
  },
  inactiveDot: {
    backgroundColor: '#fff',
    width: 12,
  },
  heading: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
    marginTop: 8,
  },
  agura: {
    color: MAGENTA,
    fontWeight: 'bold',
  },
  underline: {
    width: 80,
    height: 6,
    backgroundColor: MAGENTA,
    borderRadius: 6,
    alignSelf: 'center',
    marginBottom: 16,
  },
  description: {
    color: '#ccc',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 32,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    width: '100%',
    marginTop: 16,
  },
  loginButton: {
    backgroundColor: MAGENTA,
    borderRadius: 32,
    paddingVertical: 16,
    paddingHorizontal: 40,
    marginRight: 12,
  },
  loginText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  signupButton: {
    backgroundColor: '#fff',
    borderRadius: 32,
    paddingVertical: 16,
    paddingHorizontal: 40,
  },
  signupText: {
    color: MAGENTA,
    fontSize: 18,
    fontWeight: 'bold',
  },
}); 