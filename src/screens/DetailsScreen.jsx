import React from 'react';
import { View, Text, Image, ScrollView, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../components/Button';
import RatingStars from '../components/RatingStars';
import { getMovieById, deleteMovie } from '../api/moviesApi';
import { useAuth } from '../hooks/useAuth';
import { COLORS, SIZES } from '../theme/colors';
import { useEffect, useState } from 'react';

const formatDuration = (minutes) => {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h > 0 ? `${h}h ${m}min` : `${m}min`;
};

export default function DetailsScreen({ route, navigation }) {
  const { movieId } = route.params;
  const { user } = useAuth();

  const { isAuthenticated } = useAuth();

  const [movie, setMovie] = useState(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const fetchedMovie = await getMovieById(movieId);
        setMovie(fetchedMovie);
      } catch (err) {
        console.error('Failed to fetch movie:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchMovie();
  }, [movieId]);

  if (!movie) {
    return (
      <SafeAreaView style={styles.safe}>
        <Text style={styles.title}>The movie was not found.</Text>
      </SafeAreaView>
    );
  }

  const handleDelete = () => {
    Alert.alert('Delete', `Are you sure you want to delete "${movie.title}"?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          await deleteMovie(movie.id);
          navigation.navigate('Catalog', { refresh: true });
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.safe}>
      {loading ? (
        <View style={{ flex: 1, backgroundColor: COLORS.background, alignItems: 'center', justifyContent: 'center' }}>
          <ActivityIndicator size="large" color={COLORS.primary} />
        </View>
      ) :
        <ScrollView contentContainerStyle={styles.container}>
          <Image source={{ uri: movie.image }} style={styles.poster} />
          <Text style={styles.title}>{movie.title}</Text>

          <View style={styles.metaRow}>
            <View style={styles.genrePill}>
              <Text style={styles.genrePillText}>{movie.genre}</Text>
            </View>
            <Text style={styles.yearText}>{movie.release_year}</Text>
          </View>
          <Text style={styles.director}>Director: {movie.director}</Text>

          <Text style={styles.duration}>Duration: {formatDuration(movie.duration_minutes)}</Text>

          <RatingStars rating={movie.rating} size={20} />
          <Text style={styles.description}>{movie.description}</Text>

          {isAuthenticated && movie.owner_Id === user.id && (
            <View style={styles.actions}>
              <Button
                title="Edit"
                variant="outline"
                style={{ flex: 1, marginRight: 8 }}
                onPress={() => navigation.navigate('Edit', { movieId: movie.id })}
              />
              <Button title="Delete" variant="danger" style={{ flex: 1 }} onPress={handleDelete} />
            </View>
          )}
        </ScrollView>}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  container: { padding: SIZES.padding },
  poster: {
    width: '100%',
    height: 420,
    borderRadius: SIZES.radius,
    backgroundColor: COLORS.surface,
    marginBottom: 16,
  },
  duration: {
    color: COLORS.textSecondary,
    fontSize: 14,
    marginBottom: 14,
  },
  title: { fontSize: 24, fontWeight: '800', color: COLORS.text, marginBottom: 10 },
  metaRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  genrePill: {
    backgroundColor: COLORS.pillBackground,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    marginRight: 10,
  },
  genrePillText: { color: COLORS.primary, fontSize: 12, fontWeight: '600' },
  yearText: { color: COLORS.textSecondary, fontSize: 14 },
  director: { color: COLORS.textSecondary, fontSize: 14, marginBottom: 14 },
  description: { fontSize: 15, color: COLORS.text, lineHeight: 22, marginTop: 16 },
  actions: { flexDirection: 'row', marginTop: 28 },
  notFound: { color: COLORS.text, textAlign: 'center', marginTop: 40, fontSize: 16 },
});
