
# LUXOR9 SaaS and Licensing Model

## Tenant model
One organization equals one tenant. Every project, job, usage event, license,
subscription and audit log carries organization_id. Tenant resolved by
subdomain, custom domain, or x-tenant-slug header in middleware.js.

## Plans
Starter 29 USD/month, Pro 99, Studio 299, Enterprise 999 plus custom.
Sell yearly at 10 months price. Sell usage packs for GPU minutes, 4K minutes,
extra seats, extra brands and priority render.

## License types
SaaS: hosted tenant, subscription controls access.
Self-host: client runs Docker worker stack, license key activates machine,
heartbeat every 7 days, 14 day grace, revoke by license status.
White-label: agency tenant, custom domain, own brand, client approver role.
OEM: API embed, usage quota, audit logs, annual contract.

## Roles
Owner, admin, editor, viewer, client_approver.
Permission matrix lives in lib/tenancy.js.

## Billing
Stripe for global and Dubai clients. Razorpay for India.
Checkout metadata must include tenantSlug and plan.
Webhook updates subscriptions table and tenant plan/status.

## Production switch
Demo store is in-memory. Production: set DATABASE_URL, run db/schema.sql,
connect auth provider, set LICENSE_SECRET, Stripe or Razorpay keys,
move lib/store.js reads and writes to Postgres.
