# Authentication

## Flow Diagram

```mermaid
graph TB
    Start["App Launch"] --> Splash["Splash Screen"]
    Splash --> CheckStorage["Check AsyncStorage"]
    CheckStorage --> TokenExists{"Token Exists?"}
    TokenExists -->|Yes| ValidateSession["Validate Session"]
    TokenExists -->|No| LoginScreen["Login Screen"]
    ValidateSession --> SessionValid{"Session Valid?"}
    SessionValid -->|Yes| Dashboard["Dashboard"]
    SessionValid -->|No| LoginScreen

    LoginScreen --> EnterCredentials["Enter Email + Password"]
    EnterCredentials --> ClientValidation["Client Validation"]
    ClientValidation --> ValidationPass{"Valid?"}
    ValidationPass -->|No| ShowErrors["Show Errors"]
    ShowErrors --> EnterCredentials
    ValidationPass -->|Yes| AuthAPI["POST /auth/login"]
    AuthAPI --> APIResponse{"Response"}
    APIResponse -->|Success| StoreToken["Store JWT Token"]
    APIResponse -->|401| ShowAuthError["Show Auth Error"]
    APIResponse -->|Network| ShowNetworkError["Show Network Error"]
    ShowAuthError --> LoginScreen
    ShowNetworkError --> LoginScreen
    StoreToken --> StoreUser["Store User Data"]
    StoreUser --> UpdateContext["Update Auth Context"]
    UpdateContext --> NavigateDashboard["Navigate to Dashboard"]
```

## Login Flow

```mermaid
sequenceDiagram
    actor User
    participant Screen as LoginScreen
    participant Hook as useAuth
    participant Service as AuthService
    participant API as apiClient
    participant Backend as Spring Boot
    participant Storage as AsyncStorage

    User->>Screen: Enter email + password
    Screen->>Screen: Client-side validation
    Screen->>Hook: login(email, password)
    Hook->>Service: login(email, password)
    Service->>API: POST /auth/login
    API->>Backend: HTTP Request
    Backend-->>API: JWT Response {token, userId, role, fullName}
    API-->>Service: Response
    Service->>Storage: Store token
    Service->>Storage: Store user data
    Service-->>Hook: Auth data
    Hook-->>Screen: Auth success
    Screen->>Screen: Navigate to Dashboard
```

## Logout Flow

```mermaid
sequenceDiagram
    actor User
    participant Screen as SettingsScreen
    participant Hook as useAuth
    participant Service as AuthService
    participant Storage as AsyncStorage
    participant Nav as Navigation

    User->>Screen: Tap Logout
    Screen->>Screen: Show ConfirmationDialog
    User->>Screen: Confirm Logout
    Screen->>Hook: logout()
    Hook->>Service: logout()
    Service->>Storage: Clear JWT token
    Service->>Storage: Clear user data
    Service-->>Hook: Complete
    Hook-->>Screen: Auth state cleared
    Screen->>Nav: Reset navigation stack
    Nav->>Nav: Navigate to Auth (Login)
```

## Session Restoration

```mermaid
sequenceDiagram
    participant App as App.js
    participant Ctx as AuthContext
    participant Service as AuthService
    participant Storage as AsyncStorage

    App->>Ctx: Mount AuthProvider
    Ctx->>Ctx: isLoading = true
    Ctx->>Service: restoreSession()
    Service->>Storage: getToken()
    Storage-->>Service: Token or null
    alt Token exists
        Service->>Storage: getUser()
        Storage-->>Service: User data
        Service-->>Ctx: User object
        Ctx->>Ctx: isAuthenticated = true
    else No token
        Ctx->>Ctx: isAuthenticated = false
    end
    Ctx->>Ctx: isLoading = false
```

## Token Lifecycle

```mermaid
stateDiagram-v2
    [*] --> NoToken
    NoToken --> StoringToken: Login Success
    StoringToken --> HasToken: Token Saved
    HasToken --> Active: App Active
    Active --> HasToken: API Request (Header Injected)
    HasToken --> NoToken: Logout
    HasToken --> NoToken: 401 Response
    HasToken --> NoToken: Session Expired
    Active --> Validating: App Start
    Validating --> HasToken: Token Valid
    Validating --> NoToken: Token Invalid
```

## Security Measures

| Measure | Implementation |
|---------|---------------|
| JWT Storage | AsyncStorage (keyed under `@insureflow_jwt_token`) |
| Header Injection | Axios request interceptor attaches `Authorization: Bearer <token>` |
| 401 Handling | Response interceptor clears storage and redirects to Login |
| Session Restore | AuthProvider checks token on app startup |
| Stack Reset | Navigation stack is fully reset on logout (no back navigation) |
| No Hardcoded Tokens | All tokens stored and retrieved via Storage layer |
