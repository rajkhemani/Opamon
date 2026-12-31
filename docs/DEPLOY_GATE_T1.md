# T1 Deploy Gate

Status: ready for live credentials. Not live yet.

Pass requires all:
- Public https URL from recorded commit SHA
- DATABASE_URL pooled Postgres, SSL required
- Migration run twice, idempotent
- REQUIRE_AUTH=true
- ALLOW_DEMO_TOKENS=false
- ALLOW_PUBLIC_REGISTER=false after bootstrap
- BOOTSTRAP_OWNER_EMAIL set
- Strong distinct secrets: AUTH_SECRET, LICENSE_SECRET, CRON_SECRET, WORKER_WEBHOOK_SECRET, HEALTHCHECK_TOKEN
- MCP_TENANT_TOKENS valid JSON, strong non-demo token
- GET /api/health/live returns 200
- GET /api/health/ready with x-health-token returns 200, database ok, persistence postgres
- Register bootstrap owner, login, me, logout, login again
- Redeploy, login still works
- Unauthenticated proof run returns 401
- Unauthenticated cron returns 401
- Proof status honestly reports worker and Higgsfield configured false until T2/T4

Commands:
- npm run env:validate -- t1
- npm run smoke -- https://studio.luxor9.com
- SMOKE_REQUIRE_READY=true npm run deploy:gate -- --write

Claim unlocked after pass: C1 live tested control plane only.
Claim still blocked: Higgsfield break, video quality, zero cost, unlimited dubbing, revenue.
