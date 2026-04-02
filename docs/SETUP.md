# Setup Guide

## Required Environment Variables

- Database: `DATABASE_URL`, `DIRECT_URL`
- JWT: `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`
- Frontend: `NEXT_PUBLIC_API_URL`
- Email: SMTP or SendGrid credentials
- SMS: Twilio or MSG91 credentials
- File storage: Cloudinary or S3 credentials
- Payments: Razorpay credentials

## Seed Credentials

- Admin: `admin@exhibition.local` / `Admin@123`
- Vendor: `vendor@exhibition.local` / `Vendor@123`

## Notes

- Vendor creation expects a user with role `VENDOR`.
- Admin approval is required before vendor listings should be publicly featured.
- OTP, email, upload, and payment services are implemented through service adapters so real providers can be enabled without changing route contracts.
