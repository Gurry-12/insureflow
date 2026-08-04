import axios from 'axios';
import Config from '../constants/Config';
import Storage from '../storage';
import { HTTP_STATUS } from '../constants';
import { DeviceEventEmitter } from 'react-native';

// Navigation ref is no longer needed here since routing is declarative

const apiClient = axios.create({
  baseURL: Config.API_BASE_URL,
  timeout: Config.API_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

apiClient.interceptors.request.use(
  async (config) => {
    const token = await Storage.getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

apiClient.interceptors.response.use(
  (response) => {
    // Flatten Standard Responses (ApiResponseDTO)
    if (response.data && response.data.success !== undefined) {
      // It's enveloped
      const coreData = response.data.data;
      
      // Normalize Pagination if present
      if (coreData && coreData.content !== undefined && coreData.pageNumber !== undefined) {
        // Return flattened pagination object
        return {
          content: coreData.content,
          pageNumber: coreData.pageNumber,
          totalElements: coreData.totalElements,
          totalPages: coreData.totalPages,
          last: coreData.last,
        };
      }
      
      return coreData; // Return the inner data directly
    }
    return response.data; // Already flat or non-standard
  },
  async (error) => {
    const originalRequest = error.config;

    if (error.response) {
      const { status } = error.response;

      if (status === HTTP_STATUS.UNAUTHORIZED && !originalRequest._retry) {
        originalRequest._retry = true;
        await Storage.clearAuth();
        DeviceEventEmitter.emit('onLogout');
      }

      if (status === HTTP_STATUS.BAD_REQUEST && error.response.data) {
        const errorData = error.response.data;
        // Standardize Error Handling (ValidationErrorResponseDTO)
        if (errorData.fieldErrors) {
          // Flatten field errors into a simpler object: { email: "Invalid email", ... }
          const formattedErrors = {};
          errorData.fieldErrors.forEach(err => {
            formattedErrors[err.field] = err.message;
          });
          return Promise.reject({
            message: errorData.message || 'Validation failed',
            errors: formattedErrors,
          });
        }
        return Promise.reject(errorData);
      }

      return Promise.reject(error.response.data || { message: 'An error occurred' });
    }

    if (error.request) {
      return Promise.reject({
        message: 'Network error. Please check your internet connection.',
        isNetworkError: true,
      });
    }

    if (error.code === 'ECONNABORTED') {
      return Promise.reject({
        message: 'Request timeout. Please try again.',
        isTimeout: true,
      });
    }

    return Promise.reject({
      message: error.message || 'An unexpected error occurred',
    });
  }
);

export default apiClient;
