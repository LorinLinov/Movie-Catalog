// import React, { useState, useEffect, useRef } from 'react';
// import {
//   ScrollView,
//   Text,
//   StyleSheet,
//   KeyboardAvoidingView,
//   Platform,
//   View,
//   Image,
//   Alert
// } from 'react-native';
// import { updateMovie, getMovieById } from '../api/moviesApi';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import * as ImagePicker from 'expo-image-picker';
// import Slider from '@react-native-community/slider';
// import InputField from '../components/InputField';
// import SelectField from '../components/SelectField';
// import { Ionicons } from '@expo/vector-icons';
// import Button from '../components/Button';
// import { useAuth } from '../hooks/useAuth';
// import { COLORS, SIZES } from '../theme/colors';

// const GENRES = [
//   'Action',
//   'Adventure',
//   'Animation',
//   'Comedy',
//   'Crime',
//   'Documentary',
//   'Drama',
//   'Fantasy',
//   'Horror',
//   'Mystery',
//   'Romance',
//   'Sci-Fi',
//   'Thriller',
// ];

// export default function EditScreen({ route, navigation }) {
//   const { movieId } = route.params;
//   const { isAuthenticated } = useAuth();
//   const [newMovie, setNewMovie] = useState(null);
//   const scrollRef = useRef(null);
//   const [image, setImage] = useState(null);
//   const [error, setError] = useState('');

//   useEffect(() => {
//     if (!isAuthenticated) {
//       navigation.goBack();
//     }
//   }, [isAuthenticated]);

//   useEffect(() => {
//     let isActive = true;

//     const fetchMovie = async () => {
//       try {
//         const fetchedMovie = await getMovieById(movieId);
//         if (!isActive || !fetchedMovie) return;

//         setNewMovie({
//           ...fetchedMovie,
//           release_year: fetchedMovie.release_year?.toString() ?? '',
//           duration_minutes: fetchedMovie.duration_minutes?.toString() ?? '',
//           rating: Number(fetchedMovie.rating) || 0,
//         });
//         setImage(fetchedMovie.image ?? null);
//       } catch (err) {
//         console.error(err.message);
//       }
//     };

//     fetchMovie();

//     return () => {
//       isActive = false;
//     };
//   }, [movieId]);

//   const scrollToBottom = (yOffset) => {
//     setTimeout(() => {
//       scrollRef.current?.scrollTo({ y: yOffset, animated: true });
//     }, 150);
//   };

//   const changeHandler = (name, value) => {
//     setNewMovie((prevMovie) => ({
//       ...prevMovie,
//       [name]: value,
//     }));
//   };

//   if (!newMovie) {
//     return (
//       <SafeAreaView style={styles.safe}>
//         <Text style={styles.title}>Loading...</Text>
//       </SafeAreaView>
//     );
//   }

//   const pickImage = async () => {
//     const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
//     if (!permissionResult.granted) {
//       Alert.alert('Permission required', 'Permission to access the media library is required.');
//       return;
//     }

//     let result = await ImagePicker.launchImageLibraryAsync({
//       mediaTypes: ['images', 'videos'],
//       allowsEditing: false,
//       quality: 1,
//     });


//     if (!result.canceled) {
//       setImage(result.assets[0].uri);
//     }

//   }

//   const handleSave = async () => {
//     const trimmedTitle = newMovie?.title?.trim();
//     if (!trimmedTitle || !newMovie?.genre?.trim() || !newMovie?.release_year?.trim()) {
//       setError('Please fill in at least title, genre and year.');
//       return;
//     }
//     await updateMovie(newMovie.id, {
//       title: trimmedTitle,
//       release_year: Number(newMovie.release_year) || newMovie.release_year,
//       genre: newMovie.genre.trim(),
//       director: newMovie.director?.trim() || '',
//       rating: Number(newMovie.rating) || 0,
//       description: newMovie.description?.trim() || '',
//       image: image,
//     });
//     navigation.navigate('Details', { movieId: newMovie.id });
//   };

//   return (
//     <SafeAreaView style={styles.safe}>
//       <KeyboardAvoidingView
//         style={{ flex: 1 }}
//         behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
//         keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 0}
//       >
//         <ScrollView
//           ref={scrollRef}
//           contentContainerStyle={styles.container}
//           keyboardShouldPersistTaps="handled"
//           keyboardDismissMode="on-drag"
//           showsVerticalScrollIndicator={false}
//         >
//           <Text style={styles.title}>Edit Movie</Text>

//           <InputField
//             label="Title *"
//             value={newMovie?.title || ''}
//             onChangeText={(value) => changeHandler('title', value)}
//           />
//           <InputField
//             label="Year *"
//             value={newMovie?.release_year || ''}
//             onChangeText={(value) => changeHandler('release_year', value)}
//             keyboardType="number-pad"
//           />

//           <SelectField
//             label="Genre *"
//             value={newMovie?.genre || ''}
//             options={GENRES}
//             onSelect={(value) => changeHandler('genre', value)}
//             placeholder="Select a genre..."
//           />

//           <InputField
//             label="Director"
//             value={newMovie?.director || ''}
//             onChangeText={(value) => changeHandler('director', value)}
//           />
//           <InputField
//             label="Duration (minutes)"
//             value={newMovie?.duration_minutes || ''}
//             onChangeText={(value) => changeHandler('duration_minutes', value)}
//             keyboardType="number-pad"
//             onFocus={() => scrollToBottom(180)}
//           />

//           <Text style={styles.label}>
//             Rating: {Number(newMovie?.rating || 0).toFixed(1)} / 10
//           </Text>
//           <Slider
//             style={styles.slider}
//             minimumValue={0}
//             maximumValue={10}
//             step={0.1}
//             value={Number(newMovie?.rating) || 0}
//             onValueChange={(value) => changeHandler('rating', value)}
//             minimumTrackTintColor={COLORS.primary}
//             maximumTrackTintColor={COLORS.border}
//             thumbTintColor={COLORS.primary}
//           />

//           <InputField
//             label="Description"
//             value={newMovie?.description || ''}
//             onChangeText={(value) => changeHandler('description', value)}
//             multiline
//             numberOfLines={4}
//             style={{ height: 100, textAlignVertical: 'top' }}
//             onFocus={() => scrollToBottom(340)}
//           />


//           <Text style={styles.label}>Poster Image</Text>
//           <View style={styles.imageSection}>
//             {image ? (
//               <Image source={{ uri: image }} style={styles.imagePreview} />
//             ) : (
//               <View style={styles.imagePlaceholder}>
//                 <Ionicons name="image-outline" size={40} color={COLORS.placeholder} />
//                 <Text style={styles.imagePlaceholderText}>No image selected</Text>
//               </View>
//             )}
//             <Button
//               title={image ? 'Change Image' : 'Pick an Image'}
//               variant="outline"
//               onPress={pickImage}
//               style={{ marginTop: 12, alignSelf: 'stretch' }}
//             />
//           </View>

//           <Button title="Save Changes" onPress={handleSave} style={{ marginTop: 12 }} />
//           <View style={{ height: 180 }} />
//         </ScrollView>
//       </KeyboardAvoidingView>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   safe: { flex: 1, backgroundColor: COLORS.background },
//   container: { padding: SIZES.padding, paddingBottom: 48 },
//   title: { fontSize: 22, fontWeight: '800', color: COLORS.text, marginBottom: 20 },
//   label: {
//     color: COLORS.textSecondary,
//     marginBottom: 6,
//     fontSize: 13,
//     fontWeight: '600',
//   },
//   slider: {
//     width: '100%',
//     height: 40,
//     marginBottom: 16,
//   },
//   imageSection: {
//     marginBottom: 16,
//     alignItems: 'center',
//   },
//   imagePreview: {
//     width: 160,
//     height: 240,
//     borderRadius: SIZES.radius,
//     backgroundColor: COLORS.surfaceLight,
//   },
//   imagePlaceholder: {
//     width: 160,
//     height: 240,
//     borderRadius: SIZES.radius,
//     backgroundColor: COLORS.surface,
//     borderWidth: 1,
//     borderColor: COLORS.border,
//     borderStyle: 'dashed',
//     alignItems: 'center',
//     justifyContent: 'center',
//     gap: 8,
//   },
//   imagePlaceholderText: {
//     color: COLORS.textSecondary,
//     fontSize: 13,
//   },
// });

import React, { useState, useEffect, useRef } from 'react';
import {
  ScrollView,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  View,
  Image,
  Alert,
} from 'react-native';
import { updateMovie, getMovieById } from '../api/moviesApi';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import Slider from '@react-native-community/slider';
import InputField from '../components/InputField';
import SelectField from '../components/SelectField';
import { Ionicons } from '@expo/vector-icons';
import Button from '../components/Button';
import { useAuth } from '../hooks/useAuth';
import { COLORS, SIZES } from '../theme/colors';

const GENRES = [
  'Action',
  'Adventure',
  'Animation',
  'Comedy',
  'Crime',
  'Documentary',
  'Drama',
  'Fantasy',
  'Horror',
  'Mystery',
  'Romance',
  'Sci-Fi',
  'Thriller',
];

const CURRENT_YEAR = new Date().getFullYear() + 5;

export default function EditScreen({ route, navigation }) {
  const { movieId } = route.params;
  const { isAuthenticated } = useAuth();
  const [newMovie, setNewMovie] = useState(null);
  const [loadError, setLoadError] = useState('');
  const scrollRef = useRef(null);
  const [image, setImage] = useState(null);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      navigation.goBack();
    }
  }, [isAuthenticated, navigation]);

  useEffect(() => {
    let isActive = true;

    const fetchMovie = async () => {
      try {
        setLoadError('');
        const fetchedMovie = await getMovieById(movieId);
        if (!isActive || !fetchedMovie) return;

        setNewMovie({
          ...fetchedMovie,
          release_year: fetchedMovie.release_year?.toString() ?? '',
          duration_minutes: fetchedMovie.duration_minutes?.toString() ?? '',
          rating: Number(fetchedMovie.rating) || 0,
        });
        setImage(fetchedMovie.image ?? null);
      } catch (err) {
        console.error(err.message);
        if (isActive) {
          setLoadError('Failed to load movie details.');
        }
      }
    };

    fetchMovie();

    return () => {
      isActive = false;
    };
  }, [movieId]);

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
    if (fieldErrors[name] || error) {
      setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
      setError('');
    }
  };

  if (loadError) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.container}>
          <Text style={styles.title}>Edit Movie</Text>
          <Text style={styles.errorText} accessibilityLiveRegion="polite">
            {loadError}
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  if (!newMovie) {
    return (
      <SafeAreaView style={styles.safe}>
        <Text style={styles.title}>Loading...</Text>
      </SafeAreaView>
    );
  }

  const pickImage = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permissionResult.granted) {
      Alert.alert('Permission required', 'Permission to access the media library is required.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images', 'videos'],
      allowsEditing: false,
      quality: 1,
    });

    if (!result.canceled && result.assets?.[0]?.uri) {
      setImage(result.assets[0].uri);
    }
  };

  const validate = () => {
    const nextErrors = {};
    const trimmedTitle = newMovie?.title?.trim() || '';
    const trimmedYear = newMovie?.release_year?.trim() || '';
    const trimmedGenre = newMovie?.genre?.trim() || '';
    const trimmedDuration = newMovie?.duration_minutes?.trim() || '';

    if (!trimmedTitle) {
      nextErrors.title = 'Title is required';
    }

    if (!trimmedYear) {
      nextErrors.release_year = 'Year is required';
    } else {
      const numericYear = Number(trimmedYear);
      if (!Number.isInteger(numericYear) || numericYear < 1888 || numericYear > CURRENT_YEAR) {
        nextErrors.release_year = `Enter a valid year (1888–${CURRENT_YEAR})`;
      }
    }

    if (!trimmedGenre) {
      nextErrors.genre = 'Genre is required';
    }

    if (trimmedDuration) {
      const numericDuration = Number(trimmedDuration);
      if (!Number.isFinite(numericDuration) || numericDuration <= 0) {
        nextErrors.duration_minutes = 'Duration must be a positive number';
      }
    }

    setFieldErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSave = async () => {
    setError('');
    if (!validate()) {
      setError('Please fix the highlighted fields before saving.');
      return;
    }

    try {
      setSaving(true);
      await updateMovie(newMovie.id, {
        title: newMovie.title.trim(),
        release_year: Number(newMovie.release_year.trim()),
        genre: newMovie.genre.trim(),
        director: newMovie.director?.trim() || '',
        duration_minutes: newMovie.duration_minutes?.trim()
          ? Number(newMovie.duration_minutes.trim())
          : null,
        rating: Number(newMovie.rating) || 0,
        description: newMovie.description?.trim() || '',
        image,
      });
      navigation.navigate('Details', { movieId: newMovie.id });
    } catch (err) {
      setError(err?.message || 'Failed to save changes.');
    } finally {
      setSaving(false);
    }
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

          {error ? (
            <Text style={styles.errorText} accessibilityLiveRegion="polite">
              {error}
            </Text>
          ) : null}

          <InputField
            label="Title *"
            value={newMovie?.title || ''}
            onChangeText={(value) => changeHandler('title', value)}
            error={fieldErrors.title}
          />
          <InputField
            label="Year *"
            value={newMovie?.release_year || ''}
            onChangeText={(value) => changeHandler('release_year', value)}
            keyboardType="number-pad"
            error={fieldErrors.release_year}
          />

          <SelectField
            label="Genre *"
            value={newMovie?.genre || ''}
            options={GENRES}
            onSelect={(value) => changeHandler('genre', value)}
            placeholder="Select a genre..."
            error={fieldErrors.genre}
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
            error={fieldErrors.duration_minutes}
          />

          <Text style={styles.label}>
            Rating: {Number(newMovie?.rating || 0).toFixed(1)} / 10
          </Text>
          <Slider
            style={styles.slider}
            minimumValue={0}
            maximumValue={10}
            step={0.1}
            value={Number(newMovie?.rating) || 0}
            onValueChange={(value) => changeHandler('rating', value)}
            minimumTrackTintColor={COLORS.primary}
            maximumTrackTintColor={COLORS.border}
            thumbTintColor={COLORS.primary}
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

          <Text style={styles.label}>Poster Image</Text>
          <View style={styles.imageSection}>
            {image ? (
              <Image source={{ uri: image }} style={styles.imagePreview} />
            ) : (
              <View style={styles.imagePlaceholder}>
                <Ionicons name="image-outline" size={40} color={COLORS.placeholder} />
                <Text style={styles.imagePlaceholderText}>No image selected</Text>
              </View>
            )}
            <Button
              title={image ? 'Change Image' : 'Pick an Image'}
              variant="outline"
              onPress={pickImage}
              style={{ marginTop: 12, alignSelf: 'stretch' }}
            />
          </View>

          <Button
            title={saving ? 'Saving...' : 'Save Changes'}
            onPress={handleSave}
            disabled={saving}
            style={{ marginTop: 12 }}
          />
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
  errorText: {
    color: COLORS.error || '#D92D20',
    fontSize: 14,
    marginBottom: 14,
    fontWeight: '600',
  },
  label: {
    color: COLORS.textSecondary,
    marginBottom: 6,
    fontSize: 13,
    fontWeight: '600',
  },
  slider: {
    width: '100%',
    height: 40,
    marginBottom: 16,
  },
  imageSection: {
    marginBottom: 16,
    alignItems: 'center',
  },
  imagePreview: {
    width: 160,
    height: 240,
    borderRadius: SIZES.radius,
    backgroundColor: COLORS.surfaceLight,
  },
  imagePlaceholder: {
    width: 160,
    height: 240,
    borderRadius: SIZES.radius,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  imagePlaceholderText: {
    color: COLORS.textSecondary,
    fontSize: 13,
  },
});