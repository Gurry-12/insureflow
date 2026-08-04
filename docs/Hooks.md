# Custom Hooks

## useAuth

Manages authentication state across the application.

```javascript
const { user, isAuthenticated, isLoading, login, logout, updateUser } = useAuth();
```

| Property | Type | Description |
|----------|------|-------------|
| `user` | Object | Current user data (token, userId, role, fullName, email) |
| `isAuthenticated` | Boolean | Whether user is logged in |
| `isLoading` | Boolean | Whether session is being restored |
| `login` | Function | Authenticate user with email/password |
| `logout` | Function | Clear auth state and storage |
| `updateUser` | Function | Update user data in context |

## useApi

Generic hook for API calls with loading/error states.

```javascript
const { data, error, isLoading, execute, reset } = useApi(apiFunction);
```

| Property | Type | Description |
|----------|------|-------------|
| `data` | Any | Response data |
| `error` | String | Error message |
| `isLoading` | Boolean | Loading state |
| `execute` | Function | Trigger API call |
| `reset` | Function | Reset all states |

## useLoading

Manages loading state with message support.

```javascript
const { isLoading, loadingMessage, startLoading, stopLoading, withLoading } = useLoading();
```

| Property | Type | Description |
|----------|------|-------------|
| `isLoading` | Boolean | Loading state |
| `loadingMessage` | String | Current loading message |
| `startLoading` | Function | Start loading with optional message |
| `stopLoading` | Function | Stop loading |
| `withLoading` | Function | Wrap async function with loading state |

## useDashboard

Manages all dashboard data fetching and state.

```javascript
const { stats, claimsStats, recentClaims, recentPolicies, isLoading, error, fetchDashboard, refresh } = useDashboard();
```

| Property | Type | Description |
|----------|------|-------------|
| `stats` | Object | Aggregated metrics (customers, policies, products, users) |
| `claimsStats` | Object | Claims counts (pending, reviewed) |
| `recentClaims` | Array | Last 5 claims |
| `recentPolicies` | Array | Last 5 policies |
| `isLoading` | Boolean | Loading state |
| `error` | String | Error message |
| `fetchDashboard` | Function | Initial dashboard fetch |
| `refresh` | Function | Refresh all dashboard data |

## Hook Flow Diagram

```mermaid
graph LR
    Screen["Screen"] --> Hook["Custom Hook"]
    Hook --> Service["Service Layer"]
    Service --> API["API Client"]
    API --> Backend["Backend"]
    Backend --> API
    API --> Service
    Service --> Hook
    Hook --> Context["Context"]
    Context --> Screen
```
