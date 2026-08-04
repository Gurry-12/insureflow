const API_BASE_URL = __DEV__
  ? 'http://localhost:8081/api'
  : 'https://api.insureflow.com';

export default {
  API_BASE_URL,
  API_TIMEOUT: 30000,
  JWT_STORAGE_KEY: '@insureflow_jwt_token',
  USER_STORAGE_KEY: '@insureflow_user_data',
  THEME_STORAGE_KEY: '@insureflow_theme',
  OTP_RESEND_INTERVAL: 60,
  OTP_LENGTH: 6,
  MIN_PASSWORD_LENGTH: 6,
  MAX_PASSWORD_LENGTH: 50,
  PAGINATION_PAGE_SIZE: 10,
  DASHBOARD_RECENT_LIMIT: 5,
  DASHBOARD_CLAIMS_PAGE_SIZE: 100,
};
