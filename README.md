# InsureFlow - React Native Mobile Application

Production-ready React Native mobile application for the Insurance Policy Claim Management System.

## Overview

InsureFlow is an enterprise mobile application that consumes the existing Spring Boot REST API backend. It provides authentication, dashboard analytics, claims management, and policy administration capabilities.

## Tech Stack

- **React Native** 0.86.0
- **JavaScript** (no TypeScript)
- **React Navigation** 6.x (Native Stack + Drawer)
- **Axios** for API communication
- **AsyncStorage** for local persistence
- **React Native Vector Icons** for iconography
- **Context API** for state management
- **React Native Gesture Handler + Reanimated**

## Initial Modules

| Module | Features |
|--------|----------|
| Authentication | Login, Forgot Password, OTP Verification, Reset Password, Logout |
| Dashboard | Profile Card, Stats Grid, Claims Summary, Recent Claims, Recent Policies |
| Navigation | Splash Screen, Auth Flow, Drawer Navigation, Settings (placeholder) |

## Getting Started

```bash
# Install dependencies
npm install

# iOS
cd ios && pod install && cd ..

# Run Android
npm run android

# Run iOS
npm run ios

# Start Metro
npm start
```

## Configuration

Edit `src/constants/Config.js` to set your backend API URL:

```javascript
const API_BASE_URL = __DEV__
  ? 'http://10.0.2.2:8080'  // Android emulator localhost
  : 'https://api.insureflow.com';
```

## Project Structure

```
src/
  api/           # Axios client and API definitions
  assets/        # Images, icons
  components/    # Reusable UI components
    common/      # Generic components (18 total)
    auth/        # Auth-specific components
    dashboard/   # Dashboard-specific components
  constants/     # App constants, routes, API endpoints
  context/       # React Context providers
  hooks/         # Custom React hooks
  navigation/    # React Navigation configuration
  screens/       # Screen components
    Auth/        # Login, ForgotPassword, OtpVerification, ResetPassword
    Dashboard/   # DashboardScreen
    Settings/    # SettingsScreen
    Splash/      # SplashScreen
  services/      # Business logic layer
  storage/       # AsyncStorage helpers
  styles/        # Shared styles
  theme/         # Colors, Typography, Layout tokens
  utils/         # Utility functions
  validation/    # Form validation schemas
  App.js         # Root component
```

## Architecture

The application follows Clean Architecture principles:

```
Presentation (Screen) -> Business Logic (Hook) -> Service Layer -> API Client (Axios) -> Backend
```

No screen directly calls Axios. All API communication flows through the service layer.

## Role Support

The architecture supports three roles:
- `ROLE_ADMIN` - Full access
- `ROLE_STAFF` - Limited administrative access
- `ROLE_CUSTOMER` - Self-service access

## Documentation

- [Architecture](docs/Architecture.md)
- [Folder Structure](docs/FolderStructure.md)
- [Authentication](docs/Authentication.md)
- [Navigation](docs/Navigation.md)
- [API Documentation](docs/API.md)
- [State Management](docs/StateManagement.md)
- [Components](docs/Components.md)
- [Hooks](docs/Hooks.md)
- [Dashboard](docs/Dashboard.md)
- [Execution Flow](docs/ExecutionFlow.md)
- [Developer Guide](docs/DeveloperGuide.md)
