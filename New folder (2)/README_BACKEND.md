# Creator's Platform Backend

This backend is a minimal Express implementation matching the Postman collection routes for the Creator's Platform API.

## Available endpoints
- `GET /api/health`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/refresh`
- `GET /api/auth/me`
- `GET /api/creators`
- `POST /api/creators`
- `GET /api/creators/:creatorId`
- `GET /api/content`
- `POST /api/content`
- `GET /api/content/:contentId`
- `PATCH /api/content/:contentId`
- `DELETE /api/content/:contentId`
- `POST /api/subscriptions`
- `GET /api/subscriptions`

## Setup
1. Copy `.env.example` to `.env` and adjust values.
2. Run `npm install`.
3. Run `npm run dev` to start the server.
4. Set Postman `{{baseUrl}}` to `http://localhost:3000`.

## Notes
- The backend uses in-memory storage for users, creators, content, and subscriptions.
- Authentication uses JWT access tokens and refresh tokens.
- This backend is meant for local manual testing and request generation only.
