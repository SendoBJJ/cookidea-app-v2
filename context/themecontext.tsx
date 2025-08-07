// Dans context/ThemeContext.tsx
import React, { createContext, useState, useEffect, useContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

// On définit la forme de notre contexte
type ThemeContextType = {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
};

// On crée le contexte avec une valeur par défaut
export const ThemeContext = createContext<ThemeContextType>({
  theme: 'dark',
  toggleTheme: () => {},
});

// Le "Provider" est le composant qui va fournir le thème à toute l'app
export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');

  // Au démarrage de l'app, on charge le thème sauvegardé
  useEffect(() => {
    const loadTheme = async () => {
      const savedTheme = await AsyncStorage.getItem('theme');
      if (savedTheme) {
        setTheme(savedTheme as 'light' | 'dark');
      }
    };
    loadTheme();
  }, []);

  // La fonction pour changer de thème
  const toggleTheme = async () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    await AsyncStorage.setItem('theme', newTheme); // On sauvegarde le choix
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// Un petit "hook" personnalisé pour utiliser le contexte plus facilement
export const useTheme = () => useContext(ThemeContext);