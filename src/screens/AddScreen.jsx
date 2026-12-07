// // import { useState, useEffect, useRef, useCallback } from 'react';
// // import {
// //   ScrollView,
// //   Text,
// //   StyleSheet,
// //   KeyboardAvoidingView,
// //   Platform,
// //   View,
// // } from 'react-native';
// // import { useFocusEffect } from '@react-navigation/native';
// // import { SafeAreaView } from 'react-native-safe-area-context';
// // import { createMovie } from '../api/moviesApi';
// // import InputField from '../components/InputField';
// // import Button from '../components/Button';
// // import { useAuth } from '../hooks/useAuth';
// // import { COLORS, SIZES } from '../theme/colors';

// // const INITIAL_MOVIE = {
// //   title: '',
// //   year: '',
// //   genre: '',
// //   director: '',
// //   duration_minutes: '',
// //   rating: '',
// //   description: '',
// //   image: '',
// // };

// // export default function AddScreen({ navigation }) {
// //   const scrollRef = useRef(null);
// //   const [movie, setMovie] = useState({});
// //   const [error, setError] = useState('');
// //   const { isAuthenticated } = useAuth();
// //   const ownerId = useAuth().user?.id;

// //   useFocusEffect(
// //     useCallback(() => {
// //       setMovie(INITIAL_MOVIE);
// //       setError('');
// //     }, [])
// //   );

// //   useEffect(() => {
// //     if (!isAuthenticated) {
// //       navigation.goBack();
// //     }
// //   }, [isAuthenticated]);

// //   const changeHandler = (name, value) => {
// //     setMovie((prevMovie) => ({
// //       ...prevMovie,
// //       [name]: value,
// //     }));
// //   };

// //   const scrollToBottom = (yOffset) => {
// //     setTimeout(() => {
// //       scrollRef.current?.scrollTo({ y: yOffset, animated: true });
// //     }, 150);
// //   };

// //   const handleSave = async () => {
// //     const trimmedTitle = movie.title.trim();
// //     if (!trimmedTitle || !movie.genre.trim() || !movie.year.trim()) {
// //       setError('Write at least title, genre and year.');
// //       return;
// //     }
// //     try {
// //       await createMovie({
// //         title: trimmedTitle,
// //         description: movie.description.trim() || 'No description available.',
// //         release_year: Number(movie.year) || new Date().getFullYear(),
// //         duration_minutes: Number(movie.duration_minutes) || 0,
// //         rating: Number(movie.rating) || 0,
// //         genre: movie.genre.trim(),
// //         image:
// //           movie.image.trim() ||
// //           `https://placehold.co/300x450/1C1C2E/F2B134?text=${encodeURIComponent(trimmedTitle)}`,
// //         director: movie.director.trim() || 'Unknown',
// //         owner_Id: ownerId || null,
// //       });

// //       navigation.navigate('CatalogTab', {
// //         screen: 'Catalog',
// //       });
// //     } catch (err) {
// //       console.error('Error creating movie:', err);
// //       setError('Failed to create movie.');
// //     }
// //   };

// //   return (
// //     <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
// //       <KeyboardAvoidingView
// //         style={styles.keyboardAvoid}
// //         behavior={Platform.OS === 'ios' ? 'padding' : undefined}
// //       >
// //         <ScrollView
// //           ref={scrollRef}
// //           contentContainerStyle={styles.container}
// //           keyboardShouldPersistTaps="handled"
// //           keyboardDismissMode="on-drag"
// //           showsVerticalScrollIndicator={false}
// //         >
// //           <Text style={styles.title}>Add New Movie</Text>

// //           <InputField
// //             label="Title *"
// //             value={movie.title}
// //             onChangeText={(text) => changeHandler('title', text)}
// //             placeholder="E.g., Inception"
// //           />
// //           <InputField
// //             label="Year *"
// //             value={movie.year}
// //             onChangeText={(text) => changeHandler('year', text)}
// //             keyboardType="number-pad"
// //             placeholder="2024"
// //           />
// //           <InputField
// //             label="Genre *"
// //             value={movie.genre}
// //             onChangeText={(text) => changeHandler('genre', text)}
// //             placeholder="Sci-Fi, Drama..."
// //           />
// //           <InputField
// //             label="Director"
// //             value={movie.director}
// //             onChangeText={(text) => changeHandler('director', text)}
// //             placeholder="Director's name"
// //           />
// //           <InputField
// //             label="Duration (minutes)"
// //             value={String(movie.duration_minutes)}
// //             onChangeText={(text) => changeHandler('duration_minutes', text)}
// //             keyboardType="number-pad"
// //             placeholder="120"
// //             onFocus={() => scrollToBottom(180)}
// //           />
// //           <InputField
// //             label="Rating (0-10)"
// //             value={String(movie.rating)}
// //             onChangeText={(text) => changeHandler('rating', text)}
// //             keyboardType="decimal-pad"
// //             placeholder="8.5"
// //             onFocus={() => scrollToBottom(260)}
// //           />
// //           <InputField
// //             label="Description"
// //             value={movie.description}
// //             onChangeText={(text) => changeHandler('description', text)}
// //             placeholder="Brief summary of the movie..."
// //             multiline
// //             numberOfLines={4}
// //             style={{ height: 100, textAlignVertical: 'top' }}
// //             onFocus={() => scrollToBottom(340)}
// //           />
// //           <InputField
// //             label="URL on poster (optional)"
// //             value={movie.image}
// //             onChangeText={(text) => changeHandler('image', text)}
// //             placeholder="https://..."
// //             error={error}
// //             onFocus={() => scrollToBottom(420)}
// //           />

// //           <Button title="Save Movie" onPress={handleSave} style={{ marginTop: 12 }} />
// //           <View style={{ height: 180 }} />
// //         </ScrollView>
// //       </KeyboardAvoidingView>
// //     </SafeAreaView>
// //   );
// // }

// // const styles = StyleSheet.create({
// //   safe: { flex: 1, backgroundColor: COLORS.background },
// //   keyboardAvoid: { flex: 1 },
// //   container: { padding: SIZES.padding, paddingBottom: 48 },
// //   title: { fontSize: 22, fontWeight: '800', color: COLORS.text, marginBottom: 20 },
// // });

// import { useState, useEffect, useRef, useCallback } from 'react';
// import { useFocusEffect } from '@react-navigation/native';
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
// import { SafeAreaView } from 'react-native-safe-area-context';
// import * as ImagePicker from 'expo-image-picker';
// import SelectField from '../components/SelectField'
// import Slider from '@react-native-community/slider';
// import { createMovie } from '../api/moviesApi';
// import { Ionicons } from '@expo/vector-icons';
// import InputField from '../components/InputField';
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

// const INITIAL_MOVIE = {
//   title: '',
//   year: '',
//   genre: '',
//   director: '',
//   duration_minutes: '',
//   rating: 0,
//   description: '',
//   image: '',
// };

// export default function AddScreen({ navigation }) {
//   const scrollRef = useRef(null);
//   const [movie, setMovie] = useState(INITIAL_MOVIE);
//   const [error, setError] = useState('');
//   const { isAuthenticated } = useAuth();
//   const ownerId = useAuth().user?.id;

//   const [image, setImage] = useState(null);

//   useEffect(() => {
//     if (!isAuthenticated) {
//       navigation.goBack();
//     }
//   }, [isAuthenticated]);

//   useFocusEffect(
//     useCallback(() => {
//       setMovie(INITIAL_MOVIE);
//       setError('');
//     }, [])
//   );

//   const changeHandler = (name, value) => {
//     setMovie((prevMovie) => ({
//       ...prevMovie,
//       [name]: value,
//     }));
//   };

//   const scrollToBottom = (yOffset) => {
//     setTimeout(() => {
//       scrollRef.current?.scrollTo({ y: yOffset, animated: true });
//     }, 150);
//   };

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
//     const trimmedTitle = movie.title.trim();
//     if (!trimmedTitle || !movie.genre.trim() || !movie.year.trim()) {
//       setError('Write at least title, genre and year.');
//       return;
//     }
//     try {
//       await createMovie({
//         title: trimmedTitle,
//         description: movie.description.trim() || 'No description available.',
//         release_year: Number(movie.year) || new Date().getFullYear(),
//         duration_minutes: Number(movie.duration_minutes) || 0,
//         rating: Number(movie.rating) || 0,
//         genre: movie.genre.trim(),
//         image: image,
//         director: movie.director.trim() || 'Unknown',
//         owner_Id: ownerId || null,
//       });

//       setImage(null)

//       navigation.navigate('CatalogTab', {
//         screen: 'Catalog',
//       });
//     } catch (err) {
//       console.error('Error creating movie:', err);
//       setError('Failed to create movie.');
//     }
//   };

//   return (
//     <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
//       <KeyboardAvoidingView
//         style={styles.keyboardAvoid}
//         behavior={Platform.OS === 'ios' ? 'padding' : undefined}
//       >
//         <ScrollView
//           ref={scrollRef}
//           contentContainerStyle={styles.container}
//           keyboardShouldPersistTaps="handled"
//           keyboardDismissMode="on-drag"
//           showsVerticalScrollIndicator={false}
//         >
//           <Text style={styles.title}>Add New Movie</Text>

//           <InputField
//             label="Title *"
//             value={movie.title}
//             onChangeText={(text) => changeHandler('title', text)}
//             placeholder="E.g., Inception"
//           />
//           <InputField
//             label="Year *"
//             value={movie.year}
//             onChangeText={(text) => changeHandler('year', text)}
//             keyboardType="number-pad"
//             placeholder="2024"
//           />

//           <SelectField
//             label="Genre *"
//             value={movie.genre}
//             options={GENRES}
//             onSelect={(value) => changeHandler('genre', value)}
//             placeholder="Select a genre..."
//           />

//           <InputField
//             label="Director"
//             value={movie.director}
//             onChangeText={(text) => changeHandler('director', text)}
//             placeholder="Director's name"
//           />
//           <InputField
//             label="Duration (minutes)"
//             value={String(movie.duration_minutes)}
//             onChangeText={(text) => changeHandler('duration_minutes', text)}
//             keyboardType="number-pad"
//             placeholder="120"
//             onFocus={() => scrollToBottom(180)}
//           />

//           <Text style={styles.label}>Rating: {Number(movie.rating || 0).toFixed(1)} / 10</Text>
//           <Slider
//             style={styles.slider}
//             minimumValue={0}
//             maximumValue={10}
//             step={0.1}
//             value={Number(movie.rating) || 0}
//             onValueChange={(value) => changeHandler('rating', value)}
//             minimumTrackTintColor={COLORS.primary}
//             maximumTrackTintColor={COLORS.border}
//             thumbTintColor={COLORS.primary}
//           />

//           <InputField
//             label="Description"
//             value={movie.description}
//             onChangeText={(text) => changeHandler('description', text)}
//             placeholder="Brief summary of the movie..."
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

//           <Button title="Save Movie" onPress={handleSave} style={{ marginTop: 12 }} />
//           <View style={{ height: 180 }} />
//         </ScrollView>
//       </KeyboardAvoidingView>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   safe: { flex: 1, backgroundColor: COLORS.background },
//   keyboardAvoid: { flex: 1 },
//   container: { padding: SIZES.padding, paddingBottom: 48 },
//   title: { fontSize: 22, fontWeight: '800', color: COLORS.text, marginBottom: 20 },
//   label: {
//     color: COLORS.textSecondary,
//     marginBottom: 6,
//     fontSize: 13,
//     fontWeight: '600',
//   },
//   pickerWrapper: {
//     backgroundColor: COLORS.surface,
//     borderRadius: SIZES.radius,
//     borderWidth: 1,
//     borderColor: COLORS.border,
//     marginBottom: 16,
//     overflow: 'hidden',
//   },
//   picker: {
//     color: COLORS.text,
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

import { useState, useEffect, useRef, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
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
import { SafeAreaView } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import Slider from '@react-native-community/slider';
import { Ionicons } from '@expo/vector-icons';
import SelectField from '../components/SelectField';
import InputField from '../components/InputField';
import Button from '../components/Button';
import { createMovie } from '../api/moviesApi';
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

const INITIAL_MOVIE = {
  title: '',
  year: '',
  genre: '',
  director: '',
  duration_minutes: '',
  rating: 0,
  description: '',
  image: '',
};

const MAX_YEAR = new Date().getFullYear() + 5;

export default function AddScreen({ navigation }) {
  const scrollRef = useRef(null);
  const [movie, setMovie] = useState(INITIAL_MOVIE);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const { isAuthenticated, user } = useAuth();
  const ownerId = user?.id;

  const [image, setImage] = useState(null);

  useEffect(() => {
    if (!isAuthenticated) {
      navigation.goBack();
    }
  }, [isAuthenticated, navigation]);

  useFocusEffect(
    useCallback(() => {
      setMovie(INITIAL_MOVIE);
      setImage(null);
      setError('');
      setFieldErrors({});
    }, [])
  );

  const changeHandler = (name, value) => {
    setMovie((prevMovie) => ({
      ...prevMovie,
      [name]: value,
    }));
    if (fieldErrors[name] || error) {
      setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
      setError('');
    }
  };

  const scrollToBottom = (yOffset) => {
    setTimeout(() => {
      scrollRef.current?.scrollTo({ y: yOffset, animated: true });
    }, 150);
  };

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
    const trimmedTitle = movie.title?.trim() || '';
    const trimmedYear = String(movie.year ?? '').trim();
    const trimmedGenre = movie.genre?.trim() || '';
    const trimmedDuration = String(movie.duration_minutes ?? '').trim();

    if (!trimmedTitle) {
      nextErrors.title = 'Title is required';
    }

    if (!trimmedYear) {
      nextErrors.year = 'Year is required';
    } else {
      const numericYear = Number(trimmedYear);
      if (!Number.isInteger(numericYear) || numericYear < 1888 || numericYear > MAX_YEAR) {
        nextErrors.year = `Enter a valid year (1888–${MAX_YEAR})`;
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
      setError('Write at least title, genre and year.');
      return;
    }

    const trimmedTitle = movie.title.trim();

    try {
      setSaving(true);
      await createMovie({
        title: trimmedTitle,
        description: movie.description?.trim() || 'No description available.',
        release_year: Number(String(movie.year).trim()),
        duration_minutes: String(movie.duration_minutes ?? '').trim()
          ? Number(String(movie.duration_minutes).trim())
          : 0,
        rating: Number(movie.rating) || 0,
        genre: movie.genre.trim(),
        image,
        director: movie.director?.trim() || 'Unknown',
        owner_Id: ownerId || null,
      });

      setImage(null);
      navigation.navigate('CatalogTab', {
        screen: 'Catalog',
      });
    } catch (err) {
      console.error('Error creating movie:', err);
      setError('Failed to create movie.');
    } finally {
      setSaving(false);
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

          {error ? (
            <Text style={styles.errorText} accessibilityLiveRegion="polite">
              {error}
            </Text>
          ) : null}

          <InputField
            label="Title *"
            value={movie.title}
            onChangeText={(text) => changeHandler('title', text)}
            placeholder="E.g., Inception"
            error={fieldErrors.title}
          />
          <InputField
            label="Year *"
            value={movie.year}
            onChangeText={(text) => changeHandler('year', text)}
            keyboardType="number-pad"
            placeholder="2024"
            error={fieldErrors.year}
          />

          <SelectField
            label="Genre *"
            value={movie.genre}
            options={GENRES}
            onSelect={(value) => changeHandler('genre', value)}
            placeholder="Select a genre..."
            error={fieldErrors.genre}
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
            error={fieldErrors.duration_minutes}
          />

          <Text style={styles.label}>
            Rating: {Number(movie.rating || 0).toFixed(1)} / 10
          </Text>
          <Slider
            style={styles.slider}
            minimumValue={0}
            maximumValue={10}
            step={0.1}
            value={Number(movie.rating) || 0}
            onValueChange={(value) => changeHandler('rating', value)}
            minimumTrackTintColor={COLORS.primary}
            maximumTrackTintColor={COLORS.border}
            thumbTintColor={COLORS.primary}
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
            title={saving ? 'Saving...' : 'Save Movie'}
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
  keyboardAvoid: { flex: 1 },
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