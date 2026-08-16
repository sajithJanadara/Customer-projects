# Production deployment

Recommended single-server deployment for this project:

```text
Internet
   |
 HTTPS / reverse proxy
   |
 Node.js 22
   |---- Angular static files
   |---- /api/v1/*
   |---- /uploads/*
   |
 MongoDB
```

The application is intentionally not split into multiple services. The workload is low transaction volume and content updates are infrequent.

## Build

Build the Angular application into the backend's `public/browser` directory.

Example:

```text
backend/
  public/
    browser/
      index.html
      ...
```

Then:

```bash
npm run build
npm run admin:create
npm start
```

## Environment

Production must use a separate `.env` and strong random JWT secrets.

Do not use:

```text
JWT_ACCESS_SECRET=secret
JWT_REFRESH_SECRET=secret
```

Use at least 32 random characters and use different values for access and refresh.

Recommended:

```text
NODE_ENV=production
PORT=8080
HOST=127.0.0.1
CORS_ALLOWED_ORIGINS=
TRUST_PROXY=true
PUBLIC_BASE_URL=https://your-domain.com
UPLOAD_DIR=/var/www/tourism/uploads
```

If Node is behind an HTTPS reverse proxy, let the proxy terminate TLS and forward requests to Node.

## Upload persistence

Do not put uploads inside an ephemeral container filesystem.

Use a persistent directory such as:

```text
/var/www/tourism/uploads
```

Back it up.

The backend stores:

```text
uploads/
  serendipity-sri-lanka/
    <uuid>.webp
```

## Reverse proxy

The reverse proxy should forward all paths to Node:

```text
/
 /api/v1/*
 /uploads/*
```

Because Angular and the API share the same origin, production CORS can normally be disabled by leaving `CORS_ALLOWED_ORIGINS` empty.

## MongoDB

Use authenticated MongoDB access and backups. Do not expose MongoDB port 27017 publicly.

## Email

Development uses MailHog.

Production should point `SMTP_HOST`, `SMTP_PORT`, credentials and `SMTP_FROM` at the real SMTP provider.

Email delivery is intentionally non-blocking for enquiry creation: a failed email should not lose the enquiry stored in MongoDB.

## Scaling

For this workload, start with one Node process.

If traffic later increases:
- run multiple Node processes behind the reverse proxy
- keep uploads on shared/persistent storage
- keep MongoDB external/persistent
- introduce an email queue only when email volume justifies it

Do not introduce Redis, object storage, queues or microservices before the workload requires them.
