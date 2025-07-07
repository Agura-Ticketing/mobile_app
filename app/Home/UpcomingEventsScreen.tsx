import React, { useRef, useEffect, useState } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, Dimensions, Animated, Easing } from 'react-native';
import { brand } from '@/constants/Colors';
const { width } = Dimensions.get('window');
const images = [
  require('../../assets/images/m1.png'),
  require('../../assets/images/m2.png'),
];


export default function TabIndex() {
  return null;
}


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
    backgroundColor:brand.primary,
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
    color: brand.primary,
    fontWeight: 'bold',
  },
  underline: {
    width: 80,
    height: 6,
    backgroundColor: brand.primary,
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
    backgroundColor: brand.primary,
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
    color: brand.primary,
    fontSize: 18,
    fontWeight: 'bold',
  },
});
