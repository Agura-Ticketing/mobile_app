import React, { useEffect } from 'react';
import { useRouter } from 'expo-router';
import SplashScreen from '../components/SplashScreen';

export default function SplashScreenEntry() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace('./onboarding');
    }, 2000);
    return () => clearTimeout(timer);
  }, [router]);

  return <SplashScreen />;
}
