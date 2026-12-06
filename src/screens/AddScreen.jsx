import React, { useState, useEffect } from 'react';
import { ScrollView, Text, StyleSheet } from 'react-native';
import { createMovie } from '../api/moviesApi';
import { SafeAreaView } from 'react-native-safe-area-context';
import InputField from '../components/InputField';
import Button from '../components/Button';
import { useAuth } from '../context/AuthContext';
import { COLORS, SIZES } from '../theme/colors';

export default function AddScreen({ navigation }) {
  const [movie, setMovie] = useState({
    title: '',
    year: '',
    genre: '',
    director: '',
    duration_minutes: 0,
    rating: 0,
    description: '',
    image: '',
  });
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (!isAuthenticated) {
      navigation.goBack();
    }
  }, [isAuthenticated]);

  const [title, setTitle] = useState('');
  const [year, setYear] = useState(0);
  const [genre, setGenre] = useState('');
  const [director, setDirector] = useState('');
  const [duration_minutes, setDurationMinutes] = useState(0);
  const [rating, setRating] = useState(0);
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const [error, setError] = useState('');

  const handleSave = async () => {
    const trimmedTitle = title.trim();
    if (!trimmedTitle || !genre.trim() || !year.trim()) {
      setError('Write at least title, genre and year.');
      return;
    }
    await createMovie({
      title: trimmedTitle,
      year: Number(year) || new Date().getFullYear(),
      genre: genre.trim(),
      director: director.trim() || 'Unknown',
      rating: Number(rating) || 0,
      description: description.trim() || 'No description available.',
      image:
        image.trim() || `https://placehold.co/300x450/1C1C2E/F2B134?text=${encodeURIComponent(trimmedTitle)}`,
    });
    navigation.navigate('Catalog');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Add New Movie</Text>

        <InputField label="Title *" value={title} onChangeText={setTitle} placeholder="E.g., Inception" />
        <InputField label="Year *" value={year} onChangeText={(text) => setYear(Number(text))} keyboardType="number-pad" placeholder="2024" />
        <InputField label="Genre *" value={genre} onChangeText={setGenre} placeholder="Sci-Fi, Drama..." />
        <InputField label="Director" value={director} onChangeText={setDirector} placeholder="Director's name" />
        <InputField
          label="Duration (minutes)"
          value={duration_minutes}
          onChangeText={(text) => setDurationMinutes(Number(text))}
          keyboardType="number-pad"
          placeholder="120"
        />
        <InputField
          label="Rating (0-10)"
          value={rating}
          onChangeText={(text) => setRating(Number(text))}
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
          value={image}
          onChangeText={setImage}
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
