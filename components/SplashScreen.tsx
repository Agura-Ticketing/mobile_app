import React from 'react';
import { View, Image, StyleSheet, Dimensions, ActivityIndicator } from 'react-native';
import Colors from '../constants/Colors';

const { width, height } = Dimensions.get('window');

export default function SplashScreen() {
  return (
    <View style={styles.container}>
      {/* Styled background overlay */}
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
      {/* Logo */}
      <Image
        source={require('../assets/images/Splash_logo.png')}
        style={styles.logo}
        resizeMode="contain"
      />
      {/* Loading indicator */}
      <ActivityIndicator size="large" color="#fff" style={styles.loading} />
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
  },
  loading: {
    position: 'absolute',
    bottom: height * 0.08,
    alignSelf: 'center',
    zIndex: 2,
  },
}); 