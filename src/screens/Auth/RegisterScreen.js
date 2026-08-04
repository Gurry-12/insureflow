import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { Colors } from '../../theme/Colors';
import { Typography, Spacing, BorderRadius } from '../../theme/Layout';

import { AppInput, PasswordInput, PrimaryButton } from '../../components/common';
import { useAuth } from '../../hooks';
import Validation from '../../validation';

const RegisterScreen = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { register } = useAuth();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState('');
  const [apiSuccess, setApiSuccess] = useState('');

  const validate = useCallback(() => {
    const { isValid, errors: validationErrors } = Validation.validateRegisterForm(
      fullName,
      email,
      mobileNumber,
      password,
      confirmPassword
    );
    setErrors(validationErrors);
    return isValid;
  }, [fullName, email, mobileNumber, password, confirmPassword]);

  const handleRegister = useCallback(async () => {
    setApiError('');
    setApiSuccess('');
    if (!validate()) return;

    try {
      setIsLoading(true);
      await register({
        fullName: fullName.trim(),
        email: email.trim(),
        mobileNumber: mobileNumber.trim(),
        password: password,
      });
      setApiSuccess('Account created successfully! Please sign in.');
      setTimeout(() => {
        navigation.goBack();
      }, 2000);
    } catch (err) {
      const message = err?.message || 'Registration failed. Please try again.';
      setApiError(message);
    } finally {
      setIsLoading(false);
    }
  }, [fullName, email, mobileNumber, password, register, validate, navigation]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={[
            styles.scrollContent,
            { paddingTop: insets.top + 20 },
          ]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.headerSection}>
            <Text style={styles.title}>Create Account</Text>
            <Text style={styles.subtitle}>Sign up to get started</Text>
          </View>

          <View style={styles.formSection}>
            {apiError ? (
              <View style={styles.errorBanner}>
                <Icon name="alert-circle" size={20} color={Colors.danger} />
                <Text style={styles.errorBannerText}>{apiError}</Text>
              </View>
            ) : null}
            {apiSuccess ? (
              <View style={[styles.errorBanner, { backgroundColor: Colors.successLight }]}>
                <Icon name="check-circle" size={20} color={Colors.success} />
                <Text style={[styles.errorBannerText, { color: Colors.success }]}>{apiSuccess}</Text>
              </View>
            ) : null}

            <AppInput
              label="Full Name"
              value={fullName}
              onChangeText={(text) => {
                setFullName(text);
                if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: '' }));
                if (apiError) setApiError('');
              }}
              placeholder="Enter your full name"
              error={errors.fullName}
              autoCapitalize="words"
              icon="account-outline"
              required
            />

            <AppInput
              label="Email"
              value={email}
              onChangeText={(text) => {
                setEmail(text);
                if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                if (apiError) setApiError('');
              }}
              placeholder="Enter your email"
              error={errors.email}
              keyboardType="email-address"
              autoCapitalize="none"
              icon="email-outline"
              required
            />

            <AppInput
              label="Mobile Number"
              value={mobileNumber}
              onChangeText={(text) => {
                setMobileNumber(text);
                if (errors.mobileNumber) setErrors((prev) => ({ ...prev, mobileNumber: '' }));
                if (apiError) setApiError('');
              }}
              placeholder="Enter your 10-digit mobile number"
              error={errors.mobileNumber}
              keyboardType="phone-pad"
              icon="phone-outline"
              required
            />

            <PasswordInput
              label="Password"
              value={password}
              onChangeText={(text) => {
                setPassword(text);
                if (errors.password) setErrors((prev) => ({ ...prev, password: '' }));
                if (apiError) setApiError('');
              }}
              placeholder="Enter your password"
              error={errors.password}
              required
            />

            <PasswordInput
              label="Confirm Password"
              value={confirmPassword}
              onChangeText={(text) => {
                setConfirmPassword(text);
                if (errors.confirmPassword) setErrors((prev) => ({ ...prev, confirmPassword: '' }));
                if (apiError) setApiError('');
              }}
              placeholder="Re-enter your password"
              error={errors.confirmPassword}
              required
            />

            <View style={styles.buttonContainer}>
              <PrimaryButton
                title="Sign Up"
                onPress={handleRegister}
                loading={isLoading}
                disabled={isLoading}
              />
            </View>

            <View style={styles.loginContainer}>
              <Text style={styles.loginText}>Already have an account? </Text>
              <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                <Text style={styles.loginLink}>Sign In</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: Spacing.xxl,
    paddingBottom: Spacing.xxxl,
  },
  headerSection: {
    marginBottom: Spacing.xl,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    marginBottom: Spacing.sm,
  },
  title: {
    fontSize: Typography.sizes.display,
    fontWeight: Typography.weights.bold,
    color: Colors.primary,
  },
  subtitle: {
    fontSize: Typography.sizes.lg,
    color: Colors.textSecondary,
    marginTop: Spacing.xs,
  },
  formSection: {
    flex: 1,
  },
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.dangerLight,
    padding: Spacing.md,
    borderRadius: BorderRadius.sm,
    marginBottom: Spacing.lg,
  },
  errorBannerText: {
    color: Colors.danger,
    fontSize: Typography.sizes.md,
    marginLeft: Spacing.sm,
    flex: 1,
  },
  buttonContainer: {
    marginTop: Spacing.lg,
  },
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: Spacing.xl,
  },
  loginText: {
    fontSize: Typography.sizes.md,
    color: Colors.textSecondary,
  },
  loginLink: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.bold,
    color: Colors.primary,
  },
});

export default RegisterScreen;
