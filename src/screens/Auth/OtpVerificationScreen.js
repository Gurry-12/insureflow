import React, { useState, useCallback, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  TextInput,
  StatusBar,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { Colors } from '../../theme/Colors';
import { Typography, Spacing, BorderRadius } from '../../theme/Layout';
import { PrimaryButton } from '../../components/common';
import { AuthService } from '../../services';
import Config from '../../constants/Config';
import Validation from '../../validation';

const OtpVerificationScreen = ({ route, navigation }) => {
  const insets = useSafeAreaInsets();
  const { email } = route.params || {};

  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState('');
  const [resendTimer, setResendTimer] = useState(Config.OTP_RESEND_INTERVAL);
  const [canResend, setCanResend] = useState(false);
  const inputRefs = useRef([]);

  useEffect(() => {
    if (resendTimer > 0) {
      const interval = setInterval(() => {
        setResendTimer((prev) => {
          if (prev <= 1) {
            setCanResend(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [resendTimer]);

  const handleOtpChange = useCallback((text, index) => {
    if (text.length > 1) {
      text = text.slice(-1);
    }
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);
    setErrors((prev) => ({ ...prev, otp: '' }));
    setApiError('');

    if (text && index < Config.OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  }, [otp]);

  const handleKeyPress = useCallback((e, index) => {
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  }, [otp]);

  const validate = useCallback(() => {
    const otpString = otp.join('');
    const { isValid, errors: validationErrors } = Validation.validateOtpForm(otpString);
    setErrors(validationErrors);
    return isValid;
  }, [otp]);

  const handleVerify = useCallback(async () => {
    setApiError('');
    if (!validate()) return;

    try {
      setIsLoading(true);
      const otpString = otp.join('');
      await AuthService.verifyOtp(email, otpString);
      navigation.navigate('ResetPassword', { email });
    } catch (err) {
      const message = err?.message || 'Invalid OTP. Please try again.';
      setApiError(message);
    } finally {
      setIsLoading(false);
    }
  }, [otp, email, navigation, validate]);

  const handleResendOtp = useCallback(async () => {
    setApiError('');
    try {
      await AuthService.resendOtp(email);
      setResendTimer(Config.OTP_RESEND_INTERVAL);
      setCanResend(false);
    } catch (err) {
      const message = err?.message || 'Failed to resend OTP.';
      setApiError(message);
    }
  }, [email]);

  const formatTimer = useCallback((seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }, []);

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
              <Icon name="shield-lock" size={48} color={Colors.primary} />
            </View>
            <Text style={styles.title}>Verify OTP</Text>
            <Text style={styles.subtitle}>
              Enter the 6-digit code sent to{'\n'}
              <Text style={styles.emailText}>{email}</Text>
            </Text>
          </View>

          <View style={styles.formSection}>
            {apiError ? (
              <View style={styles.errorBanner}>
                <Icon name="alert-circle" size={20} color={Colors.danger} />
                <Text style={styles.errorBannerText}>{apiError}</Text>
              </View>
            ) : null}

            <View style={styles.otpContainer}>
              {otp.map((digit, index) => (
                <TextInput
                  key={index}
                  ref={(ref) => { inputRefs.current[index] = ref; }}
                  style={[
                    styles.otpInput,
                    digit ? styles.otpInputFilled : null,
                    errors.otp ? styles.otpInputError : null,
                  ]}
                  value={digit}
                  onChangeText={(text) => handleOtpChange(text, index)}
                  onKeyPress={(e) => handleKeyPress(e, index)}
                  keyboardType="number-pad"
                  maxLength={1}
                  selectTextOnFocus
                />
              ))}
            </View>
            {errors.otp && <Text style={styles.otpError}>{errors.otp}</Text>}

            <PrimaryButton
              title="Verify OTP"
              onPress={handleVerify}
              loading={isLoading}
              disabled={isLoading}
              style={styles.verifyButton}
            />

            <View style={styles.resendSection}>
              {canResend ? (
                <TouchableOpacity onPress={handleResendOtp}>
                  <Text style={styles.resendText}>Resend OTP</Text>
                </TouchableOpacity>
              ) : (
                <Text style={styles.timerText}>
                  Resend OTP in {formatTimer(resendTimer)}
                </Text>
              )}
            </View>

            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.cancelButton}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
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
  },
  emailText: {
    fontWeight: Typography.weights.semibold,
    color: Colors.textPrimary,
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
    marginBottom: Spacing.xl,
  },
  errorBannerText: {
    color: Colors.danger,
    fontSize: Typography.sizes.md,
    marginLeft: Spacing.sm,
    flex: 1,
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  otpInput: {
    width: 50,
    height: 56,
    borderWidth: 1.5,
    borderColor: Colors.border,
    borderRadius: BorderRadius.sm,
    textAlign: 'center',
    fontSize: Typography.sizes.xxl,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
    backgroundColor: Colors.white,
  },
  otpInputFilled: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primaryLight,
  },
  otpInputError: {
    borderColor: Colors.danger,
  },
  otpError: {
    color: Colors.danger,
    fontSize: Typography.sizes.sm,
    textAlign: 'center',
    marginBottom: Spacing.lg,
  },
  verifyButton: {
    marginTop: Spacing.xl,
  },
  resendSection: {
    alignItems: 'center',
    marginTop: Spacing.xxl,
  },
  resendText: {
    color: Colors.primary,
    fontSize: Typography.sizes.lg,
    fontWeight: Typography.weights.semibold,
  },
  timerText: {
    color: Colors.textTertiary,
    fontSize: Typography.sizes.md,
  },
  cancelButton: {
    alignItems: 'center',
    marginTop: Spacing.xl,
  },
  cancelText: {
    color: Colors.textSecondary,
    fontSize: Typography.sizes.md,
  },
});

export default OtpVerificationScreen;
