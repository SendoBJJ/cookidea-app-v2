// Dans components/SummaryCard.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../context/themecontext';
import { lightColors, darkColors, FONTS, SIZES } from '../constants/theme';

export default function SummaryCard() {
  const { theme } = useTheme();
  const colors = theme === 'light' ? lightColors : darkColors;

  // Données factices pour l'exemple
  const caloriesConsumed = 840;
  const calorieGoal = 2200;

  return (
    <View style={[styles.card, { backgroundColor: colors.card }]}>
      <Text style={[FONTS.h2, { color: colors.text, marginBottom: SIZES.padding }]}>Résumé de la journée</Text>
      <View style={styles.statsContainer}>
        <View style={styles.stat}>
          <Text style={[FONTS.h1, { color: colors.primary }]}>{caloriesConsumed}</Text>
          <Text style={[FONTS.body, { color: colors.textSecondary }]}>Consommé</Text>
        </View>
        <View style={styles.stat}>
          <Text style={[FONTS.h1, { color: colors.text }]}>{calorieGoal}</Text>
          <Text style={[FONTS.body, { color: colors.textSecondary }]}>Objectif</Text>
        </View>
        <View style={styles.stat}>
          <Text style={[FONTS.h1, { color: 'lightgreen' }]}>{calorieGoal - caloriesConsumed}</Text>
          <Text style={[FONTS.body, { color: colors.textSecondary }]}>Restant</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    padding: SIZES.padding * 1.5,
    borderRadius: SIZES.borderRadius,
    marginBottom: SIZES.padding * 2,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  stat: {
    alignItems: 'center',
  },
});