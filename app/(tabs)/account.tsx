import { useFocusEffect, useRouter } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { ActivityIndicator, FlatList, Image, RefreshControl, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { darkColors, FONTS, lightColors, SIZES } from '../../constants/theme';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/themecontext';
import { supabase } from '../../lib/supabase';

type PostItemType = {
  id: string;
  imageUrl: string;
};
const userPosts: PostItemType[] = [];

interface EmptyListComponentProps {
  colors: typeof lightColors | typeof darkColors;
}

const EmptyListComponent = ({ colors }: EmptyListComponentProps) => (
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
  const { session } = useAuth();

  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<{ username: string, bio: string | null } | null>(null);
  const [stats, setStats] = useState({ posts: 0, followers: 0, following: 0 });
  
  const fetchProfileData = useCallback(async () => {
    if (!session) return;
    
    const { data: profileData } = await supabase
      .from('profiles')
      .select('username, bio')
      .eq('id', session.user.id)
      .single();

    const { count: followersCount } = await supabase.from('follows').select('*', { count: 'exact', head: true }).eq('following_id', session.user.id);
    const { count: followingCount } = await supabase.from('follows').select('*', { count: 'exact', head: true }).eq('follower_id', session.user.id);
    
    if (profileData) setProfile(profileData);
    setStats({ posts: userPosts.length, followers: followersCount || 0, following: followingCount || 0 });

    setLoading(false);
  }, [session]);

  useFocusEffect(
    useCallback(() => {
      fetchProfileData();
    }, [fetchProfileData])
  );

  const [isMyProfile, setIsMyProfile] = useState(true);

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

  if (loading) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.background, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color={colors.primary} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <FlatList
        data={userPosts}
        keyExtractor={item => item.id}
        numColumns={3}
        ListHeaderComponent={renderProfileHeader}
        ListEmptyComponent={<EmptyListComponent colors={colors} />}
        contentContainerStyle={userPosts.length === 0 ? { flexGrow: 1, justifyContent: 'center' } : {}}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.postItem}>
            <Image source={{ uri: item.imageUrl }} style={styles.postImage} />
          </TouchableOpacity>
        )}
        refreshControl={
          <RefreshControl refreshing={loading} onRefresh={fetchProfileData} tintColor={colors.primary} />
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