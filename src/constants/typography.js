export const typography = {
  // Font families
  primary: 'System',
  secondary: 'System',
  
  // Font sizes (mobile-friendly)
  sizes: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 20,
    xxl: 24,
    xxxl: 28,
    display: 32,
    hero: 36,
  },
  
  // Font weights
  weights: {
    light: '300',
    regular: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },
  
  // Line heights
  lineHeights: {
    tight: 1.2,
    normal: 1.4,
    relaxed: 1.6,
    loose: 1.8,
  },
  
  // Letter spacing
  letterSpacing: {
    tight: -0.5,
    normal: 0,
    wide: 0.5,
    wider: 1,
  },
};

// Pre-defined text styles
export const textStyles = {
  hero: {
    fontSize: typography.sizes.hero,
    fontWeight: typography.weights.bold,
    lineHeight: typography.lineHeights.tight,
  },
  
  title: {
    fontSize: typography.sizes.xxxl,
    fontWeight: typography.weights.semibold,
    lineHeight: typography.lineHeights.normal,
  },
  
  heading: {
    fontSize: typography.sizes.xxl,
    fontWeight: typography.weights.medium,
    lineHeight: typography.lineHeights.normal,
  },
  
  subheading: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.medium,
    lineHeight: typography.lineHeights.normal,
  },
  
  body: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.regular,
    lineHeight: typography.lineHeights.relaxed,
  },
  
  bodySmall: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.regular,
    lineHeight: typography.lineHeights.normal,
  },
  
  caption: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.regular,
    lineHeight: typography.lineHeights.normal,
  },
  
  button: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.medium,
    lineHeight: typography.lineHeights.tight,
  },
};

export default typography;