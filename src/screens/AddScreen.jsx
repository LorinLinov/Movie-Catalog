

import { useState, useEffect, useRef } from 'react';
import {
  ScrollView,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { createMovie } from '../api/moviesApi';
import InputField from '../components/InputField';
import Button from '../components/Button';
import { useAuth } from '../hooks/useAuth';
import { COLORS, SIZES } from '../theme/colors';

export default function AddScreen({ navigation }) {
  const scrollRef = useRef(null);
  const [movie, setMovie] = useState({
    title: '',
    year: '',
    genre: '',
    director: '',
    duration_minutes: '',
    rating: '',
    description: '',
    image: '',
  });
  const [error, setError] = useState('');
  const { isAuthenticated } = useAuth();
  const ownerId = useAuth().user?.id;

  useEffect(() => {
    if (!isAuthenticated) {
      navigation.goBack();
    }
  }, [isAuthenticated]);

  const changeHandler = (name, value) => {
    setMovie((prevMovie) => ({
      ...prevMovie,
      [name]: value,
    }));
  };

  const scrollToBottom = (yOffset) => {
    setTimeout(() => {
      scrollRef.current?.scrollTo({ y: yOffset, animated: true });
    }, 150);
  };

  const handleSave = async () => {
    const trimmedTitle = movie.title.trim();
    if (!trimmedTitle || !movie.genre.trim() || !movie.year.trim()) {
      setError('Write at least title, genre and year.');
      return;
    }
    try {
      await createMovie({
        title: trimmedTitle,
        description: movie.description.trim() || 'No description available.',
        release_year: Number(movie.year) || new Date().getFullYear(),
        duration_minutes: Number(movie.duration_minutes) || 0,
        rating: Number(movie.rating) || 0,
        genre: movie.genre.trim(),
        image:
          movie.image.trim() ||
          `https://placehold.co/300x450/1C1C2E/F2B134?text=${encodeURIComponent(trimmedTitle)}`,
        director: movie.director.trim() || 'Unknown',
        owner_Id: ownerId || null,
      });
      navigation.navigate('CatalogTab');
    } catch (err) {
      console.error('Error creating movie:', err);
      setError('Failed to create movie.');
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <KeyboardAvoidingView
        style={styles.keyboardAvoid}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          ref={scrollRef}
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.title}>Add New Movie</Text>

          <InputField
            label="Title *"
            value={movie.title}
            onChangeText={(text) => changeHandler('title', text)}
            placeholder="E.g., Inception"
          />
          <InputField
            label="Year *"
            value={movie.year}
            onChangeText={(text) => changeHandler('year', text)}
            keyboardType="number-pad"
            placeholder="2024"
          />
          <InputField
            label="Genre *"
            value={movie.genre}
            onChangeText={(text) => changeHandler('genre', text)}
            placeholder="Sci-Fi, Drama..."
          />
          <InputField
            label="Director"
            value={movie.director}
            onChangeText={(text) => changeHandler('director', text)}
            placeholder="Director's name"
          />
          <InputField
            label="Duration (minutes)"
            value={String(movie.duration_minutes)}
            onChangeText={(text) => changeHandler('duration_minutes', text)}
            keyboardType="number-pad"
            placeholder="120"
            onFocus={() => scrollToBottom(180)}
          />
          <InputField
            label="Rating (0-10)"
            value={String(movie.rating)}
            onChangeText={(text) => changeHandler('rating', text)}
            keyboardType="decimal-pad"
            placeholder="8.5"
            onFocus={() => scrollToBottom(260)}
          />
          <InputField
            label="Description"
            value={movie.description}
            onChangeText={(text) => changeHandler('description', text)}
            placeholder="Brief summary of the movie..."
            multiline
            numberOfLines={4}
            style={{ height: 100, textAlignVertical: 'top' }}
            onFocus={() => scrollToBottom(340)}
          />
          <InputField
            label="URL on poster (optional)"
            value={movie.image}
            onChangeText={(text) => changeHandler('image', text)}
            placeholder="https://..."
            error={error}
            onFocus={() => scrollToBottom(420)}
          />

          <Button title="Save Movie" onPress={handleSave} style={{ marginTop: 12 }} />
          <View style={{ height: 180 }} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  keyboardAvoid: { flex: 1 },
  container: { padding: SIZES.padding, paddingBottom: 48 },
  title: { fontSize: 22, fontWeight: '800', color: COLORS.text, marginBottom: 20 },
});