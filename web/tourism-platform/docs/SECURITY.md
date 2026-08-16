# Security Guide

## Mandatory

- HTTPS in production
- Helmet
- strict CORS
- request validation
- rate limiting
- Argon2id password hashing
- short-lived access tokens
- secure HttpOnly refresh cookies
- refresh-token rotation
- RBAC
- customer isolation
- secure upload validation
- audit logging
- secret redaction
- no stack traces in API responses

## Trust boundaries

Never trust:

```text
client customerId
client role
client price
client filename
client MIME type
```

Every customer-owned database query must be scoped by `customerId`.

## Authentication

Access token:

- short lifetime
- sent according to the chosen frontend auth architecture

Refresh token:

- HttpOnly
- Secure in production
- SameSite appropriate to the deployment
- rotated/revoked on refresh/logout

Do not store refresh tokens in localStorage.

## Public enquiry endpoint

Protect with:

- rate limiting
- input validation
- honeypot/spam control
- CAPTCHA only if abuse requires it

Email failure must not delete or invalidate a successfully stored enquiry.

## Logging

Never log:

- passwords
- JWTs
- refresh tokens
- SMTP passwords
- database credentials
- sensitive personal data unless operationally required
