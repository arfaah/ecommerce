export const spacing = {
  // Base spacing unit
  unit: 4,
  
  // Spacing scale
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  '2xl': 40,
  '3xl': 48,
  '4xl': 64,
  
  // Specific use cases
  screenPadding: 20,
  cardPadding: 16,
  buttonPadding: 12,
  inputPadding: 16,
  
  // Border radius for rounded edges
  borderRadius: {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    full: 999
  },
  
  // Shadow configurations
  shadow: {
    small: {
      shadowColor: 'rgba(177, 156, 217, 0.15)',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 1,
      shadowRadius: 4,
      elevation: 2,
    },
    medium: {
      shadowColor: 'rgba(177, 156, 217, 0.2)',
      shadowOffset: {
        width: 0,
        height: 4,
      },
      shadowOpacity: 1,
      shadowRadius: 8,
      elevation: 4,
    },
    large: {
      shadowColor: 'rgba(177, 156, 217, 0.25)',
      shadowOffset: {
        width: 0,
        height: 8,
      },
      shadowOpacity: 1,
      shadowRadius: 16,
      elevation: 8,
    }
  }
};