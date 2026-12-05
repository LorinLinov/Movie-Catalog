import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';

export default function RatingStars({ rating, size = 16 }) {
  const stars = Math.round(rating / 2); // рейтинг 0-10 -> 0-5 звезди

  return (
    <View style={styles.row}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Ionicons
          key={i}
          name={i <= stars ? 'star' : 'star-outline'}
          size={size}
          color={COLORS.primary}
          style={{ marginRight: 2 }}
        />
      ))}
      <Text style={styles.ratingText}>{rating.toFixed(1)}/10</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    color: COLORS.textSecondary,
    marginLeft: 6,
    fontSize: 13,
    fontWeight: '600',
  },
});
