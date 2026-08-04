# Components

## Component Hierarchy

```mermaid
graph TB
    App["App.js"] --> GestureHandler["GestureHandlerRootView"]
    GestureHandler --> SafeArea["SafeAreaProvider"]
    SafeArea --> ThemeProvider["ThemeProvider"]
    ThemeProvider --> AuthProvider["AuthProvider"]
    AuthProvider --> RootNav["RootNavigator"]

    subgraph Splash["Splash"]
        SS["SplashScreen"]
    end

    subgraph AuthScreens["Auth Screens"]
        LS["LoginScreen"]
        FPS["ForgotPasswordScreen"]
        OVS["OtpVerificationScreen"]
        RPS["ResetPasswordScreen"]
    end

    subgraph MainScreens["Main Screens"]
        DS["DashboardScreen"]
        STS["SettingsScreen"]
    end

    subgraph Reusable["Reusable Components"]
        PB["PrimaryButton"]
        SB["SecondaryButton"]
        AI["AppInput"]
        PI["PasswordInput"]
        SI["SearchInput"]
        LO["LoadingOverlay"]
        LD["Loader"]
        HD["Header"]
        AV["Avatar"]
        PC["ProfileCard"]
        SC["StatCard"]
        DC["DashboardCard"]
        SH["SectionHeader"]
        AM["AppModal"]
        EV["ErrorView"]
        ES["EmptyState"]
        CD["ConfirmationDialog"]
    end

    LS --> AI
    LS --> PI
    LS --> PB
    FPS --> AI
    FPS --> PB
    FPS --> SB
    OVS --> PB
    RPS --> PI
    RPS --> PB
    DS --> PC
    DS --> SC
    DS --> DC
    DS --> SH
    DS --> EV
    DS --> LD
    STS --> AV
    STS --> CD
```

## Component Reference

| Component | Purpose | Props |
|-----------|---------|-------|
| `PrimaryButton` | CTA button | title, onPress, loading, disabled, icon, fullWidth |
| `SecondaryButton` | Outlined button | title, onPress, loading, disabled, fullWidth |
| `AppInput` | Text input with label | label, value, onChangeText, error, icon, required |
| `PasswordInput` | Password input with toggle | label, value, onChangeText, error, required |
| `SearchInput` | Search bar | value, onChangeText, placeholder |
| `LoadingOverlay` | Modal loading | visible, message |
| `Loader` | Inline loading | size, color, style |
| `Header` | Screen header | title, subtitle, leftIcon, rightIcon, onLeftPress |
| `Avatar` | User avatar | name, size |
| `ProfileCard` | User profile display | user |
| `StatCard` | Statistic display | title, value, icon, iconColor, subtitle |
| `DashboardCard` | List item card | title, subtitle, value, icon, onPress, badge |
| `SectionHeader` | Section title | title, actionText, onAction, icon |
| `AppModal` | Modal dialog | visible, onClose, title, children |
| `ErrorView` | Error state | message, onRetry, retryText |
| `EmptyState` | Empty state | title, message, icon, actionButton |
| `ConfirmationDialog` | Confirm dialog | visible, onConfirm, title, message, confirmText |
