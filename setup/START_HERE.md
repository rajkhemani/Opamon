# LUXOR9 One-Time Setup Kit

Goal: tap auth links, paste keys once, push env, migrate database, register owner, run proof film. After this, system is controlled by you and scalable by tenant, worker, connector and version.

## Fast path

1. Push this kit to private GitHub repo: https://github.com/new
2. Import repo in Vercel: https://vercel.com/new
3. Open deployed app `/setup`
4. Tap each auth link in order
5. Paste keys into wizard
6. Generate owner secrets
7. Push env to Vercel from wizard, or download `.env.local`
8. Redeploy Vercel
9. Run database migration: `npm run db:migrate`
10. Register owner in dashboard
11. Connect one Composio connector
12. Run Higgsfield vs LUXOR9 proof film
13. Clear local secrets in wizard

## Auth tap order

1. GitHub: https://github.com/login then https://github.com/new
2. Vercel: https://vercel.com/login then https://vercel.com/new
3. Vercel token: https://vercel.com/account/tokens
4. Neon: https://console.neon.tech/
5. Composio: https://platform.composio.dev/ then auth configs https://platform.composio.dev?next_page=%2Fauth-configs
6. Worker cloud: https://cloud.oracle.com/ or https://dash.cloudflare.com/
7. Higgsfield API: https://open.higgsfield.ai/api-keys
8. Stripe: https://dashboard.stripe.com/apikeys
9. Domain DNS: Vercel project domains or https://dash.cloudflare.com/

## Neon copy rule

- `DATABASE_URL`: pooled connection, host contains `-pooler`
- `DATABASE_URL_UNPOOLED`: direct connection, pooling off, used for migration

## Lockdown rule

Production must have:

```bash
REQUIRE_AUTH=true
ALLOW_DEMO_TOKENS=false
```

## Control after setup

- Tenants: organization, membership, plan, license
- Auth: owner register, role based access, database sessions
- Connectors: Composio connected account per tenant
- MCP: owner token, tenant tokens, scopes, revoke by rotating env or database token
- Workers: add GPU nodes behind worker queue
- Versions: GitHub tags, film timeline snapshots, rollback
- Revenue: Stripe plan, quota, license, usage events
- Publish: human approval gate before connector execution

## Scale playbook

- More clients: create tenant, invite owner, connect their apps, issue MCP token
- More renders: add worker nodes, split queues by tenant priority
- More models: add model registry route, benchmark with proof scorecard
- More countries: tenant domain, language voice pack, regional worker
- Enterprise: self-host license, private worker, custom domain, audit export
