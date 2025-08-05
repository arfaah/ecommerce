import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';

const Card = ({ children, style, padding = spacing.cardPadding }) => {
  return (
    <View style={[styles.card, { padding }, style]}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.softWhite,
    borderRadius: spacing.borderRadius.lg,
    ...spacing.shadows.light,
    marginBottom: spacing.md,
  },
});

export default Card;