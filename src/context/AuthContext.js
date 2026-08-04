import React, { createContext, useState, useCallback, useEffect } from 'react';
import { DeviceEventEmitter } from 'react-native';
import { AuthService } from '../services';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const restoreSession = useCallback(async () => {
    try {
      setIsLoading(true);
      const [session] = await Promise.all([
        AuthService.restoreSession(),
        new Promise(resolve => setTimeout(resolve, 2000)) // Ensure splash screen shows for at least 2s
      ]);
      if (session) {
        setUser(session);
        setIsAuthenticated(true);
      }
    } catch (error) {
      console.error('Session restore failed:', error);
      setUser(null);
      setIsAuthenticated(false);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    restoreSession();
  }, [restoreSession]);

  const login = useCallback(async (email, password) => {
    const authData = await AuthService.login(email, password);
    setUser(authData);
    setIsAuthenticated(true);
    return authData;
  }, []);

  const register = useCallback(async (userData) => {
    const response = await AuthService.register(userData);
    return response;
  }, []);

  const logout = useCallback(async () => {
    await AuthService.logout();
    setUser(null);
    setIsAuthenticated(false);
  }, []);

  useEffect(() => {
    const subscription = DeviceEventEmitter.addListener('onLogout', () => {
      logout();
    });
    return () => subscription.remove();
  }, [logout]);

  const updateUser = useCallback((userData) => {
    setUser((prev) => ({ ...prev, ...userData }));
  }, []);

  const value = {
    user,
    isAuthenticated,
    isLoading,
    login,
    register,
    logout,
    updateUser,
    restoreSession,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthContext;
