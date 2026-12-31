
# Auth, Database Persistence, Proof Film v6

## Database
Use Neon or Supabase Postgres. In Vercel, pooled DATABASE_URL is for app queries. Direct DATABASE_URL_UNPOOLED is for migration.

```bash
DATABASE_URL=postgresql://...-pooler.../neondb?sslmode=require
DATABASE_URL_UNPOOLED=postgresql://.../neondb?sslmode=require
npm run db:migrate
```

Without DATABASE_URL, app uses memory demo persistence. With DATABASE_URL, users, sessions, film jobs, connector connections, agent messages, audit logs and proof runs persist in Postgres.

## Auth
Register: POST /api/auth/register
Login: POST /api/auth/login
Me: GET /api/auth/me
Logout: POST /api/auth/logout

Password: scrypt salted hash. Session: random token, sha256 hash in database, httpOnly SameSite=Lax cookie, Secure in production.
Set REQUIRE_AUTH=true to block film job and proof job without login. Authenticated tenant overrides browser tenant.

## Proof film
Run: POST /api/proof/run
Score: POST /api/proof/score

LUXOR9 side creates persisted one-click film job and dispatches WORKER_SERVER_URL when configured.
Higgsfield side executes only when HF_API_KEY_ID and HF_API_KEY_SECRET are set with funded API balance.
Default model path: bytedance/seedance-2.0/text-to-video. Override HF_MODEL_PATH.

No fake winner. Score only after both outputs exist.
