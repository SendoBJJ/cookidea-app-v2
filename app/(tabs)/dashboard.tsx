// Dans app/(tabs)/dashboard.tsx
import React from 'react';
import { StyleSheet, SafeAreaView, ScrollView, Text, View } from 'react-native';
import { useTheme } from '../../context/themecontext';
import { lightColors, darkColors, FONTS, SIZES } from '../../constants/theme';
import SummaryCard from '../../components/SummaryCard';
import MealCard from '../../components/MealCard';

export default function DashboardScreen() {
  const { theme } = useTheme();
  const colors = theme === 'light' ? lightColors : darkColors;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.list}>
        <Text style={[FONTS.h1, { color: colors.text, marginBottom: SIZES.padding * 2 }]}>
          Bonjour Youssef !
        </Text>

        <SummaryCard />
        
        <MealCard title="Petit-déjeuner" calories={350} icon="cafe-outline" />
        <MealCard title="Déjeuner" calories={490} icon="sunny-outline" />
        <MealCard title="Dîner" calories={0} icon="moon-outline" />
        <MealCard title="Encas" calories={0} icon="nutrition-outline" />
        
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  list: {
    padding: SIZES.padding,
  },
});