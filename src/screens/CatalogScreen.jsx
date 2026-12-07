import { useState, useEffect, useCallback } from 'react';
import { FlatList, Text, StyleSheet, TouchableOpacity, RefreshControl, ActivityIndicator, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import Ionicons from '@expo/vector-icons/Ionicons';
import InputField from '../components/InputField';
import MovieComponent from '../components/MovieComponent';
import { useAuth } from '../hooks/useAuth';
import { COLORS, SIZES } from '../theme/colors';
import { getMovies } from '../api/moviesApi';

export default function CatalogScreen({ navigation }) {
  const { isAuthenticated } = useAuth();
  const [movies, setMovies] = useState([]);

  const [refreshing, setRefreshing] = useState(false);

  const [loading, setLoading] = useState(true);

  const fetchMovies = useCallback(async ({ isManualRefresh = false } = {}) => {
    if (isManualRefresh) {
      setRefreshing(true);
    }

    try {
      const data = await getMovies();
      setMovies(data);
    } catch (err) {
      console.error('Failed to fetch movies:', err);
    } finally {
      if (isManualRefresh) {
        setRefreshing(false);
      }
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      let active = true;

      async function loadMovies() {
        try {
          const data = await getMovies();
          if (active) {
            setMovies(data);
          }
        } catch (err) {
          console.error('Failed to fetch movies:', err);
        } finally {
          if (active) {
            setLoading(false);
          }
        }
      }

      loadMovies();

      return () => {
        active = false;
      };
    }, [])
  );

  return (
    <SafeAreaView style={styles.safe}>
      {loading ?
        <View style={{ flex: 1, backgroundColor: COLORS.background, alignItems: 'center', justifyContent: 'center' }}>
          <ActivityIndicator size="large" color={COLORS.primary} />
        </View> :
        <FlatList
          data={movies.sort((a, b) => a.id - b.id)}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={{ justifyContent: 'space-between' }}
          contentContainerStyle={styles.list}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={() => fetchMovies({ isManualRefresh: true })} />
          }
          renderItem={({ item }) => (
            <MovieComponent
              movie={item}
              onPress={() => navigation.navigate('Details', { movieId: item.id })}
            />
          )}
          ListEmptyComponent={<Text style={styles.emptyText}>No movies found.</Text>}
        />
      }
      {isAuthenticated && (
        <TouchableOpacity style={styles.fab} activeOpacity={0.85} onPress={() => navigation.navigate('Add')}>
          <Ionicons name="add" size={28} color={COLORS.background} />
        </TouchableOpacity>
      )}

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  header: { paddingHorizontal: SIZES.padding, paddingTop: SIZES.padding },
  list: { paddingHorizontal: SIZES.padding, paddingBottom: 100, flexGrow: 1 },
  emptyText: { color: COLORS.textSecondary, textAlign: 'center', marginTop: 60 },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 5,
  },
});
