import apiClient from './apiClient';
import { API_ENDPOINTS } from '../constants';

const ApiService = {
  login: (email, password) => {
    return apiClient.post(API_ENDPOINTS.LOGIN, { email, password });
  },

  register: (userData) => {
    return apiClient.post(API_ENDPOINTS.REGISTER, userData);
  },

  forgotPassword: (email) => {
    return apiClient.post(API_ENDPOINTS.FORGOT_PASSWORD, { email });
  },

  verifyOtp: (email, otp) => {
    return apiClient.post(API_ENDPOINTS.VERIFY_OTP, { email, otp });
  },

  resendOtp: (email) => {
    return apiClient.post(API_ENDPOINTS.RESEND_OTP, { email });
  },

  resetPassword: (email, newPassword) => {
    return apiClient.post(API_ENDPOINTS.RESET_PASSWORD, { email, newPassword });
  },

  getCustomers: (page = 0, size = 10) => {
    return apiClient.get(API_ENDPOINTS.CUSTOMERS, {
      params: { pageNumber: page, pageSize: size },
    });
  },

  getActivePlans: (page = 0, size = 10) => {
    return apiClient.get(API_ENDPOINTS.ACTIVE_PLANS, {
      params: { pageNumber: page, pageSize: size },
    });
  },

  getActiveProducts: (page = 0, size = 10) => {
    return apiClient.get(API_ENDPOINTS.ACTIVE_PRODUCTS, {
      params: { pageNumber: page, pageSize: size },
    });
  },

  getUsers: (page = 0, size = 10) => {
    return apiClient.get(API_ENDPOINTS.USERS, {
      params: { pageNumber: page, pageSize: size },
    });
  },

  getClaims: (page = 0, size = 10) => {
    return apiClient.get(API_ENDPOINTS.CLAIMS, {
      params: { pageNumber: page, pageSize: size },
    });
  },

  getPolicies: (page = 0, size = 10) => {
    return apiClient.get(API_ENDPOINTS.POLICIES, {
      params: { pageNumber: page, pageSize: size },
    });
  },

  getPayments: (page = 0, size = 10) => {
    return apiClient.get(API_ENDPOINTS.PAYMENTS, {
      params: { pageNumber: page, pageSize: size },
    });
  },

  getMyPolicies: (page = 0, size = 10) => {
    return apiClient.get(API_ENDPOINTS.MY_POLICIES, {
      params: { pageNumber: page, pageSize: size },
    });
  },

  getMyClaims: (page = 0, size = 10) => {
    return apiClient.get(API_ENDPOINTS.MY_CLAIMS, {
      params: { pageNumber: page, pageSize: size },
    });
  },

  getMyPayments: (page = 0, size = 10) => {
    return apiClient.get(API_ENDPOINTS.MY_PAYMENTS, {
      params: { pageNumber: page, pageSize: size },
    });
  },
};

export default ApiService;
