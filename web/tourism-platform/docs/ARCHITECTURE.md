# Architecture

## Recommendation

Use a modular monolith for V1.

```text
Angular
   │
   ▼
Node.js + Express
   ├── REST API /api/v1
   ├── Angular static files
   └── /uploads
        │
        └── MongoDB
```

## Module boundaries

Backend modules:

- auth
- customer
- tour
- destination
- blog
- media
- enquiry

Shared infrastructure:

- database
- logging
- errors
- middleware
- security

Controllers handle transport concerns. Application services handle business workflows. Repositories/adapters isolate persistence as the codebase grows.

## Why this is the right V1

Traffic is expected to be modest, content changes are infrequent, and booking is initially an enquiry workflow. Microservices would add operational cost without a corresponding business benefit.

## Scale path

1. Single Node.js instance + local uploads
2. Multiple Node.js instances + object storage + CDN
3. Add Redis/queues only after measured need
4. Split services only when independent scaling or ownership boundaries justify it
