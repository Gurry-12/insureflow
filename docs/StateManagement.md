# State Management

## Context Flow

```mermaid
graph TB
    App["App.js"] --> TP["ThemeProvider"]
    TP --> AP["AuthProvider"]
    AP --> Navigation["Navigation"]
    AP --> Screens["Screens"]

    subgraph ThemeContext["ThemeContext"]
        TS["isDarkMode"]
        TT["toggleTheme"]
        TH["theme"]
    end

    subgraph AuthContext["AuthContext"]
        AU["user"]
        AI["isAuthenticated"]
        AL["isLoading"]
        ALG["login"]
        ALO["logout"]
        AU2["updateUser"]
    end

    TP -.-> ThemeContext
    AP -.-> AuthContext
```

## State Flow

```mermaid
graph LR
    UserAction["User Action"] --> Screen["Screen Component"]
    Screen --> Hook["Custom Hook"]
    Hook --> Service["Service"]
    Service --> API["API Client"]
    API --> Response["Backend Response"]
    Response --> Service
    Service --> Hook
    Hook --> Context["Context Update"]
    Context --> ReRender["UI Re-render"]
```

## AuthContext State

```mermaid
stateDiagram-v2
    [*] --> Loading: Initial State
    Loading --> Authenticated: Token found + valid
    Loading --> Unauthenticated: No token
    Unauthenticated --> Loading: Login started
    Authenticated --> Unauthenticated: Logout
    Unauthenticated --> Unauthenticated: Login failed
    Authenticated --> Unauthenticated: 401 received
```

## ThemeContext State

```mermaid
stateDiagram-v2
    [*] --> SystemDefault: App Start
    SystemDefault --> Light: System is light
    SystemDefault --> Dark: System is dark
    Light --> Dark: toggleTheme()
    Dark --> Light: toggleTheme()
    Light --> Light: Persisted as 'light'
    Dark --> Dark: Persisted as 'dark'
```

## Custom Hooks

| Hook | Purpose | State |
|------|---------|-------|
| `useAuth` | Authentication state | user, isAuthenticated, isLoading |
| `useApi` | Generic API call state | data, error, isLoading |
| `useLoading` | Loading state management | isLoading, loadingMessage |
| `useDashboard` | Dashboard data | stats, claimsStats, recentClaims, recentPolicies |
