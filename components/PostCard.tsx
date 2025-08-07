// Fichier : components/PostCard.tsx (Version de TEST SANS LINK)

import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
// import { Link } from 'expo-router'; // <-- On a enlevé le Link
import { useTheme } from '../context/themecontext';
import { lightColors, darkColors, FONTS, SIZES } from '../constants/theme';

export default function PostCard({ recipe }: { recipe: any }) {
  const { theme } = useTheme();
  const colors = theme === 'light' ? lightColors : darkColors;

  return (
    // On a remplacé le Link par un simple TouchableOpacity pour le test
    <TouchableOpacity 
      style={[styles.card, { backgroundColor: colors.card }]}
      onPress={() => alert(`Carte cliquée : ${recipe.title}`)}
    >
      <Image 
        source={{ uri: recipe.image_url || 'https://placehold.co/600x400?text=Image+non+disponible' }} 
        style={styles.image} 
      />
      <View style={styles.content}>
        <Text style={[FONTS.h2, { color: colors.text, fontSize: 18 }]}>{recipe.title}</Text>
        <Text style={[FONTS.body, { color: colors.textSecondary, marginTop: 4 }]}>Posté par ...</Text>
        <View style={styles.actions}>
          <Ionicons name="heart-outline" size={24} color={colors.textSecondary} />
          <Ionicons name="chatbubble-outline" size={24} color={colors.textSecondary} />
          <Ionicons name="bookmark-outline" size={24} color={colors.textSecondary} />
        </View>
      </View>
    </TouchableOpacity>
  );
}

// Les styles sont les mêmes qu'avant
const styles = StyleSheet.create({
  card: {
    borderRadius: SIZES.borderRadius,
    width: '100%',
    marginBottom: SIZES.padding * 2,
    overflow: 'hidden',
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4 },
      android: { elevation: 5 },
    }),
  },
  image: { width: '100%', height: 200 },
  content: { padding: SIZES.padding },
  actions: { flexDirection: 'row', alignItems: 'center', marginTop: SIZES.padding, gap: SIZES.padding },
});