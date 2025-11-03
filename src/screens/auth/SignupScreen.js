// screens/auth/SignupScreen.jsx
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  StatusBar,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { FontAwesome } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS, FONTS, GRADIENTS } from '../../constants/theme';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import useAuthStore from '../../store/useAuthStore';
import {
  validateEmail,
  validatePassword,
  validatePhone,
  validateGSTIN,
  validateName,
} from '../../utils/validations';

const SignupScreen = ({ navigation }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    gstin: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const signup = useAuthStore((state) => state.signup);

  const updateField = (field, value) => {
    setFormData({ ...formData, [field]: value });
    if (errors[field]) {
      setErrors({ ...errors, [field]: null });
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (!validateName(formData.name)) {
      newErrors.name = 'Name must be at least 3 characters';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!validatePhone(formData.phone)) {
      newErrors.phone = 'Phone number must be 10 digits';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.gstin.trim()) {
      newErrors.gstin = 'GSTIN is required';
    } else if (!validateGSTIN(formData.gstin)) {
      newErrors.gstin = 'GSTIN must be 15 characters';
    }

    if (!formData.password.trim()) {
      newErrors.password = 'Password is required';
    } else if (!validatePassword(formData.password)) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    if (!formData.confirmPassword.trim()) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSignup = () => {
    if (!validate()) return;

    setLoading(true);

    setTimeout(() => {
      signup({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        gstin: formData.gstin,
      });
      setLoading(false);
      Alert.alert('Success', 'Registration successful!');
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
          <Text style={styles.headerTitle}>Create Account</Text>
          <Text style={styles.headerSubtitle}>Join us today!</Text>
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
            {/* Name Input */}
            <Input
              label="Full Name"
              placeholder="Enter your full name"
              value={formData.name}
              onChangeText={(text) => updateField('name', text)}
              error={errors.name}
              icon="user"
              variant="outlined"
            />

            {/* Phone Input */}
            <Input
              label="Phone Number"
              placeholder="Enter your phone number"
              value={formData.phone}
              onChangeText={(text) => updateField('phone', text)}
              error={errors.phone}
              icon="phone"
              keyboardType="phone-pad"
              variant="outlined"
              maxLength={10}
            />

            {/* Email Input */}
            <Input
              label="Email Address"
              placeholder="Enter your email"
              value={formData.email}
              onChangeText={(text) => updateField('email', text)}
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
              value={formData.gstin}
              onChangeText={(text) => updateField('gstin', text)}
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
              value={formData.password}
              onChangeText={(text) => updateField('password', text)}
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
              placeholder="Re-enter your password"
              value={formData.confirmPassword}
              onChangeText={(text) => updateField('confirmPassword', text)}
              error={errors.confirmPassword}
              icon="lock"
              secureTextEntry
              showPassword={showConfirmPassword}
              onTogglePassword={() => setShowConfirmPassword(!showConfirmPassword)}
              variant="outlined"
            />

            {/* Signup Button */}
            <Button
              title="Create Account"
              onPress={handleSignup}
              loading={loading}
              gradient={true}
              fullWidth
              icon="user-plus"
              iconPosition="right"
              style={styles.signupButton}
            />

            {/* Login Link */}
            <View style={styles.loginContainer}>
              <Text style={styles.loginText}>Already have an account? </Text>
              <TouchableOpacity
                onPress={() => navigation.navigate('Login')}
                activeOpacity={0.7}
              >
                <Text style={styles.loginLink}>Sign In</Text>
              </TouchableOpacity>
            </View>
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
    paddingBottom: SIZES.space6,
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
  signupButton: {
    marginTop: SIZES.space4,
    marginBottom: SIZES.space6,
  },
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loginText: {
    fontSize: SIZES.base,
    color: COLORS.textSecondary,
  },
  loginLink: {
    fontSize: SIZES.base,
    color: COLORS.primary,
    fontWeight: FONTS.weights.bold,
  },
});

export default SignupScreen;