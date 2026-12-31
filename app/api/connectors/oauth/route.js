
import { NextResponse } from "next/server";
import { CONNECTOR_BUTTONS, connectorStateForTenant } from "@/lib/live-studio";
import { signState, appUrl } from "@/lib/oauth";

export async function GET(request) {
  const url = new URL(request.url);
  const tenantSlug = url.searchParams.get("tenant") || "luxor9";
  return NextResponse.json({ tenantSlug, provider: "composio", configured: Boolean(process.env.COMPOSIO_API_KEY), connectors: connectorStateForTenant(tenantSlug) });
}

export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  const tenantSlug = body.tenantSlug || "luxor9";
  const connector = CONNECTOR_BUTTONS.find((c) => c.slug === body.connector);
  if (!connector) return NextResponse.json({ error: "Unknown connector" }, { status: 400 });
  const callbackUrl = appUrl(request) + "/api/connectors/oauth/callback";
  const state = signState({ tenantSlug, connector: connector.slug });
  const authConfigId = process.env[connector.authEnv] || "";

  // Production path: set COMPOSIO_API_KEY, per-connector COMPOSIO_AUTH_* auth config IDs,
  // and COMPOSIO_CONNECT_URL_TEMPLATE from your Composio connected-account link flow.
  // Template placeholders: {userId} {authConfigId} {callbackUrl} {state}
  if (process.env.COMPOSIO_API_KEY && authConfigId && process.env.COMPOSIO_CONNECT_URL_TEMPLATE) {
    const redirectUrl = process.env.COMPOSIO_CONNECT_URL_TEMPLATE
      .replaceAll("{userId}", encodeURIComponent(tenantSlug))
      .replaceAll("{authConfigId}", encodeURIComponent(authConfigId))
      .replaceAll("{callbackUrl}", encodeURIComponent(callbackUrl))
      .replaceAll("{state}", encodeURIComponent(state));
    return NextResponse.json({ mode: "composio_live", tenantSlug, connector: connector.slug, redirectUrl, callbackUrl });
  }

  const redirectUrl = callbackUrl + "?state=" + encodeURIComponent(state) + "&demo=1";
  return NextResponse.json({
    mode: "demo_oauth",
    tenantSlug,
    connector: connector.slug,
    redirectUrl,
    callbackUrl,
    setup: "Set COMPOSIO_API_KEY, " + connector.authEnv + ", and COMPOSIO_CONNECT_URL_TEMPLATE for live provider OAuth."
  });
}
