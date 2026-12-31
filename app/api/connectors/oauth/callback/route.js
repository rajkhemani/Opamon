
import { NextResponse } from "next/server";
import { verifyState, appUrl } from "@/lib/oauth";
import { audit, saveConnectorConnection } from "@/lib/db";
export const runtime = "nodejs";
export async function GET(request) {
  const url = new URL(request.url);
  const state = verifyState(url.searchParams.get("state") || "");
  const tenant = state ? state.tenantSlug : (url.searchParams.get("tenant") || "luxor9");
  const connector = state ? state.connector : (url.searchParams.get("connector") || "unknown");
  const connectedAccountId = url.searchParams.get("connectedAccountId") || url.searchParams.get("connected_account_id") || ("demo_" + tenant + "_" + connector);
  await saveConnectorConnection({ tenantSlug: tenant, connector, connectedAccountId, status: "connected" });
  await audit(tenant, "connector.connected", { connector, connectedAccountId });
  const target = appUrl(request) + "/?connected=" + encodeURIComponent(connector) + "&tenant=" + encodeURIComponent(tenant) + "#live-studio";
  return NextResponse.redirect(target);
}
