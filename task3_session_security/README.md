# Task 3 – Session Security

## Objective
To implement a basic session security system using JWT, HMAC-SHA256, cookie-based authentication, token expiry validation, logout and security headers.

## Technologies Used
- Node.js
- HTTP module
- Crypto module
- JWT structure
- HMAC-SHA256

## Features Implemented

### 1. JWT Authentication
- Generates JWTs with a header, payload and signature.
- Uses HMAC-SHA256 to sign tokens.
- Verifies token signatures before granting access.

### 2. Session Expiry
- Tokens have a five-minute expiry time.
- Expired tokens are rejected.

### 3. Secure Cookie Attributes
The session cookie uses:
- HttpOnly – prevents JavaScript from reading the cookie.
- SameSite=Lax – provides some cross-site request protection.
- Path=/ – makes the cookie available across application routes.
- Max-Age=300 – sets a five-minute cookie lifetime.

Note: Secure is temporarily omitted for local HTTP testing. It must be enabled when using HTTPS.

### 4. Logout and Session Invalidation
- Logout clears the session cookie.
- The token is added to an invalid-token list.
- Invalidated tokens cannot access protected routes.

### 5. Login Rate Limiting
- Limits login requests to five attempts.
- Temporarily blocks further attempts after the limit.

### 6. Security Headers
The application sets:
- X-Content-Type-Options
- X-Frame-Options
- Referrer-Policy
- Content-Security-Policy
- Cache-Control

## Application Routes

| Route | Purpose |
|---|---|
| GET /login | Creates a session |
| GET /profile | Accesses protected profile |
| GET /logout | Invalidates the session |

## Testing Checklist

1. Login returns a successful response.
2. Valid session grants access to the profile.
3. Logout clears the session.
4. Access after logout returns HTTP 401.
5. Unknown routes return HTTP 404.

## Limitations
This is an educational local prototype. Login is simulated rather than protected by real password verification. Tokens and rate-limit data are stored in memory and are lost when the server restarts. Production use requires real authentication, HTTPS, persistent session management and a robust rate limiter.

## Conclusion
The project demonstrates JWT generation and verification, session expiry, cookie-based authentication, logout, login rate limiting and basic HTTP security headers using Node.js built-in modules.