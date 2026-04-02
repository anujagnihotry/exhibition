# API Documentation

## Authentication

- `POST /api/auth/signup`
- `POST /api/auth/login`
- `POST /api/auth/mobile-login/request`
- `POST /api/auth/mobile-login/verify`
- `POST /api/auth/refresh`
- `POST /api/auth/verify-email`
- `POST /api/auth/forgot-password`
- `POST /api/auth/reset-password`
- `GET /api/auth/me`

## Vendors

- `POST /api/vendors`
- `GET /api/vendors`
- `GET /api/vendors/:slug`
- `PATCH /api/vendors/:id`
- `PATCH /api/vendors/:id/status`
- `GET /api/vendors/dashboard/overview`

## Exhibitions

- `POST /api/exhibitions`
- `GET /api/exhibitions`
- `GET /api/exhibitions/:slug`
- `PATCH /api/exhibitions/:id`
- `POST /api/exhibitions/:id/appointments`
- `GET /api/exhibitions/:id/appointments`

## Products

- `POST /api/products`
- `GET /api/products`
- `GET /api/products/:slug`
- `PATCH /api/products/:id`
- `DELETE /api/products/:id`

## Leads

- `POST /api/leads`
- `GET /api/leads`
- `GET /api/leads/export`

## Categories

- `GET /api/categories`
- `POST /api/categories`
- `PATCH /api/categories/:id`

## Analytics

- `POST /api/analytics/events`
- `GET /api/analytics/summary`

## Subscriptions

- `GET /api/subscriptions/plans`
- `POST /api/subscriptions/checkout`
- `POST /api/subscriptions/webhook`

