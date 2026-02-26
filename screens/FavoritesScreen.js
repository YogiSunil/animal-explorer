import * as React from 'react';
import { View, Text, FlatList, Image, Modal, Pressable, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { removeFavorite } from '../features/animals/animalsSlice';
import { ThemeContext } from '../ThemeContext';

export default function FavoritesScreen() {
  const [selectedImage, setSelectedImage] = React.useState(null);
  const dispatch = useDispatch();
  const favorites = useSelector((state) => state.animals.favorites);
  const theme = React.useContext(ThemeContext);
  const styles = React.useMemo(() => createStyles(theme), [theme]);

  if (favorites.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.title}>No favorites yet</Text>
        <Text style={styles.subtitle}>Go to Explore and tap Favorite on an image.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={favorites}
        keyExtractor={(item, index) => `${item}-${index}`}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Pressable onPress={() => setSelectedImage(item)}>
              <Image source={{ uri: item }} style={styles.image} resizeMode="contain" />
            </Pressable>
            <View style={styles.actions}>
              <Pressable style={styles.button} onPress={() => dispatch(removeFavorite(item))}>
                <Text style={styles.buttonText}>Remove</Text>
              </Pressable>
            </View>
          </View>
        )}
      />
      <Modal
        visible={Boolean(selectedImage)}
        transparent
        animationType="fade"
        onRequestClose={() => setSelectedImage(null)}
      >
        <View style={styles.previewOverlay}>
          <Pressable style={styles.previewCloseButton} onPress={() => setSelectedImage(null)}>
            <Text style={styles.previewCloseText}>Close</Text>
          </Pressable>
          <Image
            source={{ uri: selectedImage || undefined }}
            style={styles.previewImage}
            resizeMode="contain"
          />
        </View>
      </Modal>
    </View>
  );
}

const createStyles = (theme) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: theme.colors.background },
    listContent: { padding: theme.spacing.md },
    card: {
      marginBottom: theme.spacing.md,
      borderWidth: theme.borderWidths.sm,
      borderColor: theme.colors.border,
      borderRadius: theme.radius.md,
      backgroundColor: theme.colors.surface,
      overflow: 'hidden',
    },
    image: { height: 220, width: '100%' },
    actions: { padding: theme.spacing.md, alignItems: 'flex-end' },
    button: {
      paddingVertical: theme.spacing.sm,
      paddingHorizontal: theme.spacing.md,
      borderRadius: theme.radius.sm,
      backgroundColor: theme.colors.primary,
    },
    buttonText: { color: theme.colors.onPrimary, fontWeight: '600' },
    center: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: theme.spacing.lg,
      backgroundColor: theme.colors.background,
    },
    title: {
      fontSize: theme.typography.title,
      fontWeight: '700',
      marginBottom: theme.spacing.xs,
      color: theme.colors.text,
    },
    subtitle: { fontSize: theme.typography.body, color: theme.colors.textSecondary, textAlign: 'center' },
    previewOverlay: {
      flex: 1,
      backgroundColor: theme.colors.overlay,
      justifyContent: 'center',
      alignItems: 'center',
      padding: theme.spacing.lg,
    },
    previewCloseButton: {
      position: 'absolute',
      top: 48,
      right: theme.spacing.lg,
      paddingVertical: theme.spacing.xs,
      paddingHorizontal: theme.spacing.md,
      borderRadius: theme.radius.sm,
      backgroundColor: theme.colors.primary,
      zIndex: 1,
    },
    previewCloseText: { color: theme.colors.onPrimary, fontWeight: '600' },
    previewImage: { width: '100%', height: '80%' },
  });