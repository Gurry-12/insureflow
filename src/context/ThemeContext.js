import React, { createContext, useState, useCallback, useEffect } from 'react';
import { useColorScheme } from 'react-native';
import { LightTheme, DarkTheme } from '../theme';
import Storage from '../storage';

export const ThemeContext = createContext(null);

export const ThemeProvider = ({ children }) => {
  const systemColorScheme = useColorScheme();
  const [isDarkMode, setIsDarkMode] = useState(systemColorScheme === 'dark');

  useEffect(() => {
    const loadTheme = async () => {
      const savedTheme = await Storage.getTheme();
      if (savedTheme !== null) {
        setIsDarkMode(savedTheme === 'dark');
      }
    };
    loadTheme();
  }, []);

  const toggleTheme = useCallback(async () => {
    setIsDarkMode((prev) => {
      const newValue = !prev;
      Storage.setTheme(newValue ? 'dark' : 'light');
      return newValue;
    });
  }, []);

  const theme = isDarkMode ? DarkTheme : LightTheme;

  const value = {
    theme,
    isDarkMode,
    toggleTheme,
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export default ThemeContext;
