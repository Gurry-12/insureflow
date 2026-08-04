export const ROLES = {
  ADMIN: 'ROLE_ADMIN',
  CUSTOMER: 'ROLE_CUSTOMER',
  STAFF: 'ROLE_INTERNAL_STAFF',
};

export const ROLE_LABELS = {
  [ROLES.ADMIN]: 'Administrator',
  [ROLES.CUSTOMER]: 'Customer',
  [ROLES.STAFF]: 'Internal Staff',
};

export const ROLE_DASHBOARD_ACCESS = {
  [ROLES.ADMIN]: ['policies', 'claims', 'customers', 'products', 'users', 'staff'],
  [ROLES.STAFF]: ['policies', 'claims', 'customers', 'products'],
  [ROLES.CUSTOMER]: ['policies', 'claims'],
};

export const CLAIM_STATUS = {
  SUBMITTED: 'SUBMITTED',
  UNDER_REVIEW: 'UNDER_REVIEW',
  APPROVED: 'APPROVED',
  REJECTED: 'REJECTED',
  REVIEWED: 'REVIEWED',
};

export const CLAIM_STATUS_COLORS = {
  [CLAIM_STATUS.SUBMITTED]: '#1A73E8',
  [CLAIM_STATUS.UNDER_REVIEW]: '#E37400',
  [CLAIM_STATUS.APPROVED]: '#0D904F',
  [CLAIM_STATUS.REJECTED]: '#D93025',
  [CLAIM_STATUS.REVIEWED]: '#5F6368',
};

export const ROUTES = {
  SPLASH: 'Splash',
  LOGIN: 'Login',
  FORGOT_PASSWORD: 'ForgotPassword',
  OTP_VERIFICATION: 'OtpVerification',
  RESET_PASSWORD: 'ResetPassword',
  DASHBOARD: 'Dashboard',
  SETTINGS: 'Settings',
  MAIN: 'Main',
  AUTH: 'Auth',
  REGISTER: 'Register',
  PROFILE: 'Profile',
};

export const API_ENDPOINTS = {
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',
  FORGOT_PASSWORD: '/auth/forgot-password',
  VERIFY_OTP: '/auth/verify-otp',
  RESEND_OTP: '/auth/resend-otp',
  RESET_PASSWORD: '/auth/reset-password',
  CUSTOMERS: '/customers',
  ACTIVE_PLANS: '/plans/active',
  ACTIVE_PRODUCTS: '/products/active',
  USERS: '/users',
  CLAIMS: '/claims',
  POLICIES: '/policies',
  PAYMENTS: '/payments',
  MY_POLICIES: '/policies/my-policies',
  MY_CLAIMS: '/claims/my-claims',
  MY_PAYMENTS: '/payments/my-payments',
};

export const STORAGE_KEYS = {
  JWT_TOKEN: '@insureflow_jwt_token',
  USER_DATA: '@insureflow_user_data',
  THEME: '@insureflow_theme',
};

export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  INTERNAL_SERVER_ERROR: 500,
};

export default {
  ROLES,
  ROLE_LABELS,
  ROLE_DASHBOARD_ACCESS,
  CLAIM_STATUS,
  CLAIM_STATUS_COLORS,
  ROUTES,
  API_ENDPOINTS,
  STORAGE_KEYS,
  HTTP_STATUS,
};
