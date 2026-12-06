import React, { useState, useMemo, useEffect } from 'react';
import { View, FlatList, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';
import InputField from '../components/InputField';
import MovieComponent from '../components/MovieComponent';
import { useAuth } from '../hooks/useAuth';
import { COLORS, SIZES } from '../theme/colors';
import { getMovies } from '../api/moviesApi';

export default function CatalogScreen({ navigation }) {
  const { isAuthenticated } = useAuth();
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
      {/* <View style={styles.header}>
        <InputField
          placeholder="Search for a movie..."
          value={query}
          onChangeText={setQuery}
          containerStyle={{ marginBottom: 0 }}
        />
      </View> */}

      <FlatList
        data={movies}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: 'space-between' }}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <MovieComponent
            movie={item}
            onPress={() => navigation.navigate('Details', { movieId: item.id })}
          />
        )}
        ListEmptyComponent={<Text style={styles.emptyText}>No movies found.</Text>}
      />

      {/* {isAuthenticated && (
        <TouchableOpacity style={styles.fab} activeOpacity={0.85} onPress={() => navigation.navigate('Add')}>
          <Ionicons name="add" size={28} color={COLORS.background} />
        </TouchableOpacity>
      )} */}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  header: { paddingHorizontal: SIZES.padding, paddingTop: SIZES.padding },
  list: { paddingHorizontal: SIZES.padding, paddingBottom: 100, flexGrow: 1 },
  emptyText: { color: COLORS.textSecondary, textAlign: 'center', marginTop: 60 },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 5,
  },
});
