import AsyncStorage from '@react-native-async-storage/async-storage';
import EncryptedStorage from 'react-native-encrypted-storage';
import { STORAGE_KEYS } from '../constants';

const Storage = {
  setItem: async (key, value) => {
    try {
      const serializedValue = typeof value === 'string' ? value : JSON.stringify(value);
      await AsyncStorage.setItem(key, serializedValue);
      return true;
    } catch (error) {
      console.error(`Storage.setItem error for key "${key}":`, error);
      return false;
    }
  },

  getItem: async (key) => {
    try {
      const value = await AsyncStorage.getItem(key);
      if (value === null) {
        return null;
      }
      try {
        return JSON.parse(value);
      } catch {
        return value;
      }
    } catch (error) {
      console.error(`Storage.getItem error for key "${key}":`, error);
      return null;
    }
  },

  removeItem: async (key) => {
    try {
      await AsyncStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error(`Storage.removeItem error for key "${key}":`, error);
      return false;
    }
  },

  clear: async () => {
    try {
      const keys = await AsyncStorage.getAllKeys();
      const appKeys = keys.filter((key) => key.startsWith('@insureflow'));
      await AsyncStorage.multiRemove(appKeys);
      return true;
    } catch (error) {
      console.error('Storage.clear error:', error);
      return false;
    }
  },

  setToken: async (token) => {
    try {
      await EncryptedStorage.setItem(STORAGE_KEYS.JWT_TOKEN, token);
      return true;
    } catch (error) {
      console.error('Storage.setToken error:', error);
      return false;
    }
  },

  getToken: async () => {
    try {
      return await EncryptedStorage.getItem(STORAGE_KEYS.JWT_TOKEN);
    } catch (error) {
      console.error('Storage.getToken error:', error);
      return null;
    }
  },

  removeToken: async () => {
    try {
      await EncryptedStorage.removeItem(STORAGE_KEYS.JWT_TOKEN);
      return true;
    } catch (error) {
      console.error('Storage.removeToken error:', error);
      return false;
    }
  },

  setUser: async (user) => {
    try {
      await EncryptedStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(user));
      return true;
    } catch (error) {
      console.error('Storage.setUser error:', error);
      return false;
    }
  },

  getUser: async () => {
    try {
      const userStr = await EncryptedStorage.getItem(STORAGE_KEYS.USER_DATA);
      return userStr ? JSON.parse(userStr) : null;
    } catch (error) {
      console.error('Storage.getUser error:', error);
      return null;
    }
  },

  removeUser: async () => {
    try {
      await EncryptedStorage.removeItem(STORAGE_KEYS.USER_DATA);
      return true;
    } catch (error) {
      console.error('Storage.removeUser error:', error);
      return false;
    }
  },

  setTheme: async (theme) => {
    return Storage.setItem(STORAGE_KEYS.THEME, theme);
  },

  getTheme: async () => {
    return Storage.getItem(STORAGE_KEYS.THEME);
  },

  clearAuth: async () => {
    try {
      await EncryptedStorage.removeItem(STORAGE_KEYS.JWT_TOKEN);
      await EncryptedStorage.removeItem(STORAGE_KEYS.USER_DATA);
      return true;
    } catch (error) {
      console.error('Storage.clearAuth error:', error);
      return false;
    }
  },
};

export default Storage;
