import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../context/themecontext';
import { lightColors, darkColors } from '../../constants/theme';

export default function TabsLayout() {
  // On récupère le thème pour l'appliquer à la barre d'onglets
  const { theme } = useTheme();
  const colors = theme === 'light' ? lightColors : darkColors;

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        // On applique les couleurs dynamiques ici
        tabBarStyle: {
          backgroundColor: colors.card,
          borderTopColor: colors.border,
        },
      }}>
      <Tabs.Screen
        name="dashboard"
        options={{
          title: 'Dashboard',
          tabBarIcon: ({ focused }) => <Ionicons name={focused ? 'home' : 'home-outline'} size={24} color={focused ? colors.primary : colors.textSecondary} />,
        }}
      />
      <Tabs.Screen
        name="community"
        options={{
          title: 'Community',
          tabBarIcon: ({ focused }) => <Ionicons name={focused ? 'people' : 'people-outline'} size={24} color={focused ? colors.primary : colors.textSecondary} />,
        }}
      />
      
      {/* --- Onglet Messages Ajouté --- */}
      <Tabs.Screen
        name="messages" // Doit correspondre au nom du fichier : app/(tabs)/messages.tsx
        options={{
          title: 'Messages',
          tabBarIcon: ({ focused }) => <Ionicons name={focused ? 'chatbubbles' : 'chatbubbles-outline'} size={24} color={focused ? colors.primary : colors.textSecondary} />,
        }}
      />
      
      <Tabs.Screen
        name="account"
        options={{
          title: 'Account',
          tabBarIcon: ({ focused }) => <Ionicons name={focused ? 'person' : 'person-outline'} size={24} color={focused ? colors.primary : colors.textSecondary} />,
        }}
      />
    </Tabs>
  );
}