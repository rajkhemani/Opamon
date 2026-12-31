
const DEMO_TOKENS = {
  demo_luxor9_owner: { tenantSlug: "luxor9", role: "owner", scopes: ["studio:read", "studio:write", "connector:read", "connector:write", "tenant:read", "publish:write", "brain:read", "brain:write_explicit", "factory:read", "factory:write", "quality:read", "growth:read"] },
  demo_agency_client: { tenantSlug: "agency-demo", role: "client_admin", scopes: ["studio:read", "studio:write", "connector:read", "connector:write", "tenant:read", "brain:read", "factory:read", "factory:write", "quality:read", "growth:read"] },
  demo_readonly: { tenantSlug: "luxor9", role: "viewer", scopes: ["studio:read", "connector:read", "tenant:read", "brain:read", "factory:read", "quality:read", "growth:read"] }
};

export function parseBearer(request) {
  const h = request.headers.get("authorization") || "";
  return h.toLowerCase().startsWith("bearer ") ? h.slice(7).trim() : "";
}

export function validateTenantToken(token) {
  if (!token) return null;
  try {
    const raw = process.env.MCP_TENANT_TOKENS;
    if (raw) {
      const map = JSON.parse(raw);
      if (map[token]) return { tokenId: "env", ...map[token] };
    }
  } catch (e) {}
  if (process.env.NODE_ENV !== "production" && process.env.ALLOW_DEMO_TOKENS === "true" && DEMO_TOKENS[token]) {
    return { tokenId: "demo", ...DEMO_TOKENS[token] };
  }
  return null;
}

export function hasScope(auth, scope) {
  return Boolean(auth && auth.scopes && auth.scopes.includes(scope));
}
