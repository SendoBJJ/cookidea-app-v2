// Dans app/index.tsx

import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TextInput, TouchableOpacity, Alert, StatusBar } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '../context/themecontext';
import { lightColors, darkColors, SIZES } from '../constants/theme';
import CookideaLogo from '../components/CookideaLogo';
import { supabase } from '../lib/supabase';

export default function AuthScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const colors = theme === 'light' ? lightColors : darkColors;

  // --- DÉBUT DES MODIFICATIONS ---

  const [isLoginView, setIsLoginView] = useState(true); // Pour alterner entre Connexion et Inscription
  const [username, setUsername] = useState(''); // Nouvel état pour le nom d'utilisateur
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSignUp() {
    if (!username) {
      Alert.alert("Erreur", "Veuillez entrer un nom d'utilisateur.");
      return;
    }
    setLoading(true);
    // 1. Crée l'utilisateur dans le service d'authentification
    const { data: { user }, error: authError } = await supabase.auth.signUp({ email, password });

    if (authError) {
      Alert.alert("Erreur", authError.message);
    } else if (user) {
      // 2. Si l'utilisateur est créé, on insère son profil dans notre table "profiles"
      const { error: profileError } = await supabase
        .from('profiles')
        .insert({ id: user.id, username: username });
      
      if (profileError) {
        Alert.alert("Erreur de profil", profileError.message);
      } else {
        Alert.alert("Succès", "Compte créé ! Veuillez vérifier votre e-mail pour confirmer.");
      }
    }
    setLoading(false);
  }

  // La fonction de connexion ne change pas
  async function handleSignIn() {
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) Alert.alert("Erreur", error.message);
    else router.replace('/dashboard');
    setLoading(false);
  }

  // --- FIN DES MODIFICATIONS ---

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={theme === 'light' ? 'dark-content' : 'light-content'} />
      
      <View style={styles.content}>
        <CookideaLogo />
        
        {/* Affiche le champ "Nom" uniquement en mode Inscription */}
        {!isLoginView && (
          <TextInput
            placeholder="Votre nom"
            placeholderTextColor={colors.textSecondary}
            style={[styles.input, { backgroundColor: colors.card, color: colors.text, borderColor: colors.border }]}
            value={username}
            onChangeText={setUsername}
          />
        )}
        
        <TextInput
          placeholder="votre@email.com"
          placeholderTextColor={colors.textSecondary}
          style={[styles.input, { backgroundColor: colors.card, color: colors.text, borderColor: colors.border }]}
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
        />
        <TextInput
          placeholder="Mot de passe"
          placeholderTextColor={colors.textSecondary}
          style={[styles.input, { backgroundColor: colors.card, color: colors.text, borderColor: colors.border }]}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        {isLoginView ? (
          <>
            {/* Vue Connexion */}
            <TouchableOpacity 
              style={[styles.button, { backgroundColor: colors.primary }]}
              onPress={handleSignIn}
              disabled={loading}
            >
              <Text style={[styles.buttonText, { color: theme === 'light' ? '#FFFFFF' : '#121212' }]}>
                {loading ? "Connexion..." : "Se connecter"}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setIsLoginView(false)}>
              <Text style={[styles.linkText, { color: colors.textSecondary }]}>
                Pas de compte ? <Text style={{ color: colors.primary }}>Créer un compte</Text>
              </Text>
            </TouchableOpacity>
          </>
        ) : (
          <>
            {/* Vue Inscription */}
            <TouchableOpacity 
              style={[styles.button, { backgroundColor: colors.primary }]}
              onPress={handleSignUp}
              disabled={loading}
            >
              <Text style={[styles.buttonText, { color: theme === 'light' ? '#FFFFFF' : '#121212' }]}>
                {loading ? "Création..." : "Créer un compte"}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setIsLoginView(true)}>
              <Text style={[styles.linkText, { color: colors.textSecondary }]}>
                Déjà un compte ? <Text style={{ color: colors.primary }}>Se connecter</Text>
              </Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1 
  },
  content: { 
    flex: 1, 
    justifyContent: 'center', 
    paddingHorizontal: SIZES.padding * 2 
  },
  input: { 
    width: '100%', 
    padding: SIZES.padding, 
    borderRadius: SIZES.borderRadius / 2, 
    borderWidth: 1, 
    fontSize: SIZES.body, 
    marginVertical: SIZES.padding / 2, 
  },
  button: { 
    width: '100%', 
    padding: SIZES.padding, 
    borderRadius: SIZES.borderRadius / 2, 
    alignItems: 'center', 
    marginVertical: SIZES.padding / 2, 
  },
  buttonText: { 
    fontSize: SIZES.body, 
    fontWeight: 'bold' 
  },
  linkText: {
    marginTop: SIZES.padding,
    textAlign: 'center',
  }
});