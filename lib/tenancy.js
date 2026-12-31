
import { getPlan } from "./plans.js";

export const ROLES = ["owner", "admin", "editor", "viewer", "client_approver"];

export const PERMISSIONS = {
  owner: ["tenant:manage", "billing:manage", "license:manage", "team:manage", "project:create", "job:create", "job:approve", "render:4k", "api:use"],
  admin: ["team:manage", "project:create", "job:create", "job:approve", "render:4k", "api:use"],
  editor: ["project:create", "job:create", "render:4k"],
  viewer: ["project:view"],
  client_approver: ["project:view", "job:approve"]
};

export const TENANTS = [
  { id: "tenant_luxor9", slug: "luxor9", name: "LUXOR9 Internal", plan: "studio", status: "active", licenseType: "saas", seatsUsed: 3, brandsUsed: 1, rendersUsed: 184, fourKUsed: 96, gpuUsed: 740, customDomain: "studio.luxor9.com" },
  { id: "tenant_agency_demo", slug: "agency-demo", name: "Agency Demo Client", plan: "pro", status: "trial", licenseType: "white_label", seatsUsed: 4, brandsUsed: 2, rendersUsed: 211, fourKUsed: 88, gpuUsed: 410, customDomain: "video.agencydemo.com" },
  { id: "tenant_enterprise_demo", slug: "enterprise-demo", name: "Enterprise Demo", plan: "enterprise", status: "active", licenseType: "self_host", seatsUsed: 22, brandsUsed: 8, rendersUsed: 2400, fourKUsed: 980, gpuUsed: 5200, customDomain: "ai.enterprise-demo.com" }
];

export const TEAM = [
  { name: "Raj Khemani", role: "owner", tenant: "luxor9" },
  { name: "Chief of Staff Agent", role: "admin", tenant: "luxor9" },
  { name: "Client Approver", role: "client_approver", tenant: "agency-demo" }
];

export function can(role, permission) {
  return (PERMISSIONS[role] || []).includes(permission);
}

export function usageForTenant(tenant) {
  const plan = getPlan(tenant.plan);
  return {
    plan,
    renders: { used: tenant.rendersUsed, limit: plan.rendersPerMonth },
    fourK: { used: tenant.fourKUsed, limit: plan.fourKMinutes },
    gpu: { used: tenant.gpuUsed, limit: plan.gpuMinutes },
    seats: { used: tenant.seatsUsed, limit: plan.seats },
    brands: { used: tenant.brandsUsed, limit: plan.brands }
  };
}

export function checkQuota(tenant, metric, amount) {
  const usage = usageForTenant(tenant);
  const item = usage[metric];
  if (!item) return { ok: false, reason: "unknown_metric" };
  return { ok: item.used + amount <= item.limit, used: item.used, limit: item.limit, remaining: Math.max(item.limit - item.used, 0) };
}
