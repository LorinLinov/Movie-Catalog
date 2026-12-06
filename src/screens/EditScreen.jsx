import React, { useState, useEffect } from 'react';
import { ScrollView, Text, StyleSheet } from 'react-native';
import {updateMovie, getMovieById} from '../api/moviesApi';
import { SafeAreaView } from 'react-native-safe-area-context';
import InputField from '../components/InputField';
import Button from '../components/Button';
import { useAuth } from '../hooks/useAuth';
import { COLORS, SIZES } from '../theme/colors';

export default function EditScreen({ route, navigation }) {
  const { movieId } = route.params;
  const { isAuthenticated } = useAuth();
  const [newMovie, setNewMovie] = useState();
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchMovie = async () => {
      const fetchedMovie = await getMovieById(movieId);
      fetchedMovie.release_year = fetchedMovie.release_year.toString();
      fetchedMovie.rating = fetchedMovie.rating.toString();
      setNewMovie(fetchedMovie);
    };
    fetchMovie();
  }, [movieId]);

  console.log('Fetched movie:', newMovie);

  useEffect(() => {
    if (!isAuthenticated) {
      navigation.goBack();
    }
  }, [isAuthenticated]);

  const changeHandler = (name, value) => {
    setNewMovie((prevMovie) => ({
      ...prevMovie,
      [name]: value
    }));
  }

  if (!newMovie) {
    return (
      <SafeAreaView style={styles.safe}>
        <Text style={styles.title}>Movie not found.</Text>
      </SafeAreaView>
    );
  }

  const handleSave = async () => {
    const trimmedTitle = newMovie?.title?.trim();
    if (!trimmedTitle || !newMovie?.genre?.trim() || !newMovie?.release_year?.trim()) {
      setError('Please fill in at least title, genre and year.');
      return;
    }
    await updateMovie(newMovie.id, {
      title: trimmedTitle,
      release_year: Number(newMovie.release_year) || newMovie.release_year,
      genre: newMovie.genre.trim(),
      director: newMovie.director.trim(),
      rating: Number(newMovie.rating) || 0,
      description: newMovie.description.trim(),
      image: newMovie.image.trim() || newMovie.image,
    });
    navigation.navigate('Details', { movieId: newMovie.id });
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Edit Movie</Text>

        <InputField label="Title *" value={newMovie?.title || ''} onChangeText={(value) => changeHandler('title', value)} />
        <InputField label="Year *" value={newMovie?.release_year || ''} onChangeText={(value) => changeHandler('release_year', value)} keyboardType="number-pad" />
        <InputField label="Genre *" value={newMovie?.genre || ''} onChangeText={(value) => changeHandler('genre', value)} />
        <InputField label="Director" value={newMovie?.director || ''} onChangeText={(value) => changeHandler('director', value)} />
        <InputField label="Rating (0-10)" value={newMovie?.rating || ''} onChangeText={(value) => changeHandler('rating', value)} keyboardType="decimal-pad" />
        <InputField
          label="Description"
          value={newMovie?.description || ''}
          onChangeText={(value) => changeHandler('description', value)}
          multiline
          numberOfLines={4}
          style={{ height: 100, textAlignVertical: 'top' }}
        />
        <InputField label="URL on poster" value={newMovie?.image || ''} onChangeText={(value) => changeHandler('image', value)} error={error} />

        <Button title="Save Changes" onPress={handleSave} style={{ marginTop: 12 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  container: { padding: SIZES.padding },
  title: { fontSize: 22, fontWeight: '800', color: COLORS.text, marginBottom: 20 },
});
