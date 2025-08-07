// Dans lib/supabase.ts
import { AppState, Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = "https://oswvzeektxynjlxegjek.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9zd3Z6ZWVrdHh5bmpseGVnamVrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTIxNjA2NTYsImV4cCI6MjA2NzczNjY1Nn0.FbSfdng9PDe5WVn8UQKZU2-YtQLfuViiVhTe_yUZrCo";

// On configure les options d'authentification de manière conditionnelle
const authOptions = {
  // On ne fournit AsyncStorage que si on n'est PAS sur le web.
  storage: Platform.OS === 'web' ? undefined : AsyncStorage,
  autoRefreshToken: true,
  persistSession: true,
  detectSessionInUrl: false,
};

// On crée le client Supabase
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: authOptions,
});

// Cette partie est importante pour la gestion de la session sur mobile,
// on s'assure qu'elle ne tourne pas sur le web.
if (Platform.OS !== 'web') {
  AppState.addEventListener('change', (state) => {
    if (state === 'active') {
      supabase.auth.startAutoRefreshToken();
    } else {
      supabase.auth.stopAutoRefreshToken();
    }
  });
}