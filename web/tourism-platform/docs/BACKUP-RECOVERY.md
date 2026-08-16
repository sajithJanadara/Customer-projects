# Backup and Recovery

## What must be backed up

1. MongoDB
2. `uploads/`
3. deployment configuration
4. customer configuration/secrets inventory (not raw secrets in source)

## Initial targets

Recommended starting target:

```text
RPO: 24 hours
RTO: 4 hours
```

Improve these targets if the customer contract requires it.

## Recovery order

1. Provision/verify application host.
2. Restore MongoDB.
3. Restore `uploads/`.
4. Configure production secrets.
5. Deploy known-good application image.
6. Start application.
7. Verify health endpoint.
8. Verify public pages.
9. Verify media.
10. Verify admin.
11. Verify enquiry flow.

## Critical rule

A backup is not proven until a restore has been tested.

Run periodic restoration drills in an isolated environment.

## Local media risk

The largest V1 media risk is host/disk failure. Therefore local filesystem storage must always be paired with automated remote backups.
