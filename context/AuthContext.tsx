// Dans context/AuthContext.tsx

import { Session } from '@supabase/supabase-js';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

// AJOUT : On définit un type pour notre objet "profil"
export type Profile = {
  username: string | null;
  bio: string | null;
  // Ajoutez d'autres champs si nécessaire (ex: avatar_url)
};

// AJOUT : On met à jour le type du contexte pour inclure le profil
type AuthContextType = {
  session: Session | null;
  profile: Profile | null;       // Le profil de l'utilisateur
  loading: boolean;
  setProfile: (profile: Profile | null) => void; // Fonction pour mettre à jour le profil
};

const AuthContext = createContext<AuthContextType>({
  session: null,
  profile: null,                 // AJOUT
  loading: true,
  setProfile: () => {},          // AJOUT
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null); // AJOUT : State pour le profil
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSessionAndProfile = async () => {
      // 1. On récupère la session
      const { data: { session } } = await supabase.auth.getSession();
      setSession(session);

      // 2. AJOUT : Si on a une session, on va chercher le profil correspondant
      if (session) {
        const { data } = await supabase
          .from('profiles')
          .select(`username, bio`)
          .eq('id', session.user.id)
          .single();
        setProfile(data);
      }
      setLoading(false);
    };

    fetchSessionAndProfile();

    // L'écouteur de changement d'état est très important
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, session) => {
      setSession(session);
      
      // AJOUT : On met aussi à jour le profil quand l'état de connexion change
      if (session) {
         const { data } = await supabase
          .from('profiles')
          .select(`username, bio`)
          .eq('id', session.user.id)
          .single();
        setProfile(data);
      } else {
        // Si l'utilisateur se déconnecte, on vide le profil
        setProfile(null);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  // AJOUT : On fournit maintenant le profil et la fonction pour le modifier
  const value = {
    session,
    profile,
    loading,
    setProfile,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// Le hook ne change pas, mais il donnera accès à plus de données
export const useAuth = () => useContext(AuthContext);