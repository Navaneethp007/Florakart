// screens/auth/ForgotPasswordScreen.jsx
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
  StatusBar,
  Platform,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { FontAwesome } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS, FONTS, GRADIENTS } from '../../constants/theme';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import { validatePassword } from '../../utils/validations';

const ForgotPasswordScreen = ({ navigation }) => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const newErrors = {};

    if (!password.trim()) {
      newErrors.password = 'Password is required';
    } else if (!validatePassword(password)) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    if (!confirmPassword.trim()) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChangePassword = () => {
    if (!validate()) return;

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      Alert.alert('Success', 'Password changed successfully!', [
        { text: 'OK', onPress: () => navigation.navigate('Login') },
      ]);
    }, 1000);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />
      
      {/* Header with Gradient */}
      <LinearGradient
        colors={GRADIENTS.primary}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          activeOpacity={0.7}
        >
          <FontAwesome name="arrow-left" size={24} color={COLORS.white} />
        </TouchableOpacity>
        
        <View style={styles.headerContent}>
          <View style={styles.iconWrapper}>
            <FontAwesome name="lock" size={40} color={COLORS.white} />
          </View>
          <Text style={styles.headerTitle}>Reset Password</Text>
          <Text style={styles.headerSubtitle}>
            Create a new secure password
          </Text>
        </View>
      </LinearGradient>

      {/* Form Content */}
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        bounces={false}
      >
        <View style={styles.formCard}>
          <View style={styles.form}>
            {/* Info Box */}
            <View style={styles.infoBox}>
              <FontAwesome name="info-circle" size={20} color={COLORS.info} />
              <Text style={styles.infoText}>
                Your password must be at least 8 characters long and contain letters and numbers.
              </Text>
            </View>

            {/* Password Input */}
            <Input
              label="New Password"
              placeholder="Enter new password"
              value={password}
              onChangeText={setPassword}
              error={errors.password}
              icon="lock"
              secureTextEntry
              showPassword={showPassword}
              onTogglePassword={() => setShowPassword(!showPassword)}
              variant="outlined"
            />

            {/* Confirm Password Input */}
            <Input
              label="Confirm Password"
              placeholder="Re-enter password"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              error={errors.confirmPassword}
              icon="lock"
              secureTextEntry
              showPassword={showConfirmPassword}
              onTogglePassword={() => setShowConfirmPassword(!showConfirmPassword)}
              variant="outlined"
            />

            {/* Change Password Button */}
            <Button
              title="Change Password"
              onPress={handleChangePassword}
              loading={loading}
              gradient={true}
              fullWidth
              icon="check"
              iconPosition="right"
              style={styles.button}
            />

            {/* Back to Login Button */}
            <Button
              title="Back to Login"
              onPress={() => navigation.navigate('Login')}
              variant="outline"
              fullWidth
              icon="arrow-left"
              style={styles.backToLoginButton}
            />
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    paddingTop: Platform.OS === 'ios' ? SIZES.space12 : SIZES.space8,
    paddingBottom: SIZES.space8,
    paddingHorizontal: SIZES.containerPadding,
    borderBottomLeftRadius: SIZES.radiusXXL,
    borderBottomRightRadius: SIZES.radiusXXL,
    ...SHADOWS.large,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: SIZES.radiusFull,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SIZES.space4,
  },
  headerContent: {
    alignItems: 'center',
  },
  iconWrapper: {
    width: 80,
    height: 80,
    borderRadius: SIZES.radiusFull,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SIZES.space4,
  },
  headerTitle: {
    fontSize: SIZES.xxxl,
    fontWeight: FONTS.weights.bold,
    color: COLORS.white,
    marginBottom: SIZES.space2,
  },
  headerSubtitle: {
    fontSize: SIZES.md,
    color: COLORS.white,
    opacity: 0.9,
    textAlign: 'center',
  },
  scrollContent: {
    flexGrow: 1,
    paddingTop: SIZES.space6,
    paddingBottom: SIZES.space8,
  },
  formCard: {
    backgroundColor: COLORS.surface,
    marginHorizontal: SIZES.containerPadding,
    borderRadius: SIZES.radiusXL,
    padding: SIZES.paddingLarge,
    ...SHADOWS.medium,
  },
  form: {
    width: '100%',
  },
  infoBox: {
    flexDirection: 'row',
    backgroundColor: COLORS.infoBg,
    borderRadius: SIZES.radiusMedium,
    padding: SIZES.space4,
    marginBottom: SIZES.space6,
    alignItems: 'flex-start',
  },
  infoText: {
    flex: 1,
    fontSize: SIZES.sm,
    color: COLORS.textSecondary,
    marginLeft: SIZES.space3,
    lineHeight: 20,
  },
  button: {
    marginTop: SIZES.space4,
    marginBottom: SIZES.space4,
  },
  backToLoginButton: {
    marginBottom: SIZES.space2,
  },
});

export default ForgotPasswordScreen;