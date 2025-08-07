import React from 'react';
import { StyleSheet, SafeAreaView, View, Text, Image, TouchableOpacity, FlatList } from 'react-native';
import { useTheme } from '../../context/themecontext';
import { lightColors, darkColors, FONTS, SIZES } from '../../constants/theme';
import { Ionicons as Icon } from '@expo/vector-icons';

// On définit le "modèle" pour un seul item de conversation
type ConversationItem = {
  id: string;
  name: string;
  avatarUrl: string;
  lastMessage: string;
  timestamp: string;
  unread: boolean;
};

// Données factices. Pour tester l'affichage "aucun message", mettez simplement : const conversationsData: ConversationItem[] = [];
const conversationsData: ConversationItem[] = [];

// On définit les types pour les props du composant ConversationRow
interface ConversationRowProps {
  item: ConversationItem;
  colors: typeof lightColors | typeof darkColors;
}

// Composant pour afficher une seule ligne de conversation (maintenant avec les types corrects)
const ConversationRow = ({ item, colors }: ConversationRowProps) => (
  <TouchableOpacity style={styles.row}>
    <Image source={{ uri: item.avatarUrl }} style={styles.avatar} />
    {item.unread && <View style={[styles.unreadIndicator, { backgroundColor: colors.primary }]} />}
    <View style={styles.textContainer}>
      <Text style={[FONTS.h3, { color: colors.text }]}>{item.name}</Text>
      <Text style={[FONTS.body, { color: colors.textSecondary }]}>{item.lastMessage}</Text>
    </View>
    <Text style={[FONTS.caption, { color: colors.textSecondary }]}>{item.timestamp}</Text>
  </TouchableOpacity>
);


// --- DÉBUT DE LA CORRECTION ---

// On définit les types pour les props du composant EmptyListComponent
interface EmptyListComponentProps {
  colors: typeof lightColors | typeof darkColors;
}

// Composant à afficher si la liste est vide (maintenant avec les types corrects)
const EmptyListComponent = ({ colors }: EmptyListComponentProps) => (
  <View style={styles.emptyContainer}>
    <Text style={[FONTS.body, { color: colors.textSecondary }]}>Aucun message pour l'instant.</Text>
  </View>
);

// --- FIN DE LA CORRECTION ---


export default function MessagesScreen() {
  const { theme } = useTheme();
  const colors = theme === 'light' ? lightColors : darkColors;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <TouchableOpacity><Icon name="arrow-back" size={24} color={colors.text} /></TouchableOpacity>
        <Text style={[FONTS.h2, { color: colors.text }]}>Messages</Text>
        <TouchableOpacity><Icon name="create-outline" size={24} color={colors.text} /></TouchableOpacity>
      </View>

      <FlatList
        data={conversationsData}
        keyExtractor={item => item.id}
        renderItem={({ item }) => <ConversationRow item={item} colors={colors} />}
        ItemSeparatorComponent={() => <View style={[styles.separator, { backgroundColor: colors.border }]} />}
        ListEmptyComponent={<EmptyListComponent colors={colors} />}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: SIZES.padding, borderBottomWidth: 1 },
  row: { flexDirection: 'row', alignItems: 'center', padding: SIZES.padding },
  avatar: { width: 50, height: 50, borderRadius: 25, marginRight: SIZES.padding },
  unreadIndicator: { width: 10, height: 10, borderRadius: 5, position: 'absolute', left: 55, top: 15, borderWidth: 2, borderColor: '#fff' },
  textContainer: { flex: 1 },
  separator: { height: 1, marginLeft: SIZES.padding * 2 + 50 },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingTop: 100 },
});