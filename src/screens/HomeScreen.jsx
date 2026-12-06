import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../components/Button';
import MovieComponent from '../components/MovieComponent';
import { useAuth } from '../hooks/useAuth';
import { COLORS, SIZES } from '../theme/colors';
import { getMovies } from '../api/moviesApi';

export default function HomeScreen({ navigation }) {
  const { user, isAuthenticated, logout } = useAuth();

  const [movies, setMovies] = useState([]);

  useEffect(() => {
    let active = true;

    async function loadMovies() {
      try {
        const data = await getMovies();
        if (active) {
          setMovies(data);
        }
      } catch (err) {
        console.error('Failed to fetch movies:', err);
      }
    }

    loadMovies();

    return () => {
      active = false;
    };
  }, []);

  return (
    <SafeAreaView style={styles.safe}>
      <View contentContainerStyle={styles.container}>
        <Text style={styles.logo}>🎬 Movie Catalog</Text>
        <Text style={styles.subtitle}>
          {isAuthenticated ? `Hello, ${user.name}!` : 'Discover your favorite movies'}
        </Text>

        <Text style={styles.sectionTitle}>Recommended</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.featuredRow}>
          {movies.sort((a, b) => b.rating - a.rating).slice(0, 5).map((movie) => (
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

        <Button title="View Catalog" onPress={() => navigation.navigate('CatalogTab')} />
        <View style={{ height: 12 }} />

        {isAuthenticated ? (
          <Button title="Logout" variant="outline" onPress={logout} />
        ) : (
          <>
            <Button title="Login" variant="outline" onPress={() => navigation.navigate('Login')} />
            <View style={{ height: 12 }} />
            <Button title="Register" variant="outline" onPress={() => navigation.navigate('Register')} />
          </>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  container: { padding: SIZES.padding, paddingBottom: 40 },
  logo: { fontSize: 30, fontWeight: '800', color: COLORS.text, marginBottom: 4, marginTop: 12 },
  subtitle: { fontSize: 15, color: COLORS.textSecondary, marginBottom: 24 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: COLORS.text, marginBottom: 12 },
  featuredRow: { marginBottom: SIZES.padding + 8 },
});
