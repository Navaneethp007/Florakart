// components/common/Button.jsx
import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { FontAwesome } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS, FONTS } from '../../constants/theme';

const Button = ({
  title,
  onPress,
  loading = false,
  disabled = false,
  variant = 'primary', // 'primary', 'secondary', 'outline', 'ghost', 'danger'
  size = 'medium', // 'small', 'medium', 'large'
  icon,
  iconPosition = 'left', // 'left', 'right'
  gradient = false,
  fullWidth = false,
  style,
  textStyle,
}) => {
  const isDisabled = disabled || loading;

  // Get button height based on size
  const getButtonHeight = () => {
    switch (size) {
      case 'small':
        return SIZES.buttonHeightSmall;
      case 'large':
        return SIZES.buttonHeightLarge;
      default:
        return SIZES.buttonHeight;
    }
  };

  // Get font size based on button size
  const getFontSize = () => {
    switch (size) {
      case 'small':
        return SIZES.sm;
      case 'large':
        return SIZES.lg;
      default:
        return SIZES.base;
    }
  };

  // Get icon size based on button size
  const getIconSize = () => {
    switch (size) {
      case 'small':
        return 16;
      case 'large':
        return 22;
      default:
        return 18;
    }
  };

  // Get button styles based on variant
  const getVariantStyles = () => {
    switch (variant) {
      case 'secondary':
        return {
          container: styles.secondaryButton,
          text: styles.secondaryButtonText,
        };
      case 'outline':
        return {
          container: styles.outlineButton,
          text: styles.outlineButtonText,
        };
      case 'ghost':
        return {
          container: styles.ghostButton,
          text: styles.ghostButtonText,
        };
      case 'danger':
        return {
          container: styles.dangerButton,
          text: styles.dangerButtonText,
        };
      default:
        return {
          container: styles.primaryButton,
          text: styles.primaryButtonText,
        };
    }
  };

  const variantStyles = getVariantStyles();
  const buttonHeight = getButtonHeight();
  const fontSize = getFontSize();
  const iconSize = getIconSize();

  const getIconColor = () => {
    if (variant === 'outline' || variant === 'ghost') {
      return COLORS.primary;
    }
    return COLORS.white;
  };

  const ButtonContent = () => (
    <View style={styles.contentContainer}>
      {loading ? (
        <ActivityIndicator 
          color={getIconColor()}
          size="small"
        />
      ) : (
        <>
          {icon && iconPosition === 'left' && (
            <FontAwesome
              name={icon}
              size={iconSize}
              color={getIconColor()}
              style={styles.iconLeft}
            />
          )}
          <Text
            style={[
              styles.buttonText,
              variantStyles.text,
              { fontSize },
              textStyle,
            ]}
          >
            {title}
          </Text>
          {icon && iconPosition === 'right' && (
            <FontAwesome
              name={icon}
              size={iconSize}
              color={getIconColor()}
              style={styles.iconRight}
            />
          )}
        </>
      )}
    </View>
  );

  // Render gradient button
  if (gradient && !isDisabled && variant === 'primary') {
    return (
      <TouchableOpacity
        onPress={onPress}
        disabled={isDisabled}
        activeOpacity={0.8}
        style={[
          styles.container,
          { height: buttonHeight },
          fullWidth && styles.fullWidth,
          style,
        ]}
      >
        <LinearGradient
          colors={COLORS.primaryGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[
            styles.gradient,
            { borderRadius: SIZES.radiusFull },
          ]}
        >
          <ButtonContent />
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  // Render regular button
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.8}
      style={[
        styles.container,
        styles.button,
        variantStyles.container,
        { height: buttonHeight },
        fullWidth && styles.fullWidth,
        isDisabled && styles.disabled,
        style,
      ]}
    >
      <ButtonContent />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
  },
  button: {
    borderRadius: SIZES.radiusFull,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SIZES.paddingLarge,
  },
  gradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SIZES.paddingLarge,
  },
  fullWidth: {
    width: '100%',
  },
  contentContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    fontWeight: FONTS.weights.semiBold,
    textAlign: 'center',
  },
  iconLeft: {
    marginRight: SIZES.space2,
  },
  iconRight: {
    marginLeft: SIZES.space2,
  },

  // Primary variant
  primaryButton: {
    backgroundColor: COLORS.primary,
    ...SHADOWS.small,
  },
  primaryButtonText: {
    color: COLORS.white,
  },

  // Secondary variant
  secondaryButton: {
    backgroundColor: COLORS.secondary,
    ...SHADOWS.small,
  },
  secondaryButtonText: {
    color: COLORS.white,
  },

  // Outline variant
  outlineButton: {
    backgroundColor: 'transparent',
    borderWidth: SIZES.borderWidthMedium,
    borderColor: COLORS.primary,
  },
  outlineButtonText: {
    color: COLORS.primary,
  },

  // Ghost variant
  ghostButton: {
    backgroundColor: 'transparent',
  },
  ghostButtonText: {
    color: COLORS.primary,
  },

  // Danger variant
  dangerButton: {
    backgroundColor: COLORS.danger,
    ...SHADOWS.small,
  },
  dangerButtonText: {
    color: COLORS.white,
  },

  // Disabled state
  disabled: {
    backgroundColor: COLORS.gray300,
    opacity: 0.5,
    ...SHADOWS.none,
  },
});

export default Button;