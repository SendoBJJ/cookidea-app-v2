import { Stack, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Image, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { darkColors, FONTS, lightColors, SIZES } from '../constants/theme';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/themecontext';
import { supabase } from '../lib/supabase';

export default function SettingsScreen() {
  const { theme } = useTheme();
  const colors = theme === 'light' ? lightColors : darkColors;
  const router = useRouter();
  const { session, setProfile } = useAuth();

  const [loading, setLoading] = useState(true);
  const [username, setUsername] = useState('');
  const [bio, setBio] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  useEffect(() => {
    if (session) {
      const fetchProfile = async () => {
        setLoading(true);
        const { data, error } = await supabase
          .from('profiles')
          .select('username, bio')
          .eq('id', session.user.id)
          .single();

        if (error && error.code !== 'PGRST116') {
          Alert.alert("Erreur", "Impossible de récupérer le profil.");
        } else if (data) {
          setUsername(data.username || '');
          setBio(data.bio || '');
        }
        setLoading(false);
      };
      fetchProfile();
    } else {
      setLoading(false);
    }
  }, [session]);

  async function handleUpdateProfile() {
    console.log("Session au moment du clic :", session);


    if (!session) return;
    setLoading(true); // On active le chargement

    try {
        // --- On essaie de mettre à jour le profil ---
        const { data, error } = await supabase
            .from('profiles')
            .upsert({ 
                id: session.user.id, 
                username: username, 
                bio: bio,
            })
            .select('username, bio') // On demande à Supabase de nous renvoyer les données insérées
            .single();

        // Si Supabase nous renvoie une erreur "contrôlée"
        if (error) {
            throw error; // On lance l'erreur pour qu'elle soit attrapée par le bloc catch
        }

        // --- Si tout a réussi ---
        Alert.alert("Succès", "Profil mis à jour !");
        
        // On met à jour le contexte global pour que toute l'app soit au courant
        if (data) {
            setProfile(data);
        }
        
        // CORRECTION DE LA REDIRECTION : On utilise router.navigate
        router.navigate('/account');

    } catch (e: any) {
        // --- S'il y a eu une erreur ---
        Alert.alert("Erreur de sauvegarde", e.message);

    } finally {
        // --- Quoi qu'il arrive, on arrête le chargement ---
        setLoading(false);
    }
  }

  async function handleUpdatePassword() {
    if (newPassword !== confirmPassword) {
      Alert.alert("Erreur", "Les mots de passe ne correspondent pas.");
      return;
    }
    if (newPassword.length < 6) {
      Alert.alert("Erreur", "Le mot de passe doit contenir au moins 6 caractères.");
      return;
    }

    setLoading(true);
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    if (error) {
      Alert.alert("Erreur", error.message);
    } else {
      Alert.alert("Succès", "Mot de passe mis à jour !");
      setNewPassword('');
      setConfirmPassword('');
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

  if (loading && !username) {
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
      <ScrollView contentContainerStyle={styles.content}>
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
        
        <Text style={[styles.label, { color: colors.textSecondary }]}>Bio</Text>
        <TextInput
          value={bio}
          onChangeText={setBio}
          style={[styles.input, { height: 100, textAlignVertical: 'top' }, { backgroundColor: colors.card, color: colors.text, borderColor: colors.border }]}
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
            {loading ? "Sauvegarde..." : "Sauvegarder le profil"}
          </Text>
        </TouchableOpacity>

        <View style={styles.divider} />

        <Text style={[styles.label, { color: colors.textSecondary }]}>Nouveau mot de passe</Text>
        <TextInput
          value={newPassword}
          onChangeText={setNewPassword}
          secureTextEntry
          style={[styles.input, { backgroundColor: colors.card, color: colors.text, borderColor: colors.border }]}
        />
        <Text style={[styles.label, { color: colors.textSecondary }]}>Confirmer le mot de passe</Text>
        <TextInput
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry
          style={[styles.input, { backgroundColor: colors.card, color: colors.text, borderColor: colors.border }]}
        />
        <TouchableOpacity 
          style={[styles.button, { backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border }]}
          onPress={handleUpdatePassword}
          disabled={loading}
        >
          <Text style={[styles.buttonText, { color: colors.text }]}>
            Changer le mot de passe
          </Text>
        </TouchableOpacity>

        <View style={styles.divider} />

        <TouchableOpacity 
          style={[styles.button, styles.logoutButton]}
          onPress={handleSignOut}
        >
          <Text style={[styles.buttonText, { color: colors.primary }]}>
            Se déconnecter
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, },
  content: { padding: SIZES.padding, paddingBottom: 50 },
  avatarContainer: { alignItems: 'center', marginVertical: SIZES.padding, },
  avatar: { width: 100, height: 100, borderRadius: 50, marginBottom: SIZES.padding, },
  label: { ...FONTS.body, marginBottom: SIZES.padding / 2, marginLeft: SIZES.padding / 4, },
  input: { width: '100%', padding: SIZES.padding, borderRadius: SIZES.borderRadius, borderWidth: 1, fontSize: SIZES.body, marginBottom: SIZES.padding, },
  button: { width: '100%', padding: SIZES.padding, borderRadius: SIZES.borderRadius, alignItems: 'center', marginTop: SIZES.padding, },
  buttonText: { ...FONTS.h3, fontWeight: 'bold', },
  logoutButton: { backgroundColor: 'transparent', },
  divider: { height: 1, backgroundColor: '#333', marginVertical: SIZES.padding * 2 },
});