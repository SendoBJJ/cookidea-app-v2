import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/themecontext';
import { lightColors, darkColors, FONTS, SIZES } from '../constants/theme';

type SettingsRowProps = {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  rightContent?: React.ReactNode; // Pour afficher un interrupteur ou autre chose
  onPress?: () => void;
  isDestructive?: boolean; // Pour les options comme "Se déconnecter"
};

export default function SettingsRow({ icon, title, rightContent, onPress, isDestructive = false }: SettingsRowProps) {
  const { theme } = useTheme();
  const colors = theme === 'light' ? lightColors : darkColors;
  const textColor = isDestructive ? 'red' : colors.text;

  return (
    <TouchableOpacity onPress={onPress} style={styles.row} disabled={!onPress}>
      <View style={styles.leftContent}>
        <Ionicons name={icon} size={24} color={textColor} />
        <Text style={[FONTS.body, { color: textColor, marginLeft: SIZES.padding }]}>
          {title}
        </Text>
      </View>
      {rightContent && <View>{rightContent}</View>}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SIZES.padding * 1.5,
  },
  leftContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});