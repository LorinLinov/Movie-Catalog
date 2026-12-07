import React, { useState, useEffect, useRef } from 'react';
import {
  ScrollView,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  View,
} from 'react-native';
import { updateMovie, getMovieById } from '../api/moviesApi';
import { SafeAreaView } from 'react-native-safe-area-context';
import InputField from '../components/InputField';
import Button from '../components/Button';
import { useAuth } from '../hooks/useAuth';
import { COLORS, SIZES } from '../theme/colors';

export default function EditScreen({ route, navigation }) {
  const { movieId } = route.params;
  const { isAuthenticated } = useAuth();
  const [newMovie, setNewMovie] = useState(null);
  const scrollRef = useRef(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchMovie = async () => {
      const fetchedMovie = await getMovieById(movieId);
      setNewMovie({
        ...fetchedMovie,
        release_year: fetchedMovie.release_year?.toString() ?? '',
        duration_minutes: fetchedMovie.duration_minutes?.toString() ?? '',
        rating: fetchedMovie.rating?.toString() ?? '',
      });
    };
    fetchMovie();
  }, [movieId]);

  useEffect(() => {
    if (!isAuthenticated) {
      navigation.goBack();
    }
  }, [isAuthenticated]);

  const scrollToBottom = (yOffset) => {
    setTimeout(() => {
      scrollRef.current?.scrollTo({ y: yOffset, animated: true });
    }, 150);
  };

  const changeHandler = (name, value) => {
    setNewMovie((prevMovie) => ({
      ...prevMovie,
      [name]: value,
    }));
  };

  if (!newMovie) {
    return (
      <SafeAreaView style={styles.safe}>
        <Text style={styles.title}>Loading...</Text>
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
      director: newMovie.director?.trim() || '',
      rating: Number(newMovie.rating) || 0,
      description: newMovie.description?.trim() || '',
      image: newMovie.image?.trim() || newMovie.image,
    });
    navigation.navigate('Details', { movieId: newMovie.id });
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 0}
      >
        <ScrollView
          ref={scrollRef}
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.title}>Edit Movie</Text>

          <InputField
            label="Title *"
            value={newMovie?.title || ''}
            onChangeText={(value) => changeHandler('title', value)}
          />
          <InputField
            label="Year *"
            value={newMovie?.release_year || ''}
            onChangeText={(value) => changeHandler('release_year', value)}
            keyboardType="number-pad"
          />
          <InputField
            label="Genre *"
            value={newMovie?.genre || ''}
            onChangeText={(value) => changeHandler('genre', value)}
          />
          <InputField
            label="Director"
            value={newMovie?.director || ''}
            onChangeText={(value) => changeHandler('director', value)}
          />
          <InputField
            label="Duration (minutes)"
            value={newMovie?.duration_minutes || ''}
            onChangeText={(value) => changeHandler('duration_minutes', value)}
            keyboardType="number-pad"
            onFocus={() => scrollToBottom(180)}
          />
          <InputField
            label="Rating (0-10)"
            value={newMovie?.rating || ''}
            onChangeText={(value) => changeHandler('rating', value)}
            keyboardType="decimal-pad"
            onFocus={() => scrollToBottom(260)}
          />
          <InputField
            label="Description"
            value={newMovie?.description || ''}
            onChangeText={(value) => changeHandler('description', value)}
            multiline
            numberOfLines={4}
            style={{ height: 100, textAlignVertical: 'top' }}
            onFocus={() => scrollToBottom(340)}
          />
          <InputField
            label="URL on poster"
            value={newMovie?.image || ''}
            onChangeText={(value) => changeHandler('image', value)}
            error={error}
            onFocus={() => scrollToBottom(420)}
          />

          <Button title="Save Changes" onPress={handleSave} style={{ marginTop: 12 }} />
          <View style={{ height: 180 }} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  container: { padding: SIZES.padding, paddingBottom: 48 },
  title: { fontSize: 22, fontWeight: '800', color: COLORS.text, marginBottom: 20 },
});