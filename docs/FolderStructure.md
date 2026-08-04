# Folder Structure

```mermaid
graph TB
    root["insuranceApp/"]
    root --> src["src/"]
    root --> docs["docs/"]
    root --> android["android/"]
    root --> ios["ios/"]

    src --> api["api/"]
    src --> assets["assets/"]
    src --> components["components/"]
    src --> constants["constants/"]
    src --> context["context/"]
    src --> hooks["hooks/"]
    src --> navigation["navigation/"]
    src --> screens["screens/"]
    src --> services["services/"]
    src --> storage["storage/"]
    src --> styles["styles/"]
    src --> theme["theme/"]
    src --> utils["utils/"]
    src --> validation["validation/"]

    api --> apiClient["apiClient.js"]
    api --> apiIndex["index.js"]

    assets --> images["images/"]
    assets --> icons["icons/"]

    components --> common["common/"]
    components --> authCom["auth/"]
    components --> dashCom["dashboard/"]

    common --> PrimaryButton
    common --> SecondaryButton
    common --> AppInput
    common --> PasswordInput
    common --> SearchInput
    common --> LoadingOverlay
    common --> Loader
    common --> Header
    common --> Avatar
    common --> ProfileCard
    common --> StatCard
    common --> DashboardCard
    common --> SectionHeader
    common --> AppModal
    common --> ErrorView
    common --> EmptyState
    common --> ConfirmationDialog

    constants --> Config["Config.js"]
    constants --> Index["index.js"]

    context --> AuthCtx["AuthContext.js"]
    context --> ThemeCtx["ThemeContext.js"]

    hooks --> useAuth
    hooks --> useApi
    hooks --> useLoading
    hooks --> useDashboard

    navigation --> RootNav["RootNavigator.js"]
    navigation --> AuthNav["AuthNavigator.js"]
    navigation --> DashNav["DashboardNavigator.js"]
    navigation --> DrawerNav["DrawerNavigator.js"]

    screens --> Splash["Splash/"]
    screens --> AuthSc["Auth/"]
    screens --> DashSc["Dashboard/"]
    screens --> SettingsSc["Settings/"]

    services --> AuthSvc["AuthService.js"]
    services --> DashSvc["DashboardService.js"]

    theme --> Colors["Colors.js"]
    theme --> Layout["Layout.js"]
    theme --> Index["index.js"]

    style root fill:#f9f9f9,stroke:#333
    style src fill:#e8f4f8,stroke:#1a73e8
```

## File Naming Conventions

| Layer | Convention | Example |
|-------|-----------|---------|
| Screens | PascalCase + Screen | `DashboardScreen.js` |
| Components | PascalCase | `PrimaryButton.js` |
| Hooks | camelCase with `use` prefix | `useAuth.js` |
| Services | PascalCase + Service | `AuthService.js` |
| Context | PascalCase + Context | `AuthContext.js` |
| Navigation | PascalCase + Navigator | `RootNavigator.js` |
| Utils | camelCase | `formatDate.js` |
| Constants | PascalCase | `Config.js` |
