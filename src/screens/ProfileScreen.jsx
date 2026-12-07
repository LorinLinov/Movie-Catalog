import { View, Text, StyleSheet, FlatList, RefreshControl } from 'react-native';
import { useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../components/Button';
import { useAuth } from '../hooks/useAuth';
import { getMoviesByOwner } from '../api/moviesApi';
import { COLORS, SIZES } from '../theme/colors';
import MovieComponent from '../components/MovieComponent';

export default function ProfileScreen({ navigation }) {
    const { user, logout } = useAuth();
    const [ownerMovies, setOwnerMovies] = useState([]);
    const [refreshing, setRefreshing] = useState(false);

    const fetchOwnerMovies = useCallback(async () => {
        if (!user?.id) return;
        try {
            const movies = await getMoviesByOwner(user.id);
            setOwnerMovies(movies);
        } catch (error) {
            console.error('Error fetching owner movies:', error);
        }
    }, [user?.id]);

    const onRefresh = async () => {
        setRefreshing(true);
        await fetchOwnerMovies();
        setRefreshing(false);
    };

    useFocusEffect(
        useCallback(() => {
            fetchOwnerMovies();
        }, [fetchOwnerMovies])
    );

    const displayName = user?.user_metadata?.name || 'Your Profile';
    const initial = displayName.charAt(0).toUpperCase();

    const memberSince = user?.created_at
        ? new Date(user.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
        : null;

    return (
        <SafeAreaView style={styles.safe}>
            <FlatList
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={COLORS.primary} />
                }
                data={ownerMovies}
                keyExtractor={(item) => item.id}
                numColumns={2}
                columnWrapperStyle={{ justifyContent: 'space-between' }}
                contentContainerStyle={styles.list}
                ListHeaderComponent={
                    <View style={styles.header}>
                        <View style={styles.avatar}>
                            <Text style={styles.avatarLetter}>{initial}</Text>
                        </View>
                        <Text style={styles.name}>{displayName}</Text>
                        <Text style={styles.email}>{user?.email}</Text>
                        {memberSince && (
                            <View style={styles.infoRow}>
                                <Text style={styles.infoLabel}>Member since</Text>
                                <Text style={styles.infoValue}>{memberSince}</Text>
                            </View>
                        )}

                        <Button title="Logout" variant="outline" onPress={logout} style={{ marginTop: 24, width: '100%' }} />

                        <Text style={styles.sectionTitle}>My Movies</Text>
                    </View>
                }
                renderItem={({ item }) => (
                    <MovieComponent
                        movie={item}
                        onPress={() =>
                            navigation.navigate('CatalogTab', {
                                screen: 'Details',
                                params: { movieId: item.id },
                            })
                        }
                    />
                )}
                ListEmptyComponent={<Text style={styles.noMovies}>You haven't added any movies yet.</Text>}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safe: { flex: 1, backgroundColor: COLORS.background },
    list: {
        padding: SIZES.padding,
        flexGrow: 1,
    },
    header: {
        alignItems: 'center',
        marginBottom: 8,
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: COLORS.primary,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 16,
    },
    avatarLetter: {
        fontSize: 40,
        fontWeight: '800',
        color: COLORS.background,
    },
    name: {
        fontSize: 20,
        fontWeight: '700',
        color: COLORS.text,
        marginBottom: 4,
    },
    email: {
        fontSize: 14,
        color: COLORS.textSecondary,
    },
    sectionTitle: {
        alignSelf: 'flex-start',
        fontSize: 18,
        fontWeight: '700',
        color: COLORS.text,
        marginTop: 28,
        marginBottom: 4,
    },
    noMovies: {
        color: COLORS.textSecondary,
        fontSize: 14,
        textAlign: 'center',
        marginTop: 40,
    },
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
        backgroundColor: COLORS.surface,
        borderRadius: SIZES.radius,
        paddingHorizontal: 16,
        paddingVertical: 12,
        marginTop: 16,
    },
    infoLabel: { color: COLORS.textSecondary, fontSize: 14 },
    infoValue: { color: COLORS.text, fontSize: 14, fontWeight: '600' },
});