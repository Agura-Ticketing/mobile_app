import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle } from 'react-native';
import {
  AntDesign,
  MaterialIcons,
  Ionicons,
} from '@expo/vector-icons';
import Colors from '@/constants/colors';

type SocialProvider = 'apple' | 'google' | 'gmail' | 'phone';

interface SocialLoginButtonProps {
  provider: SocialProvider;
  onPress: () => void;
  style?: ViewStyle;
  showText?: boolean;
}

const SocialLoginButton: React.FC<SocialLoginButtonProps> = ({
  provider,
  onPress,
  style,
  showText = true,
}) => {
  const getIcon = () => {
    switch (provider) {
      case 'apple':
        return <AntDesign name="apple1" size={22} color="#000" />;
      case 'google':
        return <AntDesign name="google" size={22} color="#DB4437" />;
      case 'gmail':
        return <MaterialIcons name="email" size={22} color="#EA4335" />;
      case 'phone':
        return <Ionicons name="call" size={22} color="#34A853" />;
    }
  };

  const getText = () => {
    switch (provider) {
      case 'apple':
        return 'Register with Apple';
      case 'google':
        return 'Register with Google';
      case 'gmail':
        return 'Register with Gmail';
      case 'phone':
        return 'Register with Phone';
    }
  };

  return (
    <TouchableOpacity
      style={[styles.button, style]}
      onPress={onPress}
      activeOpacity={0.85}
    >
      {getIcon()}
      {showText && <Text style={[styles.text]}>{getText()}</Text>}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.card,
    borderRadius: 50,
    paddingVertical: 14,
    paddingHorizontal: 20,
    marginVertical: 8,
  },
  text: {
    fontWeight: '500',
    marginLeft: 12,
    fontSize: 16,
    color: Colors.text,
  },
});

export default SocialLoginButton;
