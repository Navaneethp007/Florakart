// constants/theme.js

// 🎨 Modern Color Palette with Gradients
export const COLORS = {
  // Primary Brand Colors - Vibrant Blue/Purple
  primary: '#6366F1',        // Indigo
  primaryLight: '#818CF8',   // Light Indigo
  primaryDark: '#4F46E5',    // Dark Indigo
  primaryGradient: ['#6366F1', '#8B5CF6'], // Blue to Purple
  
  // Secondary Colors
  secondary: '#8B5CF6',      // Purple
  secondaryLight: '#A78BFA',
  secondaryDark: '#7C3AED',
  
  // Accent Colors
  accent: '#EC4899',         // Pink
  accentLight: '#F472B6',
  accentDark: '#DB2777',
  
  // Status Colors - Modern & Vibrant
  success: '#10B981',        // Emerald
  successLight: '#34D399',
  successBg: '#D1FAE5',
  
  danger: '#EF4444',         // Red
  dangerLight: '#F87171',
  dangerBg: '#FEE2E2',
  
  warning: '#F59E0B',        // Amber
  warningLight: '#FBBF24',
  warningBg: '#FEF3C7',
  
  info: '#3B82F6',           // Blue
  infoLight: '#60A5FA',
  infoBg: '#DBEAFE',
  
  // Neutral Colors - Clean & Modern
  white: '#FFFFFF',
  black: '#000000',
  
  // Gray Scale (Tailwind-inspired)
  gray50: '#F9FAFB',
  gray100: '#F3F4F6',
  gray200: '#E5E7EB',
  gray300: '#D1D5DB',
  gray400: '#9CA3AF',
  gray500: '#6B7280',
  gray600: '#4B5563',
  gray700: '#374151',
  gray800: '#1F2937',
  gray900: '#111827',
  
  // Background Colors
  background: '#F9FAFB',     // Light gray
  backgroundSecondary: '#F3F4F6',
  backgroundDark: '#111827',
  
  // Surface Colors (for cards, modals, etc)
  surface: '#FFFFFF',
  surfaceHover: '#F9FAFB',
  surfacePressed: '#F3F4F6',
  
  // Text Colors
  textPrimary: '#111827',    // Almost black
  textSecondary: '#6B7280',  // Medium gray
  textTertiary: '#9CA3AF',   // Light gray
  textInverse: '#FFFFFF',
  textDisabled: '#D1D5DB',
  
  // Border Colors
  border: '#E5E7EB',
  borderLight: '#F3F4F6',
  borderDark: '#D1D5DB',
  borderFocus: '#6366F1',
  
  // Overlay
  overlay: 'rgba(0, 0, 0, 0.5)',
  overlayLight: 'rgba(0, 0, 0, 0.3)',
  
  // Transparent variants
  primaryTransparent: 'rgba(99, 102, 241, 0.1)',
  successTransparent: 'rgba(16, 185, 129, 0.1)',
  dangerTransparent: 'rgba(239, 68, 68, 0.1)',
  warningTransparent: 'rgba(245, 158, 11, 0.1)',
};

// 📏 Spacing System (8px base)
export const SIZES = {
  // Font Sizes - Type Scale
  xs: 10,
  sm: 12,
  base: 14,
  md: 16,
  lg: 18,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  huge: 40,
  display: 48,
  hero: 56,
  
  // Spacing - 8px base system
  space0: 0,
  space1: 4,    // 0.25rem
  space2: 8,    // 0.5rem
  space3: 12,   // 0.75rem
  space4: 16,   // 1rem
  space5: 20,   // 1.25rem
  space6: 24,   // 1.5rem
  space8: 32,   // 2rem
  space10: 40,  // 2.5rem
  space12: 48,  // 3rem
  space16: 64,  // 4rem
  space20: 80,  // 5rem
  
  // Semantic Spacing (for backward compatibility)
  padding: 16,
  paddingSmall: 8,
  paddingMedium: 12,
  paddingLarge: 24,
  paddingXL: 32,
  
  margin: 16,
  marginSmall: 8,
  marginMedium: 12,
  marginLarge: 24,
  marginXL: 32,
  
  // Border Radius
  radiusNone: 0,
  radiusXS: 4,
  radiusSmall: 8,
  radiusMedium: 12,
  radius: 16,
  radiusLarge: 20,
  radiusXL: 24,
  radiusXXL: 32,
  radiusFull: 999,
  
  // Component Sizes
  buttonHeight: 48,
  buttonHeightSmall: 36,
  buttonHeightLarge: 56,
  inputHeight: 52,
  inputHeightSmall: 40,
  iconSize: 24,
  iconSizeSmall: 16,
  iconSizeLarge: 32,
  avatarSize: 40,
  avatarSizeSmall: 32,
  avatarSizeLarge: 56,
  
  // Layout
  containerPadding: 16,
  containerPaddingLarge: 24,
  headerHeight: 56,
  bottomTabHeight: 64,
  
  // Border Width
  borderWidth: 1,
  borderWidthMedium: 2,
  borderWidthThick: 3,
};

// 🌟 Shadows - Layered depth
export const SHADOWS = {
  none: {
    shadowColor: 'transparent',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  xs: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  small: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 4,
  },
  large: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.16,
    shadowRadius: 12,
    elevation: 8,
  },
  xl: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 12,
  },
  // Colored shadows for cards
  primary: {
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  success: {
    shadowColor: COLORS.success,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
};

// 📝 Typography
export const FONTS = {
  // Font Families (you can customize these)
  regular: 'System',
  medium: 'System',
  semiBold: 'System',
  bold: 'System',
  
  // Font Weights
  weights: {
    light: '300',
    regular: '400',
    medium: '500',
    semiBold: '600',
    bold: '700',
    extraBold: '800',
  },
  
  // Line Heights
  lineHeights: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
    loose: 2,
  },
  
  // Letter Spacing
  letterSpacing: {
    tighter: -0.5,
    tight: -0.25,
    normal: 0,
    wide: 0.25,
    wider: 0.5,
    widest: 1,
  },
};

// 🎭 Animation & Transitions
export const ANIMATIONS = {
  duration: {
    instant: 0,
    fast: 150,
    normal: 250,
    slow: 400,
    slower: 600,
  },
  easing: {
    linear: 'linear',
    easeIn: 'ease-in',
    easeOut: 'ease-out',
    easeInOut: 'ease-in-out',
  },
};

// 🎨 Gradients
export const GRADIENTS = {
  primary: ['#6366F1', '#8B5CF6'],
  secondary: ['#8B5CF6', '#EC4899'],
  success: ['#10B981', '#34D399'],
  danger: ['#EF4444', '#F87171'],
  warm: ['#F59E0B', '#EF4444'],
  cool: ['#3B82F6', '#8B5CF6'],
  sunset: ['#F59E0B', '#EC4899', '#8B5CF6'],
  ocean: ['#06B6D4', '#3B82F6', '#6366F1'],
};

// 📦 Common Styles (Utility)
export const COMMON_STYLES = {
  // Flex
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  
  // Card
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.radiusMedium,
    padding: SIZES.padding,
    ...SHADOWS.small,
  },
  
  // Container
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: SIZES.containerPadding,
  },
  
  // Input
  input: {
    height: SIZES.inputHeight,
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.radiusMedium,
    paddingHorizontal: SIZES.padding,
    fontSize: SIZES.base,
    color: COLORS.textPrimary,
    borderWidth: SIZES.borderWidth,
    borderColor: COLORS.border,
  },
  
  // Button
  button: {
    height: SIZES.buttonHeight,
    backgroundColor: COLORS.primary,
    borderRadius: SIZES.radiusMedium,
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.small,
  },
  buttonText: {
    color: COLORS.white,
    fontSize: SIZES.md,
    fontWeight: FONTS.weights.semiBold,
  },
};

// 🎯 Export everything
export default {
  COLORS,
  SIZES,
  SHADOWS,
  FONTS,
  ANIMATIONS,
  GRADIENTS,
  COMMON_STYLES,
};