import React, { useCallback, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../components/Button';
import MovieComponent from '../components/MovieComponent';
import { useAuth } from '../hooks/useAuth';
import { COLORS, SIZES } from '../theme/colors';
import { getMovies } from '../api/moviesApi';

export default function HomeScreen({ navigation }) {
  const { user, isAuthenticated } = useAuth();

  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useFocusEffect(
    useCallback(() => {
      let active = true;

      (async () => {
        try {
          const data = await getMovies();
          if (active) setMovies(data);
        } catch (err) {
          console.error('Failed to fetch movies:', err);
        } finally {
          if (active) setLoading(false);
        }
      })();

      return () => {
        active = false;
      };
    }, [])
  );

  const onRefresh = async () => {
    setRefreshing(true);
    try {
      const data = await getMovies();
      setMovies(data);
    } catch (err) {
      console.error('Failed to refresh movies:', err);
    } finally {
      setRefreshing(false);
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.center}>
          <ActivityIndicator size="large" color={COLORS.primary} />
        </View>
      </SafeAreaView>
    );
  }

  const topRated = [...movies].sort((a, b) => b.rating - a.rating).slice(0, 5);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        contentContainerStyle={styles.container}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={COLORS.primary} />
        }
      >
        <Text style={styles.logo}>🎬 Movie Catalog</Text>
        <Text style={styles.subtitle}>
          {isAuthenticated ? `Hello, ${user?.user_metadata?.name || 'User'}!` : 'Discover your favorite movies'}
        </Text>

        <Text style={styles.sectionTitle}>Recommended</Text>

        {movies.length > 0 ? (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.featuredRow}>
            {topRated.map((movie) => (
              <MovieComponent
                key={movie.id}
                movie={movie}
                variant="horizontal"
                onPress={() =>
                  navigation.navigate('CatalogTab', {
                    screen: 'Details',
                    params: { movieId: movie.id },
                  })
                }
              />
            ))}
          </ScrollView>
        ) : (
          <Text style={[styles.sectionTitle, { padding: 90, textAlign: 'center' }]}>No movies available.</Text>
        )}

        <Button title="View Catalog" onPress={() => navigation.navigate('CatalogTab')} />
        <View style={{ height: 12 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  container: { padding: SIZES.padding, paddingBottom: 40 },
  logo: { fontSize: 30, fontWeight: '800', color: COLORS.text, marginBottom: 4, marginTop: 12 },
  subtitle: { fontSize: 15, color: COLORS.textSecondary, marginBottom: 24 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: COLORS.text, marginBottom: 12 },
  featuredRow: { marginBottom: SIZES.padding + 8 },
});
