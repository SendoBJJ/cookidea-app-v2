// Dans app/_layout.tsx
import { useFonts } from 'expo-font';
import { Stack, useRouter, useSegments } from 'expo-router';
import React, { useEffect } from 'react';
import { ActivityIndicator, View } from 'react-native';

import { darkColors } from '../constants/theme';
import { AuthProvider, useAuth } from '../context/AuthContext';
import { ThemeProvider } from '../context/themecontext';

// Ce composant interne gère la navigation une fois les contextes disponibles
function RootLayoutNav() {
  const { session, loading } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (loading) return; // On ne fait rien pendant le chargement initial

    const inTabsGroup = segments[0] === '(tabs)';

    // --- DÉBUT DE LA CORRECTION ---
    // On vérifie si la destination est la page des paramètres
    const isGoingToSettings = segments[0] === 'settings';

    if (session && !inTabsGroup && !isGoingToSettings) {
      // Si l'utilisateur est connecté, n'est pas dans les onglets ET ne va pas dans les paramètres,
      // on le redirige vers le tableau de bord.
      router.replace('/dashboard');
    } else if (!session && inTabsGroup) {
      // Si l'utilisateur n'est pas connecté mais est dans les onglets,
      // on le renvoie à l'écran de connexion.
      router.replace('/');
    }
    // --- FIN DE LA CORRECTION ---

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
        {/* --- LIGNE AJOUTÉE --- */}
        {/* Il faut aussi déclarer l'écran settings ici pour que le routeur le connaisse */}
        <Stack.Screen name="settings" /> 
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