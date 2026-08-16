# Development

## 1. Environment

Copy:

```text
.env.example -> .env
```

Do not commit `.env`.

## 2. MongoDB + MailHog

```bash
docker compose -f docker-compose.dev.yml up -d
```

MongoDB:
- host: localhost
- port: 27017
- user: tourism
- password: tourism
- database: tourism

MailHog:
- SMTP: localhost:1025
- Web UI: http://localhost:8025

## 3. Install

```bash
npm install
```

## 4. Seed admin

```bash
npm run seed
```

The admin account is controlled by:
- `ADMIN_EMAIL`
- `ADMIN_PASSWORD`
- `ADMIN_NAME`

## 5. Start

```bash
npm run dev
```

API:
`http://localhost:8080/api/v1/health`

Angular dev server can proxy `/api` and `/uploads` to port 8080.

## 6. Production build

```bash
npm run build
npm start
```

For the combined application, build Angular into:

```text
backend/public/browser/
```

Then Node serves Angular and the API from the same origin.

## Files

Development uploads:
```text
backend/uploads/<customerId>/
```

Production uploads must be on persistent disk and backed up.

## Security

- Access token is memory-only in Angular.
- Refresh token is HttpOnly.
- Passwords use Argon2id.
- Admin routes require JWT + role.
- Customer/tenant id is taken from the authenticated user, not trusted from the request.
- Uploaded files are limited to images and converted to WebP.
