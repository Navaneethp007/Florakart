import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { FontAwesome as Icon } from '@expo/vector-icons';
import { COLORS, SIZES } from '../../constants/theme';

const StarRating = ({ rating, size = 20, showRating = false, style }) => {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  return (
    <View style={[styles.container, style]}>
      <View style={styles.starsContainer}>
        {[...Array(fullStars)].map((_, index) => (
          <Icon
            key={`full-${index}`}
            name="star"
            size={size}
            color={COLORS.warning}
            style={styles.star}
          />
        ))}
        {hasHalfStar && (
          <Icon
            name="star-half-full"
            size={size}
            color={COLORS.warning}
            style={styles.star}
          />
        )}
        {[...Array(emptyStars)].map((_, index) => (
          <Icon
            key={`empty-${index}`}
            name="star-o"
            size={size}
            color={COLORS.warning}
            style={styles.star}
          />
        ))}
      </View>
      {showRating && (
        <Text style={styles.ratingText}>
          {rating.toFixed(1)}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  starsContainer: {
    flexDirection: 'row',
  },
  star: {
    marginRight: 2,
  },
  ratingText: {
    marginLeft: 8,
    fontSize: SIZES.sm,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
});

export default StarRating;