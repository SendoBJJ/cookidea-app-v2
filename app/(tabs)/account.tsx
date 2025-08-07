import React, { useState } from 'react';
import { StyleSheet, SafeAreaView, View, Text, Image, TouchableOpacity, FlatList } from 'react-native';
import { useTheme } from '../../context/themecontext';
import { lightColors, darkColors, FONTS, SIZES } from '../../constants/theme';

// --- DÉBUT DE LA CORRECTION ---

// Étape 1 : On définit le type pour un seul post
type PostItemType = {
  id: string;
  imageUrl: string;
};

// Étape 2 : On applique ce type à notre constante, même si elle est vide
const userPosts: PostItemType[] = [];

// On définit les types pour les props du composant EmptyPostListComponent
interface EmptyListComponentProps {
  colors: typeof lightColors | typeof darkColors;
}

// On crée un petit composant pour le message "liste vide"
const EmptyListComponent = ({ colors }: EmptyListComponentProps) => (
  <View style={styles.emptyContainer}>
    <Text style={[FONTS.body, { color: colors.textSecondary }]}>
      Aucune publication pour l'instant.
    </Text>
  </View>
);

// --- FIN DE LA MODIFICATION ---


export default function AccountScreen() {
  const { theme } = useTheme();
  const colors = theme === 'light' ? lightColors : darkColors;

  const [isMyProfile, setIsMyProfile] = useState(true);

  const renderProfileHeader = () => (
    <>
      {/* --- Header du Profil (votre code existant, inchangé) --- */}
      <View style={[styles.profileHeader, { borderBottomColor: colors.border }]}>
        <View style={styles.profileInfo}>
          <Image 
            source={{ uri: 'https://placekitten.com/200/200' }}
            style={styles.avatar}
          />
          <View style={styles.statsContainer}>
            <View style={styles.stat}>
              <Text style={[FONTS.h3, { color: colors.text }]}>123</Text>
              <Text style={[FONTS.body, { color: colors.textSecondary }]}>Followers</Text>
            </View>
            <View style={styles.stat}>
              <Text style={[FONTS.h3, { color: colors.text }]}>321</Text>
              <Text style={[FONTS.body, { color: colors.textSecondary }]}>Following</Text>
            </View>
          </View>
        </View>
        
        <Text style={[FONTS.h3, styles.profileName, { color: colors.text }]}>Aymen Rouabehi</Text>
        <Text style={[FONTS.body, styles.profileBio, { color: colors.textSecondary }]}>
          Fugiat veniam voluptate qui nisi laborum officia reprehenderit. Dolore cillum aliqua deserunt.
        </Text>

        {isMyProfile ? (
          <TouchableOpacity style={[styles.editProfileButton, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[FONTS.body, { color: colors.text, fontWeight: 'bold' }]}>Modifier le profil</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.buttonRow}>
            <TouchableOpacity style={[styles.followButton, { backgroundColor: colors.primary }]}>
              <Text style={[FONTS.body, { color: '#FFF', fontWeight: 'bold' }]}>S'abonner</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.messageButton, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <Text style={[FONTS.body, { color: colors.text, fontWeight: 'bold' }]}>Message</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      <View style={styles.badgesSection}>
        <Text style={[FONTS.h3, { color: colors.text }]}>Badges (31)</Text>
      </View>
    </>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <FlatList
        data={userPosts}
        keyExtractor={item => item.id}
        numColumns={3}
        ListHeaderComponent={renderProfileHeader}
        // --- DÉBUT DE LA MODIFICATION ---
        // On dit à la FlatList quoi afficher si les données (userPosts) sont vides
        ListEmptyComponent={<EmptyListComponent colors={colors} />}
        // Ce style permet de s'assurer que le message "liste vide" est bien centré
        contentContainerStyle={userPosts.length === 0 ? { flexGrow: 1, justifyContent: 'center' } : {}}
        // --- FIN DE LA MODIFICATION ---
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.postItem}>
            <Image source={{ uri: item.imageUrl }} style={styles.postImage} />
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  // ... (tous vos styles existants restent les mêmes)
  profileHeader: { padding: SIZES.padding, borderBottomWidth: 1, },
  profileInfo: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', },
  avatar: { width: 80, height: 80, borderRadius: 40, },
  statsContainer: { flexDirection: 'row', flex: 1, justifyContent: 'space-evenly', },
  stat: { alignItems: 'center', },
  profileName: { marginTop: SIZES.padding, },
  profileBio: { marginTop: SIZES.padding / 2, },
  editProfileButton: { marginTop: SIZES.padding, width: '100%', padding: SIZES.padding / 1.5, borderRadius: SIZES.borderRadius / 2, alignItems: 'center', borderWidth: 1, },
  buttonRow: { flexDirection: 'row', marginTop: SIZES.padding, gap: SIZES.padding / 2, },
  followButton: { flex: 1, padding: SIZES.padding / 1.5, borderRadius: SIZES.borderRadius / 2, alignItems: 'center', },
  messageButton: { flex: 1, padding: SIZES.padding / 1.5, borderRadius: SIZES.borderRadius / 2, alignItems: 'center', borderWidth: 1, },
  badgesSection: { padding: SIZES.padding, },
  postItem: { flex: 1 / 3, aspectRatio: 1, padding: 1, },
  postImage: { width: '100%', height: '100%', },
  // --- STYLE AJOUTÉ ---
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});