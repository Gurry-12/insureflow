import ApiService from '../api';
import Storage from '../storage';
import { jwtDecode } from 'jwt-decode';

const AuthService = {
  login: async (email, password) => {
    const data = await ApiService.login(email, password);
    
    // The backend might return the token in different fields. Support both:
    const tokenStr = data.token || data.jwt || data.accessToken || data;
    if (typeof tokenStr !== 'string' || !tokenStr) {
      throw new Error('No valid token received from server.');
    }

    const decoded = jwtDecode(tokenStr);

    const authData = {
      token: tokenStr,
      userId: decoded.id || data.userId,
      role: decoded.role || data.role,
      email: decoded.sub || email,
      fullName: decoded.name || data.fullName,
    };

    await Storage.setToken(tokenStr);
    await Storage.setUser(authData);

    return authData;
  },

  register: async (userData) => {
    return await ApiService.register(userData);
  },

  logout: async () => {
    await Storage.clearAuth();
  },

  forgotPassword: async (email) => {
    return await ApiService.forgotPassword(email);
  },

  verifyOtp: async (email, otp) => {
    return await ApiService.verifyOtp(email, otp);
  },

  resendOtp: async (email) => {
    return await ApiService.resendOtp(email);
  },

  resetPassword: async (email, newPassword) => {
    return await ApiService.resetPassword(email, newPassword);
  },

  restoreSession: async () => {
    const token = await Storage.getToken();
    const user = await Storage.getUser();

    if (!token || !user) {
      return null;
    }

    return user;
  },

  isAuthenticated: async () => {
    const token = await Storage.getToken();
    return !!token;
  },
};

export default AuthService;
