# Execution Flow

## Application Startup

```mermaid
sequenceDiagram
    participant OS as OS
    participant Entry as index.js
    participant App as App.js
    participant Providers as Providers
    participant Nav as RootNavigator
    participant Splash as SplashScreen
    participant Auth as AuthContext
    participant Storage as AsyncStorage

    OS->>Entry: App Launch
    Entry->>App: Register Component
    App->>Providers: Mount Provider Tree
    Providers->>Nav: Mount RootNavigator
    Nav->>Splash: Show Splash Screen
    Splash->>Auth: Check isAuthenticated
    Auth->>Storage: restoreSession()
    Storage-->>Auth: Token + User or null
    Auth-->>Splash: isLoading = false

    alt Token Valid
        Splash->>Nav: Reset to Main (Dashboard)
    else No Token
        Splash->>Nav: Reset to Auth (Login)
    end
```

## Login Complete Flow

```mermaid
sequenceDiagram
    actor User
    participant Login as LoginScreen
    participant Valid as Validation
    participant Hook as useAuth
    participant Svc as AuthService
    participant Api as apiClient
    participant Req as Request Interceptor
    participant BE as Spring Boot
    participant Res as Response Interceptor
    participant Store as Storage
    participant Ctx as AuthContext
    participant Nav as Navigation

    User->>Login: Enter credentials + tap Sign In
    Login->>Valid: validateLoginForm()
    Valid-->>Login: isValid = true

    Login->>Hook: login(email, password)
    Hook->>Svc: login(email, password)
    Svc->>Api: POST /auth/login
    Api->>Req: Add JWT header (if exists)
    Req->>BE: HTTP Request
    BE-->>Res: 200 OK + JWT payload
    Res-->>Api: Response
    Api-->>Svc: { token, userId, role, fullName }

    Svc->>Store: setToken(token)
    Svc->>Store: setUser(userData)
    Svc-->>Hook: authData
    Hook->>Ctx: setUser(authData)
    Hook->>Ctx: isAuthenticated = true
    Hook-->>Login: success
    Login->>Nav: Navigate to Dashboard
```

## API Request Flow

```mermaid
sequenceDiagram
    participant Screen as Screen
    participant Hook as Hook
    participant Svc as Service
    participant Client as apiClient
    participant ReqInt as Request Interceptor
    participant BE as Backend
    participant ResInt as Response Interceptor

    Screen->>Hook: execute()
    Hook->>Svc: API call
    Svc->>Client: HTTP request
    Client->>ReqInt: Intercept request
    ReqInt->>ReqInt: Attach Authorization header
    ReqInt->>BE: Final HTTP request

    alt Success (2xx)
        BE-->>ResInt: Response
        ResInt-->>Client: Pass through
        Client-->>Svc: Response
        Svc-->>Hook: Data
        Hook-->>Screen: Update state
    else 401 Unauthorized
        BE-->>ResInt: 401
        ResInt->>ResInt: Clear storage
        ResInt->>ResInt: Reset navigation to Auth
        ResInt-->>Client: Error
    else Error
        BE-->>ResInt: Error response
        ResInt-->>Client: Processed error
        Client-->>Svc: Error
        Svc-->>Hook: Throw error
        Hook-->>Screen: Show error
    end
```
