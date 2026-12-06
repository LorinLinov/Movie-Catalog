import React, { useState, useEffect } from 'react';
import { ScrollView, Text, StyleSheet } from 'react-native';
import {updateMovie, getMovieById} from '../api/moviesApi';
import { SafeAreaView } from 'react-native-safe-area-context';
import InputField from '../components/InputField';
import Button from '../components/Button';
import { useAuth } from '../context/AuthContext';
import { COLORS, SIZES } from '../theme/colors';

export default function EditScreen({ route, navigation }) {
  const { movieId } = route.params;
  // const { getMovieById, updateMovie } = useMovies();
  const { isAuthenticated } = useAuth();
  // const movie = getMovieById(movieId);

  // useEffect(() => {
  //   if (!isAuthenticated) {
  //     navigation.goBack();
  //   }
  // }, [isAuthenticated]);

  // const [title, setTitle] = useState(movie?.title || '');
  // const [year, setYear] = useState(String(movie?.year || ''));
  // const [genre, setGenre] = useState(movie?.genre || '');
  // const [director, setDirector] = useState(movie?.director || '');
  // const [rating, setRating] = useState(String(movie?.rating || ''));
  // const [description, setDescription] = useState(movie?.description || '');
  // const [posterUrl, setPosterUrl] = useState(movie?.posterUrl || '');
  // const [error, setError] = useState('');

  // if (!movie) {
  //   return (
  //     <SafeAreaView style={styles.safe}>
  //       <Text style={styles.title}>Movie not found.</Text>
  //     </SafeAreaView>
  //   );
  // }

  // const handleSave = () => {
  //   const trimmedTitle = title.trim();
  //   if (!trimmedTitle || !genre.trim() || !year.trim()) {
  //     setError('Please fill in at least title, genre and year.');
  //     return;
  //   }
  //   updateMovie(movie.id, {
  //     title: trimmedTitle,
  //     year: Number(year) || movie.year,
  //     genre: genre.trim(),
  //     director: director.trim(),
  //     rating: Number(rating) || 0,
  //     description: description.trim(),
  //     posterUrl: posterUrl.trim() || movie.posterUrl,
  //   });
  //   navigation.navigate('Details', { movieId: movie.id });
  // };

  // return (
  //   <SafeAreaView style={styles.safe}>
  //     <ScrollView contentContainerStyle={styles.container}>
  //       <Text style={styles.title}>Edit Movie</Text>

  //       <InputField label="Title *" value={title} onChangeText={setTitle} />
  //       <InputField label="Year *" value={year} onChangeText={setYear} keyboardType="number-pad" />
  //       <InputField label="Genre *" value={genre} onChangeText={setGenre} />
  //       <InputField label="Director" value={director} onChangeText={setDirector} />
  //       <InputField label="Rating (0-10)" value={rating} onChangeText={setRating} keyboardType="decimal-pad" />
  //       <InputField
  //         label="Description"
  //         value={description}
  //         onChangeText={setDescription}
  //         multiline
  //         numberOfLines={4}
  //         style={{ height: 100, textAlignVertical: 'top' }}
  //       />
  //       <InputField label="URL on poster" value={posterUrl} onChangeText={setPosterUrl} error={error} />

  //       <Button title="Save Changes" onPress={handleSave} style={{ marginTop: 12 }} />
  //     </ScrollView>
  //   </SafeAreaView>
  // );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  container: { padding: SIZES.padding },
  title: { fontSize: 22, fontWeight: '800', color: COLORS.text, marginBottom: 20 },
});
