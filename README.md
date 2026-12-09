# Vanguard English Academy — redesigned portals

Three portals on one Vercel project: **/student**, **/teacher** (live calendar), **/admin**, plus a landing page at **/** and sign-in at **/login**.

## Demo accounts
All use password `demo123`: `student@demo.com`, `teacher@demo.com`, `admin@demo.com`.

## Run locally
```bash
npm install
npm run dev        # http://localhost:3000
```
Without `DATABASE_URL` the app uses built-in demo data (resets on restart).

## Backend
Vercel serverless functions in `api/`, shared code in `lib/`:

| Endpoint | Who | What |
|---|---|---|
| `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me` | everyone | sign-in with hashed passwords (scrypt) and a signed HttpOnly cookie |
| `GET /api/progress`, `POST /api/progress` | student | progress and server-graded quiz answers |
| `GET /api/sessions` | signed in | live lessons for the user's track (admin sees all) |
| `POST /api/sessions` | teacher, admin | schedule a lesson; teachers only for their assigned track; external https meeting links only |
| `GET /api/students`, `POST /api/students` | admin | list students and enrol new ones (returns a one-time temporary password) |
| `GET /api/stats` | admin | dashboard numbers |

Matches the client's known limitations: no parent login, teachers limited to assigned-course scheduling, external meeting links instead of native video, AI features marked Beta.

## Deploy to Vercel
1. In Vercel, add a Postgres database (Storage → Neon). This sets `DATABASE_URL`.
2. Add `AUTH_SECRET` (any random 32+ character string) in Project → Settings → Environment Variables.
3. Create tables and demo accounts once: `DATABASE_URL=... npm run db:setup`
4. Deploy: `vercel --prod`
