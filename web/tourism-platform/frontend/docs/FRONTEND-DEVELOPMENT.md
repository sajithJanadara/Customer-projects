# Serendipity Sri Lanka Frontend

## Architecture

Angular 21 standalone application with:

- Feature-based folders
- Route-level lazy loading
- Signals for local UI state
- Typed reactive forms for admin editors
- Centralised HTTP services
- Functional authentication interceptor
- JWT access token held in memory
- Refresh token expected in an HttpOnly cookie
- Relative `/api/v1` API URL so the same build works behind the Node.js server
- Tailwind CSS
- Separate HTML templates for components

```text
src/app
├── core
│   ├── auth
│   ├── guards
│   ├── interceptors
│   ├── layout
│   └── services
├── features
│   ├── public features
│   └── admin
├── models
└── shared
    ├── components
    ├── directives
    └── models
```

## Development

### 1. Start MongoDB / backend

The frontend expects the backend on:

```text
http://localhost:8080
```

The Angular dev proxy forwards:

```text
/api/*
```

to:

```text
http://localhost:8080/api/*
```

### 2. Install

```bash
npm install
```

### 3. Run

```bash
npm start
```

This is equivalent to:

```bash
ng serve --proxy-config proxy.conf.json
```

Open:

```text
http://localhost:4200
```

## Environment

The frontend intentionally uses a relative API URL:

```ts
apiBaseUrl: '/api/v1'
```

Development uses the Angular proxy.

Production uses the same relative path because Node.js should serve both:

```text
https://your-domain.com/
https://your-domain.com/api/v1/*
```

This avoids CORS between the browser frontend and backend.

## Authentication

Expected backend flow:

```text
POST /api/v1/auth/login
POST /api/v1/auth/refresh
POST /api/v1/auth/logout
GET  /api/v1/auth/me
```

Login returns:

```json
{
  "accessToken": "...",
  "user": {
    "id": "...",
    "email": "...",
    "name": "...",
    "role": "ADMIN"
  }
}
```

The refresh token should be set by the backend as:

```text
HttpOnly
Secure
SameSite=Lax
```

Do not put refresh tokens in localStorage.

## Public API contract

```text
GET /api/v1/tours
GET /api/v1/tours/:slug

GET /api/v1/destinations
GET /api/v1/destinations/:slug

GET /api/v1/blog
GET /api/v1/blog/:slug

POST /api/v1/enquiries
```

List responses are expected to use:

```json
{
  "items": [],
  "total": 0,
  "page": 1,
  "limit": 20
}
```

## Admin API contract

### Tours

```text
GET    /api/v1/tours/admin
GET    /api/v1/tours/admin/:id
POST   /api/v1/tours/admin
PUT    /api/v1/tours/admin/:id
DELETE /api/v1/tours/admin/:id
```

### Destinations

```text
GET    /api/v1/destinations/admin
GET    /api/v1/destinations/admin/:id
POST   /api/v1/destinations/admin
PUT    /api/v1/destinations/admin/:id
DELETE /api/v1/destinations/admin/:id
```

### Blog

```text
GET    /api/v1/blog/admin
GET    /api/v1/blog/admin/:id
POST   /api/v1/blog/admin
PUT    /api/v1/blog/admin/:id
DELETE /api/v1/blog/admin/:id
```

### Enquiries

```text
GET   /api/v1/enquiries/admin
PATCH /api/v1/enquiries/admin/:id/status
```

### Media

```text
POST /api/v1/media/upload
```

Expected response:

```json
{
  "url": "/uploads/tours/example.webp",
  "alt": "Example tour"
}
```

### Dashboard

```text
GET /api/v1/admin/dashboard
```

Expected:

```json
{
  "tours": 12,
  "destinations": 8,
  "blogPosts": 5,
  "enquiries": 43,
  "newEnquiries": 4
}
```

## Production

Build:

```bash
npm run build
```

Angular will generate:

```text
dist/serendipity/browser
```

The Node.js backend should serve that directory as the SPA's static root.

Recommended production routing:

```text
GET /api/*       -> Express API
GET /uploads/*   -> persistent upload directory
GET /assets/*    -> Angular static files
GET /*           -> Angular index.html
```

The SPA fallback must be registered **after** API and upload routes.

## Production security

The frontend assumes:

- HTTPS is terminated at the hosting server/reverse proxy.
- Refresh token is HttpOnly.
- Access token remains in browser memory.
- API and frontend share the same origin.
- Backend validates role/permissions; Angular guards are only UX protection.
- Backend validates all uploaded files independently.
- Never trust client-side file type or size validation.
- Never expose MongoDB credentials or JWT secrets to Angular.

## Important

Angular environment files are not a security boundary.

Anything bundled into Angular JavaScript is public.

Never put:

- MongoDB credentials
- JWT secrets
- SMTP passwords
- private API keys

into `environment.ts`.

Only public configuration belongs there.
