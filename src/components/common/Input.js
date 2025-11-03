// components/common/Input.jsx (Pure Component - No Internal State)
import React, { memo } from 'react';
import { 
  View, 
  TextInput, 
  Text, 
  StyleSheet, 
  TouchableOpacity,
} from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS, FONTS } from '../../constants/theme';

const Input = memo(({
  label,
  placeholder,
  value,
  onChangeText,
  secureTextEntry = false,
  showPassword = false, // Parent controls this now
  onTogglePassword, // Parent handles toggle
  error,
  icon,
  keyboardType = 'default',
  autoCapitalize = 'none',
  editable = true,
  multiline = false,
  numberOfLines = 1,
  style,
  containerStyle,
  helperText,
  maxLength,
  variant = 'outlined',
}) => {
  // Get variant style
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
      {/* Static Label */}
      {label ? (
        <Text style={[styles.label, error && styles.labelError]}>
          {label}
        </Text>
      ) : null}

      {/* Input Container */}
      <View style={[styles.inputContainer, getVariantStyle(), error && styles.inputError]}>
        {/* Left Icon */}
        {icon ? (
          <View style={styles.iconContainer}>
            <FontAwesome name={icon} size={20} color={COLORS.gray500} />
          </View>
        ) : null}

        {/* Text Input */}
        <TextInput
          style={[
            styles.input, 
            multiline && styles.multiline, 
            icon && styles.inputWithLeftIcon,
            secureTextEntry && styles.inputWithRightIcon,
            style
          ]}
          placeholder={placeholder}
          placeholderTextColor={COLORS.gray400}
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={secureTextEntry && !showPassword}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          editable={editable}
          multiline={multiline}
          numberOfLines={numberOfLines}
          maxLength={maxLength}
          autoCorrect={false}
          underlineColorAndroid="transparent"
        />

        {/* Character Count */}
        {maxLength && value ? (
          <Text style={styles.charCount}>
            {value.length}/{maxLength}
          </Text>
        ) : null}

        {/* Eye Icon for Password */}
        {secureTextEntry && onTogglePassword ? (
          <TouchableOpacity
            style={styles.eyeIcon}
            onPress={onTogglePassword}
            activeOpacity={0.7}
          >
            <FontAwesome
              name={showPassword ? 'eye' : 'eye-slash'}
              size={20}
              color={COLORS.gray500}
            />
          </TouchableOpacity>
        ) : null}
      </View>

      {/* Helper Text or Error */}
      {(error || helperText) ? (
        <View style={styles.helperContainer}>
          {error ? (
            <FontAwesome 
              name="exclamation-circle" 
              size={14} 
              color={COLORS.danger} 
              style={styles.helperIcon}
            />
          ) : null}
          <Text style={[styles.helperText, error && styles.errorText]}>
            {error || helperText}
          </Text>
        </View>
      ) : null}
    </View>
  );
});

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
  inputError: {
    borderColor: COLORS.danger,
    backgroundColor: COLORS.dangerBg,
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

Input.displayName = 'Input';

export default Input;