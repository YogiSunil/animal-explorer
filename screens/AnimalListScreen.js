import * as React from 'react';
import { View, Text, FlatList, Image, Pressable, ActivityIndicator, Modal, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { fetchAnimals, addFavorite, removeFavorite } from '../features/animals/animalsSlice';
import { ThemeContext } from '../ThemeContext';

export default function AnimalListScreen() {
  const [selectedImage, setSelectedImage] = React.useState(null);
  const dispatch = useDispatch();
  const { animals, favorites, status, error } = useSelector((state) => state.animals);
  const theme = React.useContext(ThemeContext);
  const styles = React.useMemo(() => createStyles(theme), [theme]);

  React.useEffect(() => {
    // TODO (Signpost 3): dispatch(fetchAnimals())
    dispatch(fetchAnimals());
  }, [dispatch]);

  React.useEffect(() => {
    // TODO (Signpost 6): persist favorites to AsyncStorage whenever favorites changes
    // Hint:
    // AsyncStorage.setItem('favorites', JSON.stringify(favorites));
    const saveFavorites = async () => {
      try {
        await AsyncStorage.setItem('favorites', JSON.stringify(favorites));

      } catch (e) {
        console.warn('Faild to save favorites:', e);
      }

    }
    saveFavorites();
  }, [favorites]);

  const toggleFavorite = (url) => {
    const isFav = favorites.includes(url);
    dispatch(isFav ? removeFavorite(url) : addFavorite(url));
  };

  if (status === 'loading' && animals.length === 0) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text style={styles.help}>Loading animals…</Text>
      </View>
    );
  }

  if (status === 'failed' && animals.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>Error: {error}</Text>
        <Pressable style={styles.button} onPress={() => dispatch(fetchAnimals())}>
          <Text style={styles.buttonText}>Retry</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={animals}
        keyExtractor={(item, index) => `${item}-${index}`}
        contentContainerStyle={styles.listContent}
        // TODO (Signpost 4): add pull-to-refresh using refreshing + onRefresh
        refreshing={status == 'loading'}
        onRefresh={() => dispatch(fetchAnimals())}
        renderItem={({ item }) => {
          const isFav = favorites.includes(item);
          return (
            <View style={styles.card}>
              <Pressable onPress={() => setSelectedImage(item)}>
                <Image source={{ uri: item }} style={styles.image} resizeMode="contain" />
              </Pressable>
              <View style={styles.row}>
                <Text style={styles.label}>{isFav ? '★ Favorite' : '☆ Not favorite'}</Text>
                <Pressable style={styles.button} onPress={() => toggleFavorite(item)}>
                  <Text style={styles.buttonText}>{isFav ? 'Remove' : 'Favorite'}</Text>
                </Pressable>
              </View>
            </View>
          );
        }}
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
    row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: theme.spacing.md,
    },
    label: { fontSize: theme.typography.label, color: theme.colors.text },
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
    error: {
      color: theme.colors.danger,
      fontSize: theme.typography.body,
      marginBottom: theme.spacing.sm,
      textAlign: 'center',
    },
    help: { marginTop: theme.spacing.sm, color: theme.colors.textSecondary },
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