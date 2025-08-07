// Dans components/MealCard.tsx
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/themecontext';
import { lightColors, darkColors, FONTS, SIZES } from '../constants/theme';

type MealCardProps = {
  title: string;
  calories: number;
  icon: keyof typeof Ionicons.glyphMap; // Permet d'utiliser n'importe quelle icône Ionicons
};

export default function MealCard({ title, calories, icon }: MealCardProps) {
  const { theme } = useTheme();
  const colors = theme === 'light' ? lightColors : darkColors;

  return (
    <View style={[styles.card, { backgroundColor: colors.card }]}>
      <View style={styles.leftContent}>
        <Ionicons name={icon} size={30} color={colors.primary} />
        <View style={{ marginLeft: SIZES.padding }}>
          <Text style={[FONTS.h2, { fontSize: 20, color: colors.text }]}>{title}</Text>
          <Text style={[FONTS.body, { color: colors.textSecondary }]}>{calories} kcal</Text>
        </View>
      </View>
      <TouchableOpacity>
        <Ionicons name="add-circle" size={32} color={colors.primary} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    padding: SIZES.padding,
    borderRadius: SIZES.borderRadius,
    marginBottom: SIZES.padding,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  leftContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});