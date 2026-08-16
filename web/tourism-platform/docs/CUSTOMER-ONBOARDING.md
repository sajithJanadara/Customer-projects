# Customer Onboarding

## Per-customer deployment model

V1 recommendation:

```text
Customer
  ├── separate deployment
  ├── separate MongoDB database
  ├── separate uploads
  └── separate domain
```

This provides simple isolation and support.

## Customer configuration

Configure instead of branching code:

- company name
- logo
- favicon
- theme
- contact details
- WhatsApp
- email
- social links
- currency
- country
- SEO defaults
- hero images
- navigation
- footer

Avoid customer-specific conditionals throughout the codebase.

## Initial onboarding checklist

- [ ] Domain configured
- [ ] HTTPS verified
- [ ] MongoDB Atlas database created
- [ ] Production secrets configured
- [ ] Customer settings populated
- [ ] Logo/favicon uploaded
- [ ] Contact details configured
- [ ] Social links configured
- [ ] Initial destinations loaded
- [ ] Initial tours loaded
- [ ] Seasonal pricing validated
- [ ] Admin users created
- [ ] Email provider configured
- [ ] Backup verified
- [ ] Restore test completed
- [ ] Public smoke test completed
