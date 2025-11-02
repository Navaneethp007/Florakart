// screens/auth/LoginScreen.jsx
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  Alert,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { FontAwesome } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS, FONTS, GRADIENTS } from '../../constants/theme';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import useAuthStore from '../../store/useAuthStore';
import { validateEmail, validatePassword, validateGSTIN } from '../../utils/validations';

const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [gstin, setGstin] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const login = useAuthStore((state) => state.login);

  const validate = () => {
    const newErrors = {};

    if (!email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!gstin.trim()) {
      newErrors.gstin = 'GSTIN is required';
    } else if (!validateGSTIN(gstin)) {
      newErrors.gstin = 'GSTIN must be 15 characters';
    }

    if (!password.trim()) {
      newErrors.password = 'Password is required';
    } else if (!validatePassword(password)) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    if (!validate()) return;

    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      login({ email, gstin });
      setLoading(false);
      Alert.alert('Success', 'Login successful!');
      navigation.replace('Main');
    }, 1000);
  };

  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />
      
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        {/* Header with Gradient */}
        <LinearGradient
          colors={GRADIENTS.primary}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.header}
        >
          <View style={styles.logoContainer}>
            <View style={styles.iconWrapper}>
              <FontAwesome name="shopping-bag" size={40} color={COLORS.white} />
            </View>
            <Text style={styles.appName}>Florakart</Text>
          </View>
          <Text style={styles.headerTitle}>Welcome Back!</Text>
          <Text style={styles.headerSubtitle}>
            Sign in to continue shopping
          </Text>
        </LinearGradient>

        {/* Form Content */}
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          bounces={false}
        >
          <View style={styles.formCard}>
            <View style={styles.form}>
              {/* Email Input */}
              <Input
                label="Email Address"
                placeholder="Enter your email"
                value={email}
                onChangeText={setEmail}
                error={errors.email}
                icon="envelope"
                keyboardType="email-address"
                autoCapitalize="none"
                variant="outlined"
              />

              {/* GSTIN Input */}
              <Input
                label="GSTIN"
                placeholder="Enter your GSTIN"
                value={gstin}
                onChangeText={setGstin}
                error={errors.gstin}
                icon="file-text"
                autoCapitalize="characters"
                variant="outlined"
                maxLength={15}
              />

              {/* Password Input */}
              <Input
                label="Password"
                placeholder="Enter your password"
                value={password}
                onChangeText={setPassword}
                error={errors.password}
                icon="lock"
                secureTextEntry
                variant="outlined"
              />

              {/* Forgot Password */}
              <TouchableOpacity
                style={styles.forgotButton}
                onPress={() => navigation.navigate('ForgotPassword')}
                activeOpacity={0.7}
              >
                <Text style={styles.forgotText}>Forgot Password?</Text>
              </TouchableOpacity>

              {/* Login Button */}
              <Button
                title="Sign In"
                onPress={handleLogin}
                loading={loading}
                gradient={true}
                fullWidth
                icon="sign-in"
                iconPosition="right"
                style={styles.loginButton}
              />

              {/* Divider */}
              <View style={styles.divider}>
                <View style={styles.dividerLine} />
                <Text style={styles.dividerText}>OR</Text>
                <View style={styles.dividerLine} />
              </View>

              {/* Social Login Buttons */}
              <View style={styles.socialButtons}>
                <TouchableOpacity style={styles.socialButton} activeOpacity={0.8}>
                  <FontAwesome name="google" size={20} color="#DB4437" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.socialButton} activeOpacity={0.8}>
                  <FontAwesome name="facebook" size={20} color="#4267B2" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.socialButton} activeOpacity={0.8}>
                  <FontAwesome name="apple" size={20} color={COLORS.black} />
                </TouchableOpacity>
              </View>

              {/* Sign Up Link */}
              <View style={styles.signupContainer}>
                <Text style={styles.signupText}>Don't have an account? </Text>
                <TouchableOpacity
                  onPress={() => navigation.navigate('Signup')}
                  activeOpacity={0.7}
                >
                  <Text style={styles.signupLink}>Sign Up</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    paddingTop: SIZES.space12,
    paddingBottom: SIZES.space8,
    paddingHorizontal: SIZES.containerPadding,
    borderBottomLeftRadius: SIZES.radiusXXL,
    borderBottomRightRadius: SIZES.radiusXXL,
    ...SHADOWS.large,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: SIZES.space6,
  },
  iconWrapper: {
    width: 80,
    height: 80,
    borderRadius: SIZES.radiusFull,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SIZES.space3,
  },
  appName: {
    fontSize: SIZES.xxxl,
    fontWeight: FONTS.weights.bold,
    color: COLORS.white,
    letterSpacing: 1,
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
  },
  scrollContent: {
    flexGrow: 1,
    paddingTop: SIZES.space6,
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
  forgotButton: {
    alignSelf: 'flex-end',
    marginBottom: SIZES.space6,
    marginTop: -SIZES.space2,
  },
  forgotText: {
    color: COLORS.primary,
    fontSize: SIZES.base,
    fontWeight: FONTS.weights.semiBold,
  },
  loginButton: {
    marginBottom: SIZES.space6,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.space6,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.border,
  },
  dividerText: {
    marginHorizontal: SIZES.space4,
    fontSize: SIZES.sm,
    color: COLORS.textTertiary,
    fontWeight: FONTS.weights.medium,
  },
  socialButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: SIZES.space4,
    marginBottom: SIZES.space6,
  },
  socialButton: {
    width: 56,
    height: 56,
    borderRadius: SIZES.radiusMedium,
    backgroundColor: COLORS.surface,
    borderWidth: SIZES.borderWidth,
    borderColor: COLORS.border,
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.xs,
  },
  signupContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  signupText: {
    fontSize: SIZES.base,
    color: COLORS.textSecondary,
  },
  signupLink: {
    fontSize: SIZES.base,
    color: COLORS.primary,
    fontWeight: FONTS.weights.bold,
  },
});

export default LoginScreen;