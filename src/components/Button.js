import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing } from '../theme/spacing';

const Button = ({ 
  title, 
  onPress, 
  variant = 'primary', 
  size = 'medium',
  style,
  textStyle,
  disabled = false 
}) => {
  const getButtonStyle = () => {
    const baseStyle = [styles.button];
    
    if (size === 'large') {
      baseStyle.push(styles.buttonLarge);
    } else if (size === 'small') {
      baseStyle.push(styles.buttonSmall);
    }
    
    if (variant === 'primary') {
      baseStyle.push(styles.buttonPrimary);
    } else if (variant === 'secondary') {
      baseStyle.push(styles.buttonSecondary);
    } else if (variant === 'emergency') {
      baseStyle.push(styles.buttonEmergency);
    }
    
    if (disabled) {
      baseStyle.push(styles.buttonDisabled);
    }
    
    return baseStyle;
  };

  const getTextStyle = () => {
    const baseStyle = [styles.buttonText];
    
    if (variant === 'primary' || variant === 'emergency') {
      baseStyle.push(styles.buttonTextPrimary);
    } else if (variant === 'secondary') {
      baseStyle.push(styles.buttonTextSecondary);
    }
    
    if (disabled) {
      baseStyle.push(styles.buttonTextDisabled);
    }
    
    return baseStyle;
  };

  return (
    <TouchableOpacity
      style={[...getButtonStyle(), style]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.8}
    >
      <Text style={[...getTextStyle(), textStyle]}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: spacing.borderRadius.lg,
    paddingVertical: spacing.buttonPadding,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
    ...spacing.shadows.light,
  },
  buttonLarge: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
  },
  buttonSmall: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  buttonPrimary: {
    backgroundColor: colors.pastelBlue,
  },
  buttonSecondary: {
    backgroundColor: colors.lavenderLight,
    borderWidth: 1,
    borderColor: colors.lavender,
  },
  buttonEmergency: {
    backgroundColor: colors.emergencyRed,
  },
  buttonDisabled: {
    backgroundColor: colors.lightGray,
  },
  buttonText: {
    fontSize: typography.sizes.button,
    fontWeight: typography.weights.medium,
  },
  buttonTextPrimary: {
    color: colors.charcoal,
  },
  buttonTextSecondary: {
    color: colors.pastelBlueDark,
  },
  buttonTextDisabled: {
    color: colors.softGray,
  },
});

export default Button;