import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../context/themecontext';
import { lightColors, darkColors, FONTS, SIZES } from '../constants/theme';

type SettingsSectionProps = {
  title: string;
  children: React.ReactNode;
};

export default function SettingsSection({ title, children }: SettingsSectionProps) {
  const { theme } = useTheme();
  const colors = theme === 'light' ? lightColors : darkColors;

  return (
    <View style={styles.section}>
      <Text style={[FONTS.h2, { color: colors.text, marginBottom: SIZES.padding }]}>{title}</Text>
      <View style={[styles.card, { backgroundColor: colors.card }]}>
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: SIZES.padding * 2,
  },
  card: {
    borderRadius: SIZES.borderRadius,
    paddingHorizontal: SIZES.padding,
  },
});