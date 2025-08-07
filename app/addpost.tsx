// Dans app/addPost.tsx

import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TextInput, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '../context/themecontext';
import { lightColors, darkColors, FONTS, SIZES } from '../constants/theme';
import { supabase } from '../lib/supabase';

export default function AddPostScreen() {
  const { theme } = useTheme();
  const colors = theme === 'light' ? lightColors : darkColors;
  const router = useRouter();

  const [title, setTitle] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleAddRecipe() {
    setLoading(true);
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      Alert.alert("Erreur", "Vous devez être connecté pour poster une recette.");
      setLoading(false);
      return;
    }

    if (!title) {
        Alert.alert("Erreur", "Veuillez donner un titre à votre recette.");
        setLoading(false);
        return;
    }

    const { error } = await supabase
      .from('recipes')
      .insert({
        title: title,
        image_url: imageUrl,
        user_id: user.id,
      });

    if (error) {
      Alert.alert("Erreur lors de la publication", error.message);
    } else {
      Alert.alert("Succès", "Votre recette a été publiée !");
      router.back();
    }
    setLoading(false);
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[styles.label, { color: colors.text }]}>Titre de la recette</Text>
        <TextInput
          value={title}
          onChangeText={setTitle}
          placeholder="Ex: Gratin de saumon facile"
          placeholderTextColor={colors.textSecondary}
          style={[styles.input, { backgroundColor: colors.card, color: colors.text, borderColor: colors.border }]}
        />

        <Text style={[styles.label, { color: colors.text }]}>URL de l'image (optionnel)</Text>
        <TextInput
          value={imageUrl}
          onChangeText={setImageUrl}
          placeholder="https://exemple.com/image.jpg"
          placeholderTextColor={colors.textSecondary}
          style={[styles.input, { backgroundColor: colors.card, color: colors.text, borderColor: colors.border }]}
        />
        
        <TouchableOpacity 
          style={[styles.button, { backgroundColor: colors.primary }]}
          onPress={handleAddRecipe}
          disabled={loading}
        >
          <Text style={styles.buttonText}>{loading ? "Publication..." : "Publier la recette"}</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: SIZES.padding },
  label: { ...FONTS.h2, fontSize: 16, marginTop: SIZES.padding, marginBottom: SIZES.padding / 2 },
  input: { width: '100%', padding: SIZES.padding, borderRadius: SIZES.borderRadius / 2, borderWidth: 1, fontSize: SIZES.body },
  button: { width: '100%', padding: SIZES.padding, borderRadius: SIZES.borderRadius, alignItems: 'center', marginTop: SIZES.padding * 2 },
  buttonText: { color: '#FFFFFF', fontSize: SIZES.body, fontWeight: 'bold' },
});