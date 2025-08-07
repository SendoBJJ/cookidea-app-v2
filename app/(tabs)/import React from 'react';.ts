import React from 'react';
import { StyleSheet, SafeAreaView, View, Text, Image, TouchableOpacity, FlatList } from 'react-native';
import { useTheme } from '../../context/themecontext';
import { lightColors, darkColors, FONTS, SIZES } from '../../constants/theme';
import Icon from 'react-native-vector-icons/Ionicons';

// Données factices pour la liste des conversations
const conversationsData = [
  { id: '1', name: 'Randol', avatarUrl: 'https://i.pravatar.cc/150?u=randol', lastMessage: 'Reduced didactic ut...', timestamp: 'now', unread: true },
  { id: '2', name: 'Aaron', avatarUrl: 'https://i.pravatar.cc/150?u=aaron', lastMessage: 'Focused 6th generati...', timestamp: 'now', unread: false },
  { id: '3', name: 'Shelia', avatarUrl: 'https://i.pravatar.cc/150?u=shelia', lastMessage: 'Mandatory systematic', timestamp: '3h', unread: true },
  { id: '4', name: 'Pedro', avatarUrl: 'https://i.pravatar.cc/150?u=pedro', lastMessage: 'Reactive foreground s...', timestamp: 'now', unread: false },
  // ... Ajoutez d'autres conversations si vous le souhaitez
];

// Composant pour afficher une seule ligne de conversation
const ConversationRow = ({ item, colors }) => (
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

export default function MessagesScreen() {
  const { theme } = useTheme();
  const colors = theme === 'light' ? lightColors : darkColors;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      {/* Header personnalisé */}
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <TouchableOpacity>
          <Icon name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[FONTS.h2, { color: colors.text }]}>Messages</Text>
        <TouchableOpacity>
          <Icon name="create-outline" size={24} color={colors.text} />
        </TouchableOpacity>
      </View>

      {/* Liste des conversations */}
      <FlatList
        data={conversationsData}
        keyExtractor={item => item.id}
        renderItem={({ item }) => <ConversationRow item={item} colors={colors} />}
        ItemSeparatorComponent={() => <View style={[styles.separator, { backgroundColor: colors.border }]} />}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SIZES.padding,
    borderBottomWidth: 1,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SIZES.padding,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: SIZES.padding,
  },
  unreadIndicator: {
    width: 10,
    height: 10,
    borderRadius: 5,
    position: 'absolute',
    left: 55,
    top: 15,
    borderWidth: 2,
    borderColor: '#fff', // Adaptez à la couleur de fond de votre app
  },
  textContainer: {
    flex: 1,
  },
  separator: {
    height: 1,
    marginLeft: SIZES.padding * 2 + 50, // Aligné après l'avatar
  },
});