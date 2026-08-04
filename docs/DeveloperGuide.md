# Developer Guide

## Prerequisites

- Node.js >= 22.11.0
- React Native CLI
- Android Studio (for Android development)
- Xcode (for iOS development)
- Backend API running

## Setup

```bash
# Clone the repository
git clone <repository-url>
cd insuranceApp

# Install dependencies
npm install

# For iOS
cd ios && pod install && cd ..
```

## Running the App

```bash
# Start Metro bundler
npm start

# Run on Android
npm run android

# Run on iOS
npm run ios

# Run tests
npm test

# Lint
npm run lint
```

## Configuration

### Backend URL

Edit `src/constants/Config.js`:

```javascript
const API_BASE_URL = __DEV__
  ? 'http://10.0.2.2:8080'   // Android emulator
  : 'https://api.insureflow.com';  // Production
```

### iOS Network Security

For iOS, add an exception in `ios/InsureFlow/Info.plist` to allow HTTP connections in development:

```xml
<key>NSAppTransportSecurity</key>
<dict>
  <key>NSAllowsLocalNetworking</key>
  <true/>
</dict>
```

## Architecture Conventions

### File Naming
- Screens: `PascalCaseScreen.js`
- Components: `PascalCase.js`
- Hooks: `useCamelCase.js`
- Services: `PascalCaseService.js`
- Constants: `PascalCase.js`

### Code Rules
1. **No TypeScript** - Only `.js` and `.jsx` files
2. **No direct Axios calls** from screens - always use service layer
3. **No hardcoded values** - use constants
4. **No dead code** - remove unused imports and functions
5. **No magic strings** - use constants
6. **Centralized validation** - use the `validation` module

### Adding New Screens

1. Create screen in `src/screens/<Module>/`
2. Export from module index
3. Add to appropriate navigator
4. Add route constant to `src/constants/index.js`

### Adding New API Endpoints

1. Add endpoint to `src/constants/index.js` (`API_ENDPOINTS`)
2. Add API method to `src/api/index.js`
3. Add service method to appropriate service in `src/services/`
4. Consume service in custom hook or screen

### Adding New Components

1. Create in `src/components/common/`
2. Export from `src/components/common/index.js`
3. Follow existing patterns for props and styling

## Testing

```bash
# Run all tests
npm test

# Run specific test file
npm test -- LoginScreen.test.js
```

## Building

### Android Release

```bash
cd android
./gradlew assembleRelease
```

### iOS Release

Open Xcode and use the Archive workflow.

## Common Issues

### Android can't connect to localhost
Use `10.0.2.2` instead of `localhost` for the emulator.

### iOS network requests failing
Add `NSAllowsLocalNetworking` to Info.plist.

### Vector Icons not showing
Run `cd android && ./gradlew clean` and rebuild.
