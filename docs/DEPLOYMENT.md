# Deployment Guide

## Local

1. Start PostgreSQL with `docker compose up -d`.
2. Copy environment files:
   - `.env.example` to `backend/.env`
   - `frontend/.env.example` to `frontend/.env.local`
3. Install dependencies with `npm install`.
4. Run `npm run prisma:generate --workspace backend`.
5. Run `npm run prisma:migrate --workspace backend`.
6. Run `npm run prisma:seed --workspace backend`.
7. Start services:
   - `npm run dev --workspace backend`
   - `npm run dev --workspace frontend`

## Production

### Backend

- Deploy `backend` to Railway, Render, Fly.io, or a Docker-capable host.
- Use managed PostgreSQL.
- Set secrets for JWT, mail, SMS, Cloudinary, and Razorpay.
- Run Prisma generate and migrate during deployment.

### Frontend

- Deploy `frontend` to Vercel.
- Set `NEXT_PUBLIC_API_URL` to the backend base API URL.
- Ensure CORS `APP_URL` matches the deployed frontend domain.

### Recommended Additions

- Add a reverse proxy and TLS termination
- Replace console-based provider stubs with live service credentials
- Add webhook signature verification for Razorpay
- Store uploads in Cloudinary or S3

