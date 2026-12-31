
export const PLANS = [
  { id: "starter", name: "Starter", monthly: 29, yearly: 290, seats: 2, brands: 1, rendersPerMonth: 60, fourKMinutes: 20, gpuMinutes: 120, storageGb: 50, whiteLabel: false, api: false, sso: false, selfHost: false },
  { id: "pro", name: "Pro", monthly: 99, yearly: 990, seats: 5, brands: 3, rendersPerMonth: 300, fourKMinutes: 120, gpuMinutes: 600, storageGb: 250, whiteLabel: false, api: true, sso: false, selfHost: false },
  { id: "studio", name: "Studio", monthly: 299, yearly: 2990, seats: 15, brands: 10, rendersPerMonth: 1200, fourKMinutes: 500, gpuMinutes: 2400, storageGb: 1000, whiteLabel: true, api: true, sso: false, selfHost: true },
  { id: "enterprise", name: "Enterprise", monthly: 999, yearly: 9990, seats: 100, brands: 999, rendersPerMonth: 10000, fourKMinutes: 5000, gpuMinutes: 20000, storageGb: 10000, whiteLabel: true, api: true, sso: true, selfHost: true }
];

export const LICENSE_TYPES = [
  { id: "saas", name: "SaaS subscription", detail: "Hosted tenant, monthly or yearly billing, usage quota enforced in app" },
  { id: "self_host", name: "Self-host license", detail: "Client runs worker stack, license key activates seats, brands and render quota" },
  { id: "white_label", name: "White-label license", detail: "Agency resells under own brand, tenant isolation plus custom domain" },
  { id: "oem", name: "OEM license", detail: "Embed engine inside client product, API quota and audit logs" }
];

export function getPlan(id) {
  return PLANS.find((p) => p.id === id) || PLANS[0];
}
