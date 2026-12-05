import React, { useState, useEffect } from 'react';
import { ScrollView, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import InputField from '../components/InputField';
import Button from '../components/Button';
import { useMovies } from '../context/MoviesContext';
import { useAuth } from '../context/AuthContext';
import { COLORS, SIZES } from '../theme/colors';

export default function AddScreen({ navigation }) {
  const { addMovie } = useMovies();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (!isAuthenticated) {
      navigation.goBack();
    }
  }, [isAuthenticated]);

  const [title, setTitle] = useState('');
  const [year, setYear] = useState('');
  const [genre, setGenre] = useState('');
  const [director, setDirector] = useState('');
  const [rating, setRating] = useState('');
  const [description, setDescription] = useState('');
  const [posterUrl, setPosterUrl] = useState('');
  const [error, setError] = useState('');

  const handleSave = () => {
    const trimmedTitle = title.trim();
    if (!trimmedTitle || !genre.trim() || !year.trim()) {
      setError('Write at least title, genre and year.');
      return;
    }
    addMovie({
      title: trimmedTitle,
      year: Number(year) || new Date().getFullYear(),
      genre: genre.trim(),
      director: director.trim() || 'Unknown',
      rating: Number(rating) || 0,
      description: description.trim() || 'No description available.',
      posterUrl:
        posterUrl.trim() || `https://placehold.co/300x450/1C1C2E/F2B134?text=${encodeURIComponent(trimmedTitle)}`,
    });
    navigation.navigate('Catalog');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Добави нов филм</Text>

        <InputField label="Title *" value={title} onChangeText={setTitle} placeholder="E.g., Inception" />
        <InputField label="Year *" value={year} onChangeText={setYear} keyboardType="number-pad" placeholder="2024" />
        <InputField label="Genre *" value={genre} onChangeText={setGenre} placeholder="Sci-Fi, Drama..." />
        <InputField label="Director" value={director} onChangeText={setDirector} placeholder="Director's name" />
        <InputField
          label="Rating (0-10)"
          value={rating}
          onChangeText={setRating}
          keyboardType="decimal-pad"
          placeholder="8.5"
        />
        <InputField
          label="Description"
          value={description}
          onChangeText={setDescription}
          placeholder="Brief summary of the movie..."
          multiline
          numberOfLines={4}
          style={{ height: 100, textAlignVertical: 'top' }}
        />
        <InputField
          label="URL on poster (optional)"
          value={posterUrl}
          onChangeText={setPosterUrl}
          placeholder="https://..."
          error={error}
        />

        <Button title="Save Movie" onPress={handleSave} style={{ marginTop: 12 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  container: { padding: SIZES.padding },
  title: { fontSize: 22, fontWeight: '800', color: COLORS.text, marginBottom: 20 },
});
