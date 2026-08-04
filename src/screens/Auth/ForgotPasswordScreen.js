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
import { AppInput, PrimaryButton, SecondaryButton } from '../../components/common';
import { AuthService } from '../../services';
import Validation from '../../validation';

const ForgotPasswordScreen = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const validate = useCallback(() => {
    const { isValid, errors: validationErrors } = Validation.validateForgotPasswordForm(email);
    setErrors(validationErrors);
    return isValid;
  }, [email]);

  const handleSubmit = useCallback(async () => {
    setApiError('');
    setSuccessMessage('');
    if (!validate()) return;

    try {
      setIsLoading(true);
      const response = await AuthService.forgotPassword(email.trim());
      setSuccessMessage(response?.message || 'OTP has been sent to your email.');
      setTimeout(() => {
        navigation.navigate('OtpVerification', { email: email.trim() });
      }, 1500);
    } catch (err) {
      const message = err?.message || 'Failed to send OTP. Please try again.';
      setApiError(message);
    } finally {
      setIsLoading(false);
    }
  }, [email, navigation, validate]);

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
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
              <Icon name="arrow-left" size={24} color={Colors.textPrimary} />
            </TouchableOpacity>
          </View>

          <View style={styles.iconSection}>
            <View style={styles.iconCircle}>
              <Icon name="lock-reset" size={48} color={Colors.primary} />
            </View>
            <Text style={styles.title}>Forgot Password?</Text>
            <Text style={styles.subtitle}>
              Enter your email address and we will send you a one-time password (OTP) to reset your password.
            </Text>
          </View>

          <View style={styles.formSection}>
            {apiError ? (
              <View style={styles.errorBanner}>
                <Icon name="alert-circle" size={20} color={Colors.danger} />
                <Text style={styles.errorBannerText}>{apiError}</Text>
              </View>
            ) : null}

            {successMessage ? (
              <View style={styles.successBanner}>
                <Icon name="check-circle" size={20} color={Colors.success} />
                <Text style={styles.successBannerText}>{successMessage}</Text>
              </View>
            ) : null}

            <AppInput
              label="Email Address"
              value={email}
              onChangeText={(text) => {
                setEmail(text);
                if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                if (apiError) setApiError('');
                if (successMessage) setSuccessMessage('');
              }}
              placeholder="Enter your registered email"
              error={errors.email}
              keyboardType="email-address"
              autoCapitalize="none"
              icon="email-outline"
              required
            />

            <PrimaryButton
              title="Send OTP"
              onPress={handleSubmit}
              loading={isLoading}
              disabled={isLoading}
              style={styles.submitButton}
            />

            <SecondaryButton
              title="Back to Login"
              onPress={() => navigation.goBack()}
              style={styles.backToLoginButton}
            />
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
  },
  iconSection: {
    alignItems: 'center',
    marginBottom: Spacing.huge,
  },
  iconCircle: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: Colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  title: {
    fontSize: Typography.sizes.xxl,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
    marginBottom: Spacing.sm,
  },
  subtitle: {
    fontSize: Typography.sizes.md,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: Spacing.lg,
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
  successBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.successLight,
    padding: Spacing.md,
    borderRadius: BorderRadius.sm,
    marginBottom: Spacing.lg,
  },
  successBannerText: {
    color: Colors.success,
    fontSize: Typography.sizes.md,
    marginLeft: Spacing.sm,
    flex: 1,
  },
  submitButton: {
    marginTop: Spacing.sm,
  },
  backToLoginButton: {
    marginTop: Spacing.lg,
  },
});

export default ForgotPasswordScreen;
