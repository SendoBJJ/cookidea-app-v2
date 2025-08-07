import React, { useState, useCallback } from 'react';
import { StyleSheet, SafeAreaView, FlatList, TouchableOpacity, RefreshControl, Text, View } from 'react-native';
import { useFocusEffect, Link } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../context/themecontext';
import { lightColors, darkColors, SIZES, FONTS } from '../../constants/theme';
import PostCard from '../../components/PostCard';
import { supabase } from '../../lib/supabase';

export default function CommunityScreen() {
  const { theme } = useTheme();
  const colors = theme === 'light' ? lightColors : darkColors;

  const [recipes, setRecipes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Fonction pour récupérer les recettes depuis Supabase
  const fetchRecipes = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('recipes')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error("Erreur de chargement des recettes:", error.message);
    } else if (data) {
      setRecipes(data);
    }
    setLoading(false);
  };

  // useFocusEffect se déclenche chaque fois que l'écran est affiché
  useFocusEffect(
    useCallback(() => {
      fetchRecipes();
    }, [])
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <FlatList
        data={recipes}
        renderItem={({ item }) => <PostCard recipe={item} />}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.list}
        // Affiche un message si la liste est vide
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <Text style={[FONTS.body, { color: colors.textSecondary }]}>
              {loading ? 'Chargement...' : 'Aucune recette pour le moment. Soyez le premier !'}
            </Text>
          </View>
        )}
        // Ajoute la fonctionnalité "tirer pour rafraîchir"
        refreshControl={
          <RefreshControl
            refreshing={loading}
            onRefresh={fetchRecipes}
            colors={[colors.primary]} // Pour Android
            tintColor={colors.primary} // Pour iOS
          />
        }
      />

      {/* Bouton flottant pour ajouter un post */}
      <Link href="/addPost" asChild>
        <TouchableOpacity style={[styles.fab, { backgroundColor: colors.primary }]}>
          <Ionicons name="add" size={32} color="#FFFFFF" />
        </TouchableOpacity>
      </Link>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  list: {
    padding: SIZES.padding,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 100,
  },
  fab: {
    position: 'absolute',
    width: 60,
    height: 60,
    alignItems: 'center',
    justifyContent: 'center',
    right: 30,
    bottom: 30,
    borderRadius: 30,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
});