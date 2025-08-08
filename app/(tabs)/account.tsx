import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ActivityIndicator, FlatList, Image, RefreshControl, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { darkColors, FONTS, lightColors, SIZES } from '../../constants/theme';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/themecontext';

// Ces deux composants n'ont pas besoin de changer
type PostItemType = { id: string; imageUrl: string; };
const userPosts: PostItemType[] = [];
const EmptyListComponent = ({ colors }: { colors: any }) => (
  <View style={styles.emptyContainer}>
    <Text style={[FONTS.body, { color: colors.textSecondary }]}>
      Aucune publication pour l'instant.
    </Text>
  </View>
);

export default function AccountScreen() {
  const { theme } = useTheme();
  const colors = theme === 'light' ? lightColors : darkColors;
  const router = useRouter();

  // --- LA CORRECTION PRINCIPALE ---
  // On récupère TOUT depuis le contexte. Plus de useState local pour le profil ou le chargement.
  const { session, profile, loading } = useAuth();

  const [isMyProfile, setIsMyProfile] = useState(true); 
  // Note: les stats devront aussi être chargées, mais on simplifie pour l'instant
  const [stats, setStats] = useState({ posts: 0, followers: 0, following: 0 });

  // CAS 1 : Le contexte est en train de charger la session et le profil.
  if (loading) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.background, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color={colors.primary} />
      </SafeAreaView>
    );
  }

  // CAS 2 : L'utilisateur est connecté, mais son profil est vide (nouveau compte).
  // C'est une sécurité importante pour éviter les erreurs.
  if (session && !profile) {
     return (
       <SafeAreaView style={[styles.emptyContainer, { backgroundColor: colors.background, padding: SIZES.padding }]}>
        <Text style={{ color: colors.text, ...FONTS.h3, textAlign: 'center', marginBottom: 20 }}>Bienvenue !</Text>
        <Text style={{ color: colors.textSecondary, ...FONTS.body, textAlign: 'center', marginBottom: 30 }}>
          Veuillez compléter votre profil pour continuer.
        </Text>
        <TouchableOpacity 
          style={[styles.editProfileButton, { backgroundColor: colors.primary }]}
          onPress={() => router.push('/settings')}
        >
          <Text style={[FONTS.body, { color: 'white', fontWeight: 'bold' }]}>Compléter mon profil</Text>
        </TouchableOpacity>
      </SafeAreaView>
    )
  }

  // Le header du profil, maintenant connecté au `profile` du contexte
  const renderProfileHeader = () => (
    <View style={styles.profileHeader}>
      <View style={styles.headerTop}>
        <Image 
          source={{ uri: 'https://placekitten.com/200/200' }}
          style={styles.avatar}
        />
        <View style={styles.statsContainer}>
          <View style={styles.stat}>
            <Text style={[FONTS.h3, { color: colors.text }]}>{stats.posts}</Text>
            <Text style={[FONTS.body, { color: colors.textSecondary }]}>Publications</Text>
          </View>
          <View style={styles.stat}>
            <Text style={[FONTS.h3, { color: colors.text }]}>{stats.followers}</Text>
            <Text style={[FONTS.body, { color: colors.textSecondary }]}>Abonnés</Text>
          </View>
          <View style={styles.stat}>
            <Text style={[FONTS.h3, { color: colors.text }]}>{stats.following}</Text>
            <Text style={[FONTS.body, { color: colors.textSecondary }]}>Abonnements</Text>
          </View>
        </View>
      </View>
      
      <View style={styles.headerBottom}>
        <Text style={[FONTS.h3, { color: colors.text }]}>
          {/* On utilise directement le `profile` du contexte */}
          {profile?.username || session?.user?.email}
        </Text>
        {profile?.bio && (
          <Text style={[FONTS.body, { color: colors.textSecondary, marginTop: 4 }]}>
            {profile.bio}
          </Text>
        )}

        {isMyProfile ? (
          <TouchableOpacity 
            style={[styles.editProfileButton, { backgroundColor: colors.card, borderColor: colors.border }]}
            onPress={() => router.push('/settings')}
          >
            <Text style={[FONTS.body, { color: colors.text, fontWeight: 'bold' }]}>Modifier le profil</Text>
          </TouchableOpacity>
        ) : (
          <></> // Logique pour les autres profils
        )}
      </View>
      
      <View style={styles.badgesSection}>
        <Text style={[FONTS.h3, { color: colors.text }]}>Badges (0)</Text>
      </View>
    </View>
  );

  // CAS 3 : Tout est chargé, on affiche la liste
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <FlatList
        data={userPosts}
        keyExtractor={item => item.id}
        numColumns={3}
        ListHeaderComponent={renderProfileHeader}
        ListEmptyComponent={<EmptyListComponent colors={colors} />}
        contentContainerStyle={userPosts.length === 0 ? { flexGrow: 1, justifyContent: 'flex-start' } : {}}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.postItem}>
            <Image source={{ uri: item.imageUrl }} style={styles.postImage} />
          </TouchableOpacity>
        )}
        // Le rafraîchissement n'est plus nécessaire car le contexte gère tout,
        // mais on peut le garder pour un rechargement manuel si besoin.
        refreshControl={
          <RefreshControl refreshing={loading} onRefresh={() => { /* Optionnel: ajouter une fonction de rechargement manuel dans le contexte */ }} tintColor={colors.primary} />
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  profileHeader: { padding: SIZES.padding, },
  headerTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', },
  avatar: { width: 80, height: 80, borderRadius: 40, },
  statsContainer: { flexDirection: 'row', flex: 1, justifyContent: 'space-evenly', },
  stat: { alignItems: 'center', },
  headerBottom: { marginTop: SIZES.padding, },
  editProfileButton: { marginTop: SIZES.padding, padding: SIZES.padding / 1.5, borderRadius: SIZES.borderRadius / 2, alignItems: 'center', borderWidth: 1, },
  badgesSection: { paddingVertical: SIZES.padding, borderTopWidth: 1, borderBottomWidth: 1, borderColor: '#333', marginTop: SIZES.padding },
  postItem: { flex: 1 / 3, aspectRatio: 1, padding: 1, },
  postImage: { width: '100%', height: '100%', },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', },
});