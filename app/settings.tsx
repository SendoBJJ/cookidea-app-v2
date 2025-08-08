import { Stack, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Image, SafeAreaView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { darkColors, FONTS, lightColors, SIZES } from '../constants/theme';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/themecontext';
import { supabase } from '../lib/supabase';

export default function SettingsScreen() {
  const { theme } = useTheme();
  const colors = theme === 'light' ? lightColors : darkColors;
  const router = useRouter();
  const { session } = useAuth();

  const [loading, setLoading] = useState(true);
  const [username, setUsername] = useState('');
  const [bio, setBio] = useState(''); // État pour la bio

  useEffect(() => {
    if (session) {
      const fetchProfile = async () => {
        const { data, error } = await supabase
          .from('profiles')
          .select('username, bio') // On récupère aussi la bio
          .eq('id', session.user.id)
          .single();

        if (error) {
          Alert.alert("Erreur", "Impossible de récupérer le profil.");
        } else if (data) {
          setUsername(data.username || '');
          setBio(data.bio || ''); // On met à jour l'état de la bio
        }
        setLoading(false);
      };
      fetchProfile();
    }
  }, [session]);

  async function handleUpdateProfile() {
    if (!session) return;
    setLoading(true);
    // On met à jour le nom ET la bio
    const { error } = await supabase
      .from('profiles')
      .update({ username: username, bio: bio })
      .eq('id', session.user.id);

    if (error) {
      Alert.alert("Erreur", error.message);
    } else {
      Alert.alert("Succès", "Profil mis à jour !");
      router.back(); // Revient à la page précédente
    }
    setLoading(false);
  }

  async function handleSignOut() {
    const { error } = await supabase.auth.signOut();
    if (error) {
      Alert.alert("Erreur", error.message);
    } else {
      router.replace('/'); 
    }
  }

  if (loading) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background, justifyContent: 'center' }]}>
        <ActivityIndicator size="large" color={colors.primary} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <Stack.Screen 
        options={{ 
          headerShown: true, 
          title: 'Modifier le Profil',
          headerStyle: { backgroundColor: colors.card },
          headerTintColor: colors.text,
          headerTitleStyle: { ...FONTS.h3 },
        }} 
      />
      <View style={styles.content}>
        <TouchableOpacity style={styles.avatarContainer}>
          <Image source={{ uri: 'https://placekitten.com/200/200' }} style={styles.avatar} />
          <Text style={[FONTS.body, { color: colors.primary }]}>Changer la photo</Text>
        </TouchableOpacity>

        <Text style={[styles.label, { color: colors.textSecondary }]}>Nom d'utilisateur</Text>
        <TextInput
          value={username}
          onChangeText={setUsername}
          style={[styles.input, { backgroundColor: colors.card, color: colors.text, borderColor: colors.border }]}
        />
        
        {/* Champ pour la Bio */}
        <Text style={[styles.label, { color: colors.textSecondary }]}>Bio</Text>
        <TextInput
          value={bio}
          onChangeText={setBio}
          style={[styles.input, { height: 100, textAlignVertical: 'top' }]}
          multiline
          placeholder="Parlez un peu de vous..."
          placeholderTextColor={colors.textSecondary}
        />
        
        <TouchableOpacity 
          style={[styles.button, { backgroundColor: colors.primary }]}
          onPress={handleUpdateProfile}
          disabled={loading}
        >
          <Text style={[styles.buttonText, { color: '#FFF' }]}>
            {loading ? "Sauvegarde..." : "Sauvegarder"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.button, styles.logoutButton]}
          onPress={handleSignOut}
        >
          <Text style={[styles.buttonText, { color: colors.primary }]}>
            Se déconnecter
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, },
  content: { flex: 1, padding: SIZES.padding, },
  avatarContainer: { alignItems: 'center', marginVertical: SIZES.padding, },
  avatar: { width: 100, height: 100, borderRadius: 50, marginBottom: SIZES.padding, },
  label: { ...FONTS.body, marginBottom: SIZES.padding / 2, marginLeft: SIZES.padding / 4, },
  input: { width: '100%', padding: SIZES.padding, borderRadius: SIZES.borderRadius, borderWidth: 1, fontSize: SIZES.body, marginBottom: SIZES.padding, },
  button: { width: '100%', padding: SIZES.padding, borderRadius: SIZES.borderRadius, alignItems: 'center', marginTop: SIZES.padding, },
  buttonText: { ...FONTS.h3, fontWeight: 'bold', },
  logoutButton: { backgroundColor: 'transparent', }
});