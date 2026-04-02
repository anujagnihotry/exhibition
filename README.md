# Virtual Exhibition Platform

Production-oriented monorepo for a multi-vendor virtual exhibition platform.

## Stack

- Frontend: Next.js 15, React, Tailwind CSS, TypeScript
- Backend: Express, TypeScript, Prisma, PostgreSQL
- Auth: JWT access/refresh tokens, email verification, mobile OTP, password reset OTP
- Services: Nodemailer, Twilio/MSG91-ready abstractions, Cloudinary-ready upload abstraction, Razorpay-ready subscription checkout

## Architecture Summary

- `frontend`: public website, auth flows, vendor dashboard, admin panel, exhibition booth experience
- `backend`: REST API, RBAC, auth, vendor/product/exhibition/lead/analytics modules
- `shared`: common types and constants used across services
- `docs`: API, architecture, deployment, and environment guidance

## User Flows

1. Visitor browses booths, products, categories, and featured brands.
2. Visitor signs up or logs in via email/password or mobile OTP.
3. Vendor submits brand profile and waits for admin approval.
4. Approved vendor creates booth, products, catalogs, and bookings.
5. Visitor sends inquiries, books appointments, and chats live.
6. Admin moderates vendors, products, categories, featured listings, and analytics.
7. Vendor upgrades subscription via Razorpay-backed checkout flow.

## Quick Start

1. Copy `.env.example` to `backend/.env` and `frontend/.env.local`.
2. Install dependencies with `npm install`.
3. Run Prisma migrations from `backend`.
4. Start backend and frontend in separate terminals, or use root `npm run dev`.

## Repository Setup

```bash
git init
git add .
git commit -m "Initial commit - Virtual Exhibition Platform"
git remote add origin https://github.com/anujagnihotry/exhibition.git
git push -u origin main
```

## Deliverables

- REST API with modular services
- Prisma schema for required entities and relationships
- Responsive Next.js UI
- Testing baseline for auth and core utilities
- Deployment docs for frontend and backend

