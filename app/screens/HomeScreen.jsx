import React, { useCallback, useEffect, useState } from 'react';
import { View, FlatList, ActivityIndicator, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../components/Header';
import PostCard from '../components/PostCard';
import { getCats } from '../services/catApi';
import { styles } from '../styles/globalStyles';

const users = ['catdaily', 'michi.world', 'gatitos.ar', 'catlover', 'miauclub'];
const locations = ['Buenos Aires, Argentina', 'Palermo, Argentina', 'Rosario, Argentina', 'Córdoba, Argentina', 'La Plata, Argentina'];
const captions = ['Un día tranquilo 😺', 'Modo siesta activado.', '¿Quién dijo comida? 🐾', 'Mi lugar favorito de la casa.', 'Hoy salimos a conquistar el mundo.'];
const FALLBACK_IDS = ['9m1p0', '2h6g7', '8v9k2', '7q4z1', '3c5t8', '4r2n6', '6b8x3', '1d7f9', '5k3w2', '0a8p4', '9j2l5', '3m7s1', '6q4v8', '2x9c0', '7n5h6'];

function normalizeCats(data) {
  const source = Array.isArray(data) ? data : [];
  return source.slice(0, 15).map((cat, index) => ({
    id: cat.id || `cat-${index}-${FALLBACK_IDS[index]}`,
    image: cat.url || (cat.id ? `https://cataas.com/cat/${cat.id}?type=square` : `https://cataas.com/cat/${FALLBACK_IDS[index]}?type=square`),
    avatar: cat.url || (cat.id ? `https://cataas.com/cat/${cat.id}?type=square` : `https://cataas.com/cat/${FALLBACK_IDS[(index + 4) % FALLBACK_IDS.length]}?type=square`),
    username: users[index % users.length],
    location: locations[index % locations.length],
    likes: 180 + (index * 47),
    caption: captions[index % captions.length],
  }));
}

export default function HomeScreen({ navigation }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const loadPosts = useCallback(async () => {
    try {
      setError(false);
      const data = await getCats(15);
      const normalized = normalizeCats(data);
      if (!normalized.length) throw new Error('No data');
      setPosts(normalized);
    } catch (e) {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadPosts(); }, [loadPosts]);

  if (loading) {
    return <SafeAreaView style={styles.centered}><ActivityIndicator size="large" /><Text style={styles.loadingText}>Cargando gatos...</Text></SafeAreaView>;
  }

  if (error) {
    return <SafeAreaView style={styles.centered}><Text style={styles.errorText}>No pudimos cargar el feed desde CATAAS.</Text><TouchableOpacity style={styles.retry} onPress={() => { setLoading(true); loadPosts(); }}><Text style={styles.retryText}>Reintentar</Text></TouchableOpacity></SafeAreaView>;
  }

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <Header onProfile={() => navigation.navigate('Profile', { posts })} />
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <PostCard
            post={item}
            onPress={() => navigation.navigate('PostDetail', { post: item })}
            onProfile={() => navigation.navigate('Profile', { posts })}
          />
        )}
        showsVerticalScrollIndicator={false}
        initialNumToRender={4}
        maxToRenderPerBatch={5}
        windowSize={7}
      />
    </SafeAreaView>
  );
}
