import { Colors } from './Colors';
import { Typography, Spacing, BorderRadius, Shadows, Layout } from './Layout';

export const LightTheme = {
  dark: false,
  colors: {
    primary: Colors.primary,
    primaryDark: Colors.primaryDark,
    primaryLight: Colors.primaryLight,
    background: Colors.background,
    surface: Colors.surface,
    card: Colors.card,
    text: Colors.textPrimary,
    textSecondary: Colors.textSecondary,
    textTertiary: Colors.textTertiary,
    border: Colors.border,
    divider: Colors.divider,
    notification: Colors.danger,
    error: Colors.danger,
    success: Colors.success,
    warning: Colors.warning,
    info: Colors.info,
    overlay: Colors.overlay,
    skeleton: Colors.skeleton,
  },
  typography: Typography,
  spacing: Spacing,
  borderRadius: BorderRadius,
  shadows: Shadows,
  layout: Layout,
};

export const DarkTheme = {
  dark: true,
  colors: {
    primary: Colors.primary,
    primaryDark: Colors.primaryDark,
    primaryLight: Colors.primaryLight,
    background: Colors.darkBackground,
    surface: Colors.darkSurface,
    card: Colors.darkCard,
    text: Colors.darkTextPrimary,
    textSecondary: Colors.darkTextSecondary,
    textTertiary: Colors.textTertiary,
    border: Colors.darkBorder,
    divider: Colors.darkBorder,
    notification: Colors.danger,
    error: Colors.danger,
    success: Colors.success,
    warning: Colors.warning,
    info: Colors.info,
    overlay: Colors.overlay,
    skeleton: Colors.darkBorder,
  },
  typography: Typography,
  spacing: Spacing,
  borderRadius: BorderRadius,
  shadows: Shadows,
  layout: Layout,
};

export default { LightTheme, DarkTheme };
