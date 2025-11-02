// components/common/Input.jsx (Stable version)
import React, { useState } from 'react';
import { 
  View, 
  TextInput, 
  Text, 
  StyleSheet, 
  TouchableOpacity,
} from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS, FONTS } from '../../constants/theme';

const Input = ({
  label,
  placeholder,
  value,
  onChangeText,
  secureTextEntry = false,
  error,
  icon,
  rightIcon,
  onRightIconPress,
  keyboardType = 'default',
  autoCapitalize = 'none',
  editable = true,
  multiline = false,
  numberOfLines = 1,
  style,
  containerStyle,
  helperText,
  maxLength,
  variant = 'default',
}) => {
  const [isSecure, setIsSecure] = useState(secureTextEntry);
  const [isFocused, setIsFocused] = useState(false);

  const getVariantStyle = () => {
    switch (variant) {
      case 'filled':
        return styles.inputContainerFilled;
      case 'outlined':
        return styles.inputContainerOutlined;
      default:
        return styles.inputContainerDefault;
    }
  };

  return (
    <View style={[styles.container, containerStyle]}>
      {label && (
        <Text style={[styles.label, isFocused && styles.labelFocused, error && styles.labelError]}>
          {label}
        </Text>
      )}

      <View
        style={[
          styles.inputContainer,
          getVariantStyle(),
          isFocused && styles.inputFocused,
          error && styles.inputError,
          !editable && styles.inputDisabled,
        ]}
      >
        {icon && (
          <View style={styles.iconContainer}>
            <FontAwesome 
              name={icon} 
              size={20} 
              color={isFocused ? COLORS.primary : COLORS.gray500} 
            />
          </View>
        )}

        <TextInput
          style={[
            styles.input, 
            multiline && styles.multiline, 
            icon && styles.inputWithLeftIcon,
            (secureTextEntry || rightIcon) && styles.inputWithRightIcon,
            style
          ]}
          placeholder={placeholder}
          placeholderTextColor={COLORS.gray400}
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={isSecure}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          editable={editable}
          multiline={multiline}
          numberOfLines={numberOfLines}
          maxLength={maxLength}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          autoCorrect={false}
          autoComplete="off"
          returnKeyType="done"
        />

        {maxLength && value && (
          <Text style={styles.charCount}>
            {value.length}/{maxLength}
          </Text>
        )}

        {secureTextEntry && (
          <TouchableOpacity
            style={styles.eyeIcon}
            onPress={() => setIsSecure(!isSecure)}
            activeOpacity={0.7}
          >
            <FontAwesome
              name={isSecure ? 'eye-slash' : 'eye'}
              size={20}
              color={COLORS.gray500}
            />
          </TouchableOpacity>
        )}

        {rightIcon && !secureTextEntry && (
          <TouchableOpacity
            style={styles.rightIconContainer}
            onPress={onRightIconPress}
            activeOpacity={0.7}
          >
            <FontAwesome
              name={rightIcon}
              size={20}
              color={COLORS.gray500}
            />
          </TouchableOpacity>
        )}
      </View>

      {(error || helperText) && (
        <View style={styles.helperContainer}>
          {error && (
            <FontAwesome 
              name="exclamation-circle" 
              size={14} 
              color={COLORS.danger} 
              style={styles.helperIcon}
            />
          )}
          <Text style={[styles.helperText, error && styles.errorText]}>
            {error || helperText}
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: SIZES.space6,
  },
  label: {
    fontSize: SIZES.sm,
    fontWeight: FONTS.weights.semiBold,
    color: COLORS.textSecondary,
    marginBottom: SIZES.space2,
    marginLeft: SIZES.space1,
  },
  labelFocused: {
    color: COLORS.primary,
  },
  labelError: {
    color: COLORS.danger,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: SIZES.inputHeight,
    borderRadius: SIZES.radiusMedium,
  },
  inputContainerDefault: {
    backgroundColor: COLORS.surface,
    borderWidth: SIZES.borderWidth,
    borderColor: COLORS.border,
    paddingHorizontal: SIZES.space4,
  },
  inputContainerFilled: {
    backgroundColor: COLORS.gray100,
    borderWidth: 0,
    paddingHorizontal: SIZES.space4,
  },
  inputContainerOutlined: {
    backgroundColor: 'transparent',
    borderWidth: SIZES.borderWidthMedium,
    borderColor: COLORS.border,
    paddingHorizontal: SIZES.space4,
  },
  inputFocused: {
    borderColor: COLORS.primary,
    ...SHADOWS.small,
  },
  inputError: {
    borderColor: COLORS.danger,
    backgroundColor: COLORS.dangerBg,
  },
  inputDisabled: {
    backgroundColor: COLORS.gray100,
    opacity: 0.6,
  },
  input: {
    flex: 1,
    fontSize: SIZES.base,
    color: COLORS.textPrimary,
    paddingVertical: SIZES.space3,
    fontWeight: FONTS.weights.regular,
    outlineStyle: 'none',
  },
  inputWithLeftIcon: {
    paddingLeft: 0,
  },
  inputWithRightIcon: {
    paddingRight: SIZES.space2,
  },
  multiline: {
    minHeight: 100,
    textAlignVertical: 'top',
    paddingTop: SIZES.space3,
  },
  iconContainer: {
    marginRight: SIZES.space3,
    justifyContent: 'center',
    alignItems: 'center',
  },
  eyeIcon: {
    padding: SIZES.space2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rightIconContainer: {
    padding: SIZES.space2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  charCount: {
    fontSize: SIZES.xs,
    color: COLORS.textTertiary,
    marginLeft: SIZES.space2,
  },
  helperContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SIZES.space2,
    paddingHorizontal: SIZES.space4,
  },
  helperIcon: {
    marginRight: SIZES.space1,
  },
  helperText: {
    fontSize: SIZES.sm,
    color: COLORS.textTertiary,
    flex: 1,
  },
  errorText: {
    color: COLORS.danger,
  },
});

export default Input;