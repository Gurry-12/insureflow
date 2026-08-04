# Navigation

## Navigation Architecture

```mermaid
graph TB
    NC["NavigationContainer"] --> Splash["Splash Stack Navigator"]
    Splash --> SplashScreen["Splash Screen"]
    Splash --> AuthN["Auth Navigator"]
    Splash --> MainN["Main Navigator (Drawer)"]

    AuthN --> Login["Login"]
    AuthN --> ForgotPW["Forgot Password"]
    AuthN --> OTP["OTP Verification"]
    AuthN --> ResetPW["Reset Password"]

    MainN --> Drawer["Drawer Navigator"]
    Drawer --> DashNav["Dashboard Navigator"]
    Drawer --> SettingsScreen["Settings Screen"]

    DashNav --> Dashboard["Dashboard Screen"]

    style Splash fill:#E8F0FE
    style AuthN fill:#E6F4EA
    style MainN fill:#FEF7E0
```

## Navigation Flow

```mermaid
graph LR
    App["App Launch"] --> Splash["Splash Screen"]
    Splash -->|"Token Valid"| Dashboard["Dashboard (Drawer)"]
    Splash -->|"No Token"| Auth["Auth Navigator"]
    Auth -->|"Login Success"| Dashboard
    Auth -->|"Forgot Password"| ForgotPW["Forgot Password"]
    ForgotPW -->|"OTP Sent"| OTP["OTP Verification"]
    OTP -->|"OTP Verified"| ResetPW["Reset Password"]
    ResetPW -->|"Password Reset"| Auth
    Dashboard -->|"Logout"| Auth
```

## Screen Transitions

| From | To | Trigger | Animation |
|------|----|---------|-----------|
| Splash | Auth | No token | Fade |
| Splash | Dashboard | Valid token | Fade |
| Login | Dashboard | Login success | Fade (via Stack Reset) |
| Login | ForgotPassword | Tap link | Slide from right |
| ForgotPassword | OTP | OTP sent | Slide from right |
| OTP | ResetPassword | OTP verified | Slide from right |
| ResetPassword | Auth | Password reset | Fade (via Stack Reset) |
| Dashboard | Settings | Drawer item | Slide from right |
| Settings | Auth | Logout | Fade (via Stack Reset) |

## Protected Routes

The navigation stack resets on authentication state changes, preventing unauthorized access to authenticated screens:

- **Splash Screen** is always the entry point
- **Auth Navigator** is shown when not authenticated
- **Drawer Navigator** is shown when authenticated
- Logout resets the entire navigation stack to Auth
- 401 API responses trigger automatic navigation to Auth
