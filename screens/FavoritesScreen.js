import * as React from 'react';
import { View, Text, FlatList, Image, Modal, Pressable, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { removeFavorite } from '../features/animals/animalsSlice';

export default function FavoritesScreen() {
  const [selectedImage, setSelectedImage] = React.useState(null);
  const dispatch = useDispatch();
  const favorites = useSelector((state) => state.animals.favorites);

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

const styles = StyleSheet.create({
  container: { flex: 1 },
  listContent: { padding: 12 },
  card: { marginBottom: 12, borderWidth: 1, borderColor: '#ddd', borderRadius: 10, overflow: 'hidden' },
  image: { height: 220, width: '100%' },
  actions: { padding: 12, alignItems: 'flex-end' },
  button: { paddingVertical: 10, paddingHorizontal: 14, borderRadius: 8, backgroundColor: '#f4511e' },
  buttonText: { color: 'white', fontWeight: '600' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 16 },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 8 },
  subtitle: { fontSize: 16, color: '#555', textAlign: 'center' },
  previewOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.95)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  previewCloseButton: {
    position: 'absolute',
    top: 48,
    right: 16,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: '#f4511e',
    zIndex: 1,
  },
  previewCloseText: { color: 'white', fontWeight: '600' },
  previewImage: { width: '100%', height: '80%' },
});