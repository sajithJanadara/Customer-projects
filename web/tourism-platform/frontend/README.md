# Serendipity Sri Lanka — Angular Frontend

Production-oriented Angular frontend for the tourism platform.

## Stack

- Angular 21
- TypeScript strict typing
- Standalone components
- Signals
- Reactive Forms
- RxJS
- Tailwind CSS
- REST API
- JWT access token + HttpOnly refresh cookie

## Run

```bash
npm install
npm start
```

The dev server runs at:

```text
http://localhost:4200
```

The Angular proxy forwards `/api` to:

```text
http://localhost:8080
```

## Build

```bash
npm run build
```

Output:

```text
dist/serendipity/browser
```

## Main areas

Public:

- Home
- Destinations
- Destination details
- Tours
- Tour details
- Blog
- Blog details
- About
- Contact/enquiry

Admin:

- Login
- Dashboard
- Tour CRUD + seasonal pricing
- Destination CRUD
- Blog CRUD
- Enquiry management
- Media upload

See:

```text
docs/FRONTEND-DEVELOPMENT.md
```

for the API contract, authentication model and deployment guide.
