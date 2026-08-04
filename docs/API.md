# API Documentation

## API Client Architecture

```mermaid
graph TB
    subgraph Request["Request Flow"]
        Service["Service"] --> Client["apiClient (Axios)"]
        Client --> ReqInterceptor["Request Interceptor"]
        ReqInterceptor --> JWT["Inject JWT Token"]
        JWT --> Backend["Spring Boot"]
    end

    subgraph Response["Response Flow"]
        Backend --> ResInterceptor["Response Interceptor"]
        ResInterceptor --> Success{"Status?"}
        Success -->|200/201| ServiceResponse["Return Data"]
        Success -->|401| ClearAuth["Clear Auth + Redirect"]
        Success -->|400| ValidationError["Return Validation Errors"]
        Success -->|500| ServerError["Return Error Message"]
        Success -->|Network| NetworkError["Return Network Error"]
        Success -->|Timeout| TimeoutError["Return Timeout Error"]
    end
```

## Base Configuration

| Setting | Value |
|---------|-------|
| Base URL | `http://10.0.2.2:8080` (dev) |
| Timeout | 30000ms |
| Content-Type | application/json |
| Auth Header | `Authorization: Bearer <token>` |

## Authentication Endpoints

### Login
```
POST /auth/login

Request:
{
  "email": "user@example.com",
  "password": "yourpassword"
}

Response (200):
{
  "token": "jwt_token_string",
  "userId": 1,
  "role": "ROLE_CUSTOMER",
  "fullName": "John Doe"
}
```

### Forgot Password
```
POST /auth/forgot-password

Request:
{
  "email": "user@example.com"
}

Response (200):
{
  "message": "OTP sent to your email"
}
```

### Verify OTP
```
POST /auth/verify-otp

Request:
{
  "email": "user@example.com",
  "otp": "123456"
}

Response (200):
{
  "message": "OTP verified successfully"
}
```

### Resend OTP
```
POST /auth/resend-otp

Request:
{
  "email": "user@example.com"
}

Response (200):
{
  "message": "OTP resent successfully"
}
```

### Reset Password
```
POST /auth/reset-password

Request:
{
  "email": "user@example.com",
  "newPassword": "newsecurepassword"
}

Response (200):
{
  "message": "Password reset successful"
}
```

## Dashboard Endpoints

### Get Customers
```
GET /customers?pageNumber=0&pageSize=1
```

### Get Active Plans
```
GET /plans/active?pageNumber=0&pageSize=1
```

### Get Active Products
```
GET /products/active?pageNumber=0&pageSize=1
```

### Get Users
```
GET /users?pageNumber=0&pageSize=1
```

### Get Claims
```
GET /claims?pageNumber=0&pageSize=100
```

### Get Policies
```
GET /policies?pageNumber=0&pageSize=5
```

## Error Handling

| HTTP Status | Action |
|------------|--------|
| 400 | Return validation errors to form |
| 401 | Clear storage, redirect to Login |
| 403 | Show forbidden message |
| 404 | Show not found message |
| 500 | Show server error message |
| Network Error | Show network error message |
| Timeout | Show timeout message |
