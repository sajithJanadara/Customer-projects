# Tourism Platform Backend

Node.js 22 + TypeScript + Express 5 + MongoDB/Mongoose backend for the Angular tourism platform.

## Development

1. Copy `.env.example` to `.env`.
2. Start MongoDB and MailHog.
3. `npm install`
4. `npm run seed`
5. `npm run dev`

Default API: `http://localhost:8080/api/v1`

## API

### Public
- `GET /health`
- `GET /tours`
- `GET /tours/:slug`
- `GET /destinations`
- `GET /destinations/:slug`
- `GET /blog`
- `GET /blog/:slug`
- `POST /enquiries`

### Authentication
- `POST /auth/login`
- `POST /auth/refresh`
- `POST /auth/logout`
- `GET /auth/me`

### Admin
- `GET /tours/admin`
- `GET /tours/admin/:id`
- `POST /tours/admin`
- `PUT /tours/admin/:id`
- `DELETE /tours/admin/:id`
- equivalent CRUD for `/destinations/admin` and `/blog/admin`
- `GET /enquiries/admin`
- `PATCH /enquiries/admin/:id/status`
- `POST /media/upload`
- `GET /admin/dashboard/summary`

## Production

Build Angular into `public/browser`, then:

```bash
npm run build
npm start
```

Node serves both the Angular SPA and `/api/v1/*` from the same origin.

## Storage

Uploaded images are stored on the server filesystem under:

```text
uploads/<customerId>/
```

Images are converted to WebP with Sharp.

For this low-volume tourism workload, local persistent filesystem storage is intentionally simple. Use persistent disk/backups in production; do not use ephemeral container storage.
