# Development Guide

## 1. Prerequisites

Install:

- Node.js 22 LTS+
- npm
- Docker Desktop / Docker Engine
- Git
- VS Code or IntelliJ

## 2. Clone and configure

```bash
git clone <repository>
cd tourism-platform
cp .env.example .env
```

For Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Never put production secrets into source control.

## 3. Start infrastructure

```bash
docker compose -f docker-compose.dev.yml up -d
```

Services:

- MongoDB: `localhost:27017`
- MailHog SMTP: `localhost:1025`
- MailHog UI: `http://localhost:8025`

## 4. Backend

```bash
cd backend
npm install
npm run dev
```

Backend:

`http://localhost:8080`

Health:

`http://localhost:8080/api/v1/health`

## 5. Frontend hot reload

In another terminal:

```bash
cd frontend
npm install
npm start
```

Angular dev server:

`http://localhost:4200`

For normal feature development, this is preferred because it provides fast rebuild/HMR.

## 6. Production-like single Node process

Build Angular:

```bash
cd frontend
npm run build
```

Copy the browser build:

```bash
cd ..
bash scripts/package-angular.sh
```

Build backend:

```bash
cd backend
npm run build
npm start
```

The Node process serves Angular + API + uploads.

## 7. Development image storage

Use:

```text
./uploads/
```

Never put uploaded images under Angular `src/assets`.

The directory is ignored by Git.

## 8. Seed data

```bash
cd backend
npm run seed
```

Add a real seed implementation before handing the project to a customer.

## 9. Quality gates

Before committing:

```bash
cd backend
npm run build
npm test
```

```bash
cd frontend
npm run build
```

Add lint/test commands as the implementation expands.

## 10. Typical workflow

1. Start MongoDB + MailHog.
2. Start backend.
3. Start Angular dev server.
4. Implement feature in its module.
5. Add backend validation and authorization.
6. Add tests for business rules.
7. Verify the public UI.
8. Run production build.
9. Test the Node-served Angular application before release.
