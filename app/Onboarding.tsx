import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import Colors from '@/constants/colors';
import Button from '@/components/Button';
import Carousel from '@/components/Carousel';
import Images from '@/constants/images';

const { height, width } = Dimensions.get('window');

export default function OnboardingScreen() {
  const router = useRouter();

  const handleLogin = () => {
    router.push('/auth/login');
  };

  const handleSignUp = () => {
    router.push('/auth/register');
  };

  return (
    <View style={styles.container}>
      {/* Carousel Area */}
      <View style={styles.carouselContainer}>
        <Carousel>
          <Image
            source={{ uri: Images.concertImage1 }}
            style={styles.image}
            contentFit="cover"
          />
          <Image
            source={{ uri: Images.concertImage2 }}
            style={styles.image}
            contentFit="cover"
          />
        </Carousel>
      </View>

      {/* Content Area */}
      <View style={styles.contentContainer}>
        <Text style={styles.title}>
          Enjoy Endless Events{'\n'}
          Experiences with <Text style={styles.highlight}>Agura</Text>
        </Text>

        <Text style={styles.description}>
          Agura ticketing platform is here for your events — grab your tickets and have fun, all in one place.
        </Text>

        <View style={styles.buttonRow}>
          <Button
            title="Login"
            variant="primary"
            style={styles.loginButton}
            onPress={handleLogin}
          />
          <Button
            title="Sign Up"
            variant="outline"
            style={styles.signUpButton}
            onPress={handleSignUp}
          />
        </View>
      </View>
    </View>
  );
}

const SPACING = 24;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  carouselContainer: {
    height: height * 0.6, // 60% screen height
    width: '100%',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    overflow: 'hidden',
    marginBottom: SPACING,
  },
  image: {
    width,
    height: '100%',
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: SPACING,
    paddingTop: SPACING,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.text,
    textAlign: 'center',
    lineHeight: 32,
    marginBottom: SPACING / 1.5,
  },
  highlight: {
    color: Colors.primary,
  },
  description: {
    fontSize: 16,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: SPACING,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  loginButton: {
    flex: 1,
    marginRight: 8,
  },
  signUpButton: {
    flex: 1,
    marginLeft: 8,
  },
});
