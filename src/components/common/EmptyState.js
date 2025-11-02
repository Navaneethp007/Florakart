import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { COLORS, SIZES } from '../../constants/theme';
import Button from './Button';

const EmptyState = ({ 
  icon = 'inbox', 
  title = 'No items found', 
  message,
  actionText,
  onAction,
}) => {
  return (
    <View style={styles.container}>
      <FontAwesome name={icon} size={80} color={COLORS.lightGray} />
      <Text style={styles.title}>{title}</Text>
      {message && <Text style={styles.message}>{message}</Text>}
      {actionText && onAction && (
        <Button
          title={actionText}
          onPress={onAction}
          style={styles.button}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SIZES.paddingLarge,
  },
  title: {
    fontSize: SIZES.xl,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginTop: SIZES.marginLarge,
    marginBottom: SIZES.marginSmall,
  },
  message: {
    fontSize: SIZES.base,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: SIZES.marginLarge,
  },
  button: {
    marginTop: SIZES.margin,
    paddingHorizontal: SIZES.paddingLarge * 2,
  },
});

export default EmptyState;