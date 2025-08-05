import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import colors from '../../constants/colors';
import spacing from '../../constants/spacing';

const Card = ({
  children,
  style,
  onPress,
  variant = 'default',
  padding = 'medium',
  shadow = 'medium',
  ...props
}) => {
  const getCardStyle = () => {
    const baseStyle = [styles.card];
    
    // Padding variants
    if (padding === 'small') baseStyle.push(styles.smallPadding);
    if (padding === 'large') baseStyle.push(styles.largePadding);
    if (padding === 'none') baseStyle.push(styles.noPadding);
    
    // Shadow variants
    if (shadow === 'small') baseStyle.push(spacing.shadows.small);
    if (shadow === 'large') baseStyle.push(spacing.shadows.large);
    if (shadow === 'none') baseStyle.push(styles.noShadow);
    
    // Color variants
    if (variant === 'lavender') baseStyle.push(styles.lavender);
    if (variant === 'blue') baseStyle.push(styles.blue);
    if (variant === 'transparent') baseStyle.push(styles.transparent);
    
    return baseStyle;
  };

  if (onPress) {
    return (
      <TouchableOpacity
        onPress={onPress}
        style={[getCardStyle(), style]}
        activeOpacity={0.95}
        {...props}
      >
        {children}
      </TouchableOpacity>
    );
  }

  return (
    <View style={[getCardStyle(), style]} {...props}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.softWhite,
    borderRadius: spacing.borderRadius.lg,
    padding: spacing.cardPadding,
    ...spacing.shadows.medium,
  },
  
  smallPadding: {
    padding: spacing.sm,
  },
  
  largePadding: {
    padding: spacing.lg,
  },
  
  noPadding: {
    padding: 0,
  },
  
  noShadow: {
    shadowOpacity: 0,
    elevation: 0,
  },
  
  lavender: {
    backgroundColor: colors.lavenderLight,
  },
  
  blue: {
    backgroundColor: colors.pastelBlueLight,
  },
  
  transparent: {
    backgroundColor: 'transparent',
  },
});

export default Card;