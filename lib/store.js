
import { TENANTS } from "./tenancy.js";

// Demo in-memory store. Replace with Neon or Supabase using db/schema.sql.
globalThis.__luxorTenants = globalThis.__luxorTenants || [...TENANTS];
globalThis.__luxorUsage = globalThis.__luxorUsage || [];
globalThis.__luxorLicenses = globalThis.__luxorLicenses || [];

export function listTenants() { return globalThis.__luxorTenants; }
export function getTenant(idOrSlug) { return globalThis.__luxorTenants.find((t) => t.id === idOrSlug || t.slug === idOrSlug); }
export function createTenant(input) {
  const slug = String(input.slug || input.name || "tenant").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const tenant = { id: "tenant_" + slug.replace(/-/g, "_"), slug, name: input.name || slug, plan: input.plan || "starter", status: "trial", licenseType: input.licenseType || "saas", seatsUsed: 1, brandsUsed: 1, rendersUsed: 0, fourKUsed: 0, gpuUsed: 0, customDomain: input.customDomain || slug + ".luxor9.com" };
  globalThis.__luxorTenants.push(tenant);
  return tenant;
}
export function recordUsage(event) { globalThis.__luxorUsage.push({ ...event, createdAt: new Date().toISOString() }); return event; }
export function listUsage(tenantId) { return globalThis.__luxorUsage.filter((e) => !tenantId || e.tenantId === tenantId); }
