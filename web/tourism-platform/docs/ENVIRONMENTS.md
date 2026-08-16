# Development vs Production Environment

## Development

```text
Angular: localhost:4200
Node API: localhost:8080
MongoDB: Docker localhost:27017
Mail: MailHog localhost:1025
Uploads: ./uploads
```

Development credentials are disposable.

## Production

```text
Public site: https://customer-domain.com
API: https://customer-domain.com/api/v1
Images: https://customer-domain.com/uploads
MongoDB: MongoDB Atlas
Email: transactional email provider
Uploads: persistent VPS/container volume
```

## Environment rules

### Safe in Angular

- public API base URL
- public site URL
- customer identifier
- public feature flags

### Never put in Angular

- JWT secrets
- MongoDB credentials
- SMTP password
- admin password
- private API keys

Anything bundled into Angular is public.

## Production secrets

Use the hosting secret manager or protected `.env` on the server. Do not commit `.env`.

At minimum:

- `MONGODB_URI`
- `JWT_ACCESS_SECRET`
- `JWT_REFRESH_SECRET`
- SMTP credentials
- production CORS origins

Use long random secrets and rotate them according to operational policy.
