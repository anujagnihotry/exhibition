# Architecture

## High-Level Design

- Next.js frontend consumes the Express REST API.
- Prisma manages PostgreSQL access for all business entities.
- RBAC is enforced by JWT middleware and route guards.
- Background-capable service abstractions handle email, OTP, uploads, and payments.
- Analytics are stored as events for booth visits, product views, and leads.

## Core Domain Modules

- Auth: signup, login, verification, reset password, OTP login, token refresh
- Vendors: brand onboarding, approval workflow, profiles, dashboards
- Exhibitions: booth creation, theming, featured products, media, inquiries, bookings
- Products: catalog, search, filters, tags, media, CTA settings
- Leads: inquiry storage, export, notifications
- Admin: moderation, approvals, featuring, analytics summaries
- Subscriptions: free/premium plans, upgrades, Razorpay order creation
- Analytics: event ingestion and vendor/admin summaries

## Folder Structure

```text
/
  frontend/
  backend/
  shared/
  docs/
```

## API Shape

- `/api/auth/*`
- `/api/vendors/*`
- `/api/exhibitions/*`
- `/api/products/*`
- `/api/categories/*`
- `/api/leads/*`
- `/api/analytics/*`
- `/api/subscriptions/*`
- `/api/admin/*`

## Security Controls

- Zod input validation
- Helmet, CORS, rate limiting
- Password hashing with bcrypt
- OTP expiry enforcement
- Refresh token persistence and rotation
- Role checks for protected routes

