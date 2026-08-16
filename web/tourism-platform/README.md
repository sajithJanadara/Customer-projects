# Tourism Management Platform

Reusable, production-oriented tourism CMS and enquiry platform.

Reference implementation: **Serendipity Sri Lanka**

## Architecture

- Angular 21+ standalone frontend
- Node.js + TypeScript + Express modular monolith
- MongoDB + Mongoose
- JWT access token + refresh token
- Argon2id password hashing
- Zod validation
- Sharp image processing
- Local filesystem media storage in V1
- Docker for development and production
- Angular production build served by the Node.js application
- MongoDB Atlas recommended for production
- Cloudflare / hosting TLS recommended

The architecture intentionally avoids microservices, Redis, Kafka, queues, Kubernetes, and object storage until real requirements justify them.

## Repository

```text
tourism-platform/
├── frontend/                 # Angular application
├── backend/                  # Node.js/Express application
├── docker/
│   ├── Dockerfile
│   └── nginx/                # optional reverse-proxy reference
├── docs/
├── scripts/
├── docker-compose.dev.yml
├── docker-compose.prod.yml
├── .env.example
└── .gitignore
```

## Quick development start

Prerequisites:

- Node.js 22 LTS or newer compatible LTS
- npm
- Docker + Docker Compose
- Git

```bash
cp .env.example .env
docker compose -f docker-compose.dev.yml up -d
cd backend && npm install && npm run dev
```

For normal Angular hot reload:

```bash
cd frontend
npm install
npm start
```

The production-like single-server flow is:

```bash
cd frontend
npm run build
```

Then the Angular browser build is copied to `backend/public/browser/` by the packaging script.

## Production model

```text
Internet
  │ HTTPS
  ▼
Cloudflare / Hosting TLS
  ▼
Reverse proxy / hosting ingress
  ▼
Node.js + Express
  ├── Angular SPA
  ├── /api/v1/*
  └── /uploads/*
       │
       ├── MongoDB Atlas
       └── persistent uploads volume
```

See:

- `docs/DEVELOPMENT.md`
- `docs/DEPLOYMENT.md`
- `docs/ARCHITECTURE.md`
- `docs/ENVIRONMENTS.md`
- `docs/MEDIA.md`
- `docs/SECURITY.md`
- `docs/BACKUP-RECOVERY.md`
- `docs/CUSTOMER-ONBOARDING.md`

## Important V1 decisions

1. One deployment per customer is the default commercial model.
2. Local filesystem is used for uploaded images.
3. MongoDB stores image metadata/path, not binaries.
4. Angular is served by Node.js in production.
5. Public and API traffic use one domain.
6. The enquiry workflow is not a real-time booking engine.
7. MongoDB Atlas is preferred for production.
8. Backups cover both MongoDB and `uploads/`.
9. Production releases use immutable Git SHA image tags.
10. Scale only after measurement.
