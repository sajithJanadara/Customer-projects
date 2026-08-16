# Media Storage and Image Operations

## V1 decision

Store binaries on the application server's persistent filesystem.

MongoDB stores metadata/path only.

Example:

```text
uploads/
├── tours/{tourId}/
├── destinations/{destinationId}/
├── blog/{postId}/
└── branding/
```

## Upload flow

```text
Admin
 ↓
Angular multipart/form-data
 ↓
Express authentication
 ↓
Authorization
 ↓
file validation
 ↓
Sharp processing
 ↓
persistent filesystem
 ↓
MongoDB metadata
```

## Security

Never trust:

- original filename
- extension
- MIME type
- client size
- client path

Generate server-controlled filenames and paths.

Reject files that fail actual image decoding.

Initial maximum upload size: 10 MB, configurable.

## Optimization

Generate responsive variants around:

- 400px
- 800px
- 1200px
- 1600px
- 2000px

Prefer WebP and optionally AVIF.

Use Angular `NgOptimizedImage` for important public images.

## Backup

Back up the complete uploads directory separately from MongoDB.

Suggested starting retention:

- 7 daily
- 4 weekly
- 3 monthly

Adjust to customer requirements.

## Migration to object storage

Move to Cloudflare R2 or S3 when:

- multiple app instances are introduced
- bandwidth becomes significant
- CDN integration is needed
- local disk is unreliable/expensive
- media volume becomes large

The domain-facing media API should depend on a storage abstraction rather than hardcoded filesystem operations.
