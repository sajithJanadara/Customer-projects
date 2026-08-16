# API contract

Base URL: `/api/v1`

## Health
`GET /health`

## Auth
`POST /auth/login`
```json
{"email":"admin@example.com","password":"ChangeMe123!"}
```

`POST /auth/refresh` — refresh cookie is HttpOnly.

`POST /auth/logout`

`GET /auth/me`

## Tours
Public:
- `GET /tours?page=1&limit=20&type=Cultural&search=hill`
- `GET /tours/:slug`

Admin:
- `GET /tours/admin`
- `GET /tours/admin/:id`
- `POST /tours/admin`
- `PUT /tours/admin/:id`
- `DELETE /tours/admin/:id`

## Destinations
Public:
- `GET /destinations`
- `GET /destinations/:slug`

Admin:
- `GET /destinations/admin`
- `GET /destinations/admin/:id`
- `POST /destinations/admin`
- `PUT /destinations/admin/:id`
- `DELETE /destinations/admin/:id`

## Blog
Public:
- `GET /blog`
- `GET /blog/:slug`

Admin:
- `GET /blog/admin`
- `GET /blog/admin/:id`
- `POST /blog/admin`
- `PUT /blog/admin/:id`
- `DELETE /blog/admin/:id`

## Enquiries
Public:
- `POST /enquiries`

Admin:
- `GET /enquiries/admin`
- `PATCH /enquiries/admin/:id/status`

## Media
Admin:
- `POST /media/upload` multipart/form-data, field name `file`

The backend validates the file, converts it to WebP with Sharp and returns a `MediaAsset`.

## Dashboard
Admin:
- `GET /admin/dashboard`

Response:
```json
{
  "tours": 0,
  "destinations": 0,
  "blogPosts": 0,
  "enquiries": 0,
  "newEnquiries": 0
}
```
