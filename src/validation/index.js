import Config from '../constants/Config';

const Validation = {
  email: (value) => {
    if (!value || !value.trim()) {
      return 'Email is required';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value.trim())) {
      return 'Please enter a valid email address';
    }
    return null;
  },

  password: (value) => {
    if (!value) {
      return 'Password is required';
    }
    if (value.length < Config.MIN_PASSWORD_LENGTH) {
      return `Password must be at least ${Config.MIN_PASSWORD_LENGTH} characters`;
    }
    if (value.length > Config.MAX_PASSWORD_LENGTH) {
      return `Password must not exceed ${Config.MAX_PASSWORD_LENGTH} characters`;
    }
    return null;
  },

  confirmPassword: (password, confirmPassword) => {
    if (!confirmPassword) {
      return 'Please confirm your password';
    }
    if (password !== confirmPassword) {
      return 'Passwords do not match';
    }
    return null;
  },

  otp: (value) => {
    if (!value) {
      return 'OTP is required';
    }
    if (value.length !== Config.OTP_LENGTH) {
      return `OTP must be ${Config.OTP_LENGTH} digits`;
    }
    if (!/^\d+$/.test(value)) {
      return 'OTP must contain only numbers';
    }
    return null;
  },

  required: (value, fieldName) => {
    if (!value || (typeof value === 'string' && !value.trim())) {
      return `${fieldName} is required`;
    }
    return null;
  },

  mobileNumber: (value) => {
    if (!value) {
      return 'Mobile number is required';
    }
    const mobileRegex = /^[6-9]\d{9}$/;
    if (!mobileRegex.test(value.replace(/\s/g, ''))) {
      return 'Please enter a valid 10-digit mobile number';
    }
    return null;
  },

  validateLoginForm: (email, password) => {
    const errors = {};
    const emailError = Validation.email(email);
    const passwordError = Validation.password(password);

    if (emailError) errors.email = emailError;
    if (passwordError) errors.password = passwordError;

    return {
      isValid: Object.keys(errors).length === 0,
      errors,
    };
  },

  validateRegisterForm: (fullName, email, mobileNumber, password, confirmPassword) => {
    const errors = {};
    const nameError = Validation.required(fullName, 'Full Name');
    const emailError = Validation.email(email);
    const mobileError = Validation.mobileNumber(mobileNumber);
    const passwordError = Validation.password(password);
    const confirmError = Validation.confirmPassword(password, confirmPassword);

    if (nameError) errors.fullName = nameError;
    if (emailError) errors.email = emailError;
    if (mobileError) errors.mobileNumber = mobileError;
    if (passwordError) errors.password = passwordError;
    if (confirmError) errors.confirmPassword = confirmError;

    return {
      isValid: Object.keys(errors).length === 0,
      errors,
    };
  },

  validateForgotPasswordForm: (email) => {
    const errors = {};
    const emailError = Validation.email(email);
    if (emailError) errors.email = emailError;

    return {
      isValid: Object.keys(errors).length === 0,
      errors,
    };
  },

  validateOtpForm: (otp) => {
    const errors = {};
    const otpError = Validation.otp(otp);
    if (otpError) errors.otp = otpError;

    return {
      isValid: Object.keys(errors).length === 0,
      errors,
    };
  },

  validateResetPasswordForm: (password, confirmPassword) => {
    const errors = {};
    const passwordError = Validation.password(password);
    const confirmError = Validation.confirmPassword(password, confirmPassword);

    if (passwordError) errors.password = passwordError;
    if (confirmError) errors.confirmPassword = confirmError;

    return {
      isValid: Object.keys(errors).length === 0,
      errors,
    };
  },
};

export default Validation;
