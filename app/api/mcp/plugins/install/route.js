
import { NextResponse } from "next/server";
import { EXTERNAL_AGENTS, MCP_SCOPES, clientConfig } from "@/lib/mcp-plugins";
import { requireUser } from "@/lib/auth";
import { audit, saveMcpInstall } from "@/lib/db";
export const runtime = "nodejs";
export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  let session = null;
  try { session = await requireUser(request); } catch (e) { return NextResponse.json({ error: e.message }, { status: e.status || 401 }); }
  const tenantSlug = session ? session.organization.slug : (body.tenantSlug || "luxor9");
  const agent = EXTERNAL_AGENTS.find((a) => a.id === body.clientId) || EXTERNAL_AGENTS[0];
  const scopes = (body.scopes && body.scopes.length ? body.scopes : ["brain:read", "factory:read", "quality:read", "growth:read", "connector:read"]).filter((s) => MCP_SCOPES.includes(s));
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || new URL(request.url).origin;
  const install = { tenantSlug, clientId: agent.id, clientName: agent.name, scopes, status: "config_ready", config: clientConfig(agent.id, appUrl), safety: "External agent cannot change locked brain or publish without human approval." };
  await saveMcpInstall(install);
  await audit(tenantSlug, "mcp.plugin_install", { clientId: agent.id, scopes });
  return NextResponse.json({ install });
}
