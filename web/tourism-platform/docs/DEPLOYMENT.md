# Production Deployment Guide

## Recommended starter topology

```text
Domain
  │
  ▼
Cloudflare DNS / WAF / CDN
  │ HTTPS
  ▼
VPS / managed Node hosting
  │
  ▼
Docker container
  ├── Node.js + Express
  ├── Angular production build
  └── /uploads persistent volume
       │
       ▼
MongoDB Atlas
```

If the hosting provider already terminates TLS and proxies traffic to Node.js, do not add Nginx just for the sake of adding it.

For a raw VPS, use Nginx or Caddy as the TLS reverse proxy.

## 1. Server

Use an Ubuntu LTS VPS with Docker.

Expose publicly only:

- 80
- 443
- 22 (preferably restricted to admin IPs)

Do not expose:

- 8080
- 27017

## 2. MongoDB Atlas

Create a production database.

Configure:

- least-privilege application database user
- network access restricted to the application server/network
- automated backups
- monitoring
- alerts

Never use development credentials.

## 3. Build image

From CI:

```bash
docker build -f docker/Dockerfile -t tourism-platform:<git-sha> .
```

Push to a private registry.

Use the Git SHA as the immutable deployment identifier.

Avoid deploying `latest`.

## 4. Server configuration

Create a protected `.env` on the server.

Example:

```env
NODE_ENV=production
PORT=8080
HOST=0.0.0.0

MONGODB_URI=<atlas-uri>
MONGODB_DB_NAME=tourism

JWT_ACCESS_SECRET=<random-secret>
JWT_REFRESH_SECRET=<random-secret>
JWT_ACCESS_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d

UPLOAD_DIR=/app/uploads
MAX_UPLOAD_SIZE_BYTES=10485760
PUBLIC_BASE_URL=https://customer-domain.com
CORS_ALLOWED_ORIGINS=https://customer-domain.com

SMTP_HOST=<provider>
SMTP_PORT=587
SMTP_USERNAME=<username>
SMTP_PASSWORD=<password>
SMTP_FROM=no-reply@customer-domain.com

LOG_LEVEL=info
TRUST_PROXY=true
```

## 5. Persistent uploads

The container must mount:

```text
/app/uploads
```

to persistent storage.

Do not rely on the container filesystem.

## 6. Start

```bash
export TOURISM_IMAGE=registry.example.com/tourism-platform:<git-sha>
docker compose -f docker-compose.prod.yml up -d
```

Check:

```bash
curl http://127.0.0.1:8080/api/v1/health
```

## 7. TLS

Preferred:

```text
Browser
  ↓ HTTPS
Cloudflare / hosting TLS
  ↓
Node.js
```

For a raw VPS:

```text
Browser
  ↓ HTTPS
Nginx/Caddy
  ↓ HTTP localhost:8080
Node.js
```

Use automatic certificate renewal.

## 8. DNS

Point:

```text
customer-domain.com
www.customer-domain.com
```

to the chosen ingress/Cloudflare configuration.

Prefer one canonical domain and redirect the alternate hostname.

## 9. Smoke test

After deployment verify:

- homepage loads
- Angular deep link works
- `/api/v1/health` is healthy
- public tours load
- image URL loads
- admin login works
- enquiry submission works
- admin sees enquiry
- email notification is delivered
- refresh-token flow works
- unauthorized admin endpoints are rejected

## 10. Rollback

Keep the previous image:

```text
tourism-platform:abc123
tourism-platform:91ff20
```

If the new release fails:

```bash
export TOURISM_IMAGE=registry.example.com/tourism-platform:91ff20
docker compose -f docker-compose.prod.yml up -d
```

Then repeat smoke tests.

## 11. CI/CD

Recommended pipeline:

```text
push
 ↓
lint
 ↓
unit/API tests
 ↓
Angular build
 ↓
backend build
 ↓
security scan
 ↓
Docker image
 ↓
staging deploy
 ↓
smoke tests
 ↓
production approval
 ↓
production deploy
```

## 12. Database migration rule

Prefer backward-compatible schema changes.

Do not deploy an application that requires a database field/version that the previous production application cannot tolerate unless rollback has been designed explicitly.
