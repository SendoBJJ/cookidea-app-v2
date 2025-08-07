import React, { useEffect } from 'react';
import { Stack, useRouter, useSegments } from 'expo-router';
import { useFonts } from 'expo-font';
import { ActivityIndicator, View } from 'react-native';

import { darkColors } from '../constants/theme';
import { ThemeProvider } from '../context/themecontext';
import { AuthProvider, useAuth } from '../context/AuthContext';

// Ce composant interne gère la navigation une fois les contextes disponibles
function RootLayoutNav() {
  const { session, loading } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (loading) return; // On ne fait rien pendant le chargement initial

    const inTabsGroup = segments[0] === '(tabs)';

    if (session && !inTabsGroup) {
      // Si l'utilisateur est connecté et n'est pas dans les onglets,
      // on le redirige vers le tableau de bord.
      router.replace('/dashboard');
    } else if (!session && inTabsGroup) {
      // Si l'utilisateur n'est pas connecté mais est dans les onglets,
      // on le renvoie à l'écran de connexion.
      router.replace('/');
    }
  }, [session, loading, segments, router]);

  // Affiche un écran de chargement pendant que la session est vérifiée
  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: darkColors.background }}>
        <ActivityIndicator size="large" color={darkColors.primary} />
      </View>
    );
  }

  return (
    <ThemeProvider>
      <Stack initialRouteName="index" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen 
          name="addPost" 
          options={{ 
            presentation: 'modal',
            headerShown: true,
            title: 'Nouvelle Recette' 
          }} 
        />
      </Stack>
    </ThemeProvider>
  );
}

// C'est le composant principal exporté par le fichier
export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    'Poppins-Regular': require('../assets/fonts/Poppins-Regular.ttf'),
    'Poppins-Bold': require('../assets/fonts/Poppins-Bold.ttf'),
  });

  if (!fontsLoaded) {
    return null; // Affiche un écran vide pendant le chargement des polices
  }

  return (
    <AuthProvider>
      <RootLayoutNav />
    </AuthProvider>
  );
}