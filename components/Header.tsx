import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { ChevronLeft, Search } from 'lucide-react-native';
import Colors from '@/constants/colors';
import { useAuthStore } from '@/store/auth-store';

interface HeaderProps {
  title?: string;
  showBack?: boolean;
  showLogo?: boolean;
  showProfile?: boolean;
  showSearch?: boolean;
  onSearchPress?: () => void;
}

const Header: React.FC<HeaderProps> = ({
  title,
  showBack = false,
  showLogo = false,
  showProfile = false,
  showSearch = false,
  onSearchPress,
}) => {
  const router = useRouter();
  const { user } = useAuthStore();

  return (
    <View style={styles.container}>
      <View style={styles.leftContainer}>
        {showBack && (
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <ChevronLeft size={24} color={Colors.text} />
          </TouchableOpacity>
        )}

        {showLogo && (
          <Text style={styles.logo}>
            <Text style={styles.logoFirst}>a</Text>
            <Text style={styles.logoSecond}>gura</Text>
          </Text>
        )}

        {title && <Text style={styles.title}>{title}</Text>}
      </View>

      <View style={styles.rightContainer}>
        {showSearch && (
          <TouchableOpacity style={styles.iconButton} onPress={onSearchPress}>
            <Search size={24} color={Colors.text} />
          </TouchableOpacity>
        )}

        {showProfile && user && (
          <TouchableOpacity style={styles.profileButton} onPress={() => router.push('/profile')}>
            <Image
              source={{
                uri:
                  user.profileImage ||
                  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80',
              }}
              style={styles.profileImage}
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    width: '100%',
  },
  leftContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rightContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    marginRight: 16,
  },
  logo: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  logoFirst: {
    color: Colors.text,
  },
  logoSecond: {
    color: Colors.primary,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text,
  },
  iconButton: {
    marginLeft: 16,
  },
  profileButton: {
    marginLeft: 16,
  },
  profileImage: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.card,
  },
});

export default Header;
