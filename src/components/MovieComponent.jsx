import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, useWindowDimensions } from 'react-native';
import { COLORS, SIZES } from '../theme/colors';
import RatingStars from './RatingStars';

export default function MovieComponent({ movie, onPress, variant = 'grid' }) {
  const { width } = useWindowDimensions();
  const cardWidth = (width - SIZES.padding * 3) / 2;

  
  if (variant === 'horizontal') {
    return (
      <TouchableOpacity style={styles.hCard} activeOpacity={0.85} onPress={onPress}>
        <Image source={{ uri: movie.image }} style={styles.hImage} />
        <Text style={styles.hTitle} numberOfLines={1}>
          {movie.title}
        </Text>
        <View style={styles.genrePill}>
          <Text style={styles.genrePillText}>{movie.genre}</Text>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity style={[styles.gridCardWrapper, { width: cardWidth }]} activeOpacity={0.85} onPress={onPress}>
      <View style={styles.gridCard}>
        <Image source={{ uri: movie.image }} style={[styles.gridImage, { height: cardWidth * 1.4 }]} />
        <View style={styles.gridInfo}>
          <Text style={styles.gridTitle} numberOfLines={2}>
            {movie.title}
          </Text>
          <View style={styles.metaRow}>
            <View style={styles.genrePill}>
              <Text style={styles.genrePillText}>{movie.genre}</Text>
            </View>
            <Text style={styles.yearText}>{movie.release_year}</Text>
          </View>
          <RatingStars rating={movie.rating} size={12} />
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  gridCardWrapper: {
    marginBottom: SIZES.padding,
    borderRadius: SIZES.radius,
    backgroundColor: COLORS.surface,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 3,
  },
  gridCard: {
    borderRadius: SIZES.radius,
    overflow: 'hidden',
  },
  gridImage: {
    width: '100%',
    backgroundColor: COLORS.surfaceLight,
  },
  gridInfo: {
    padding: 10,
  },
  gridTitle: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 6,
    minHeight: 36,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  genrePill: {
    backgroundColor: COLORS.pillBackground,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 20,
  },
  genrePillText: {
    color: COLORS.primary,
    fontSize: 11,
    fontWeight: '600',
  },
  yearText: {
    color: COLORS.textSecondary,
    fontSize: 12,
  },
  duration: {
    color: COLORS.textSecondary,
    fontSize: 14,
    marginBottom: 14,
  },
  hCard: {
    width: 130,
    marginRight: SIZES.padding,
  },
  hImage: {
    width: 130,
    height: 180,
    borderRadius: SIZES.radius,
    backgroundColor: COLORS.surfaceLight,
    marginBottom: 6,
  },
  hTitle: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 4,
  },
});
