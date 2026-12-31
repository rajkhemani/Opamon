
import { NextResponse } from "next/server";
import { EXTERNAL_AGENTS, clientConfig, pluginManifest } from "@/lib/mcp-plugins";
export const runtime = "nodejs";
export async function GET(request) {
  const url = new URL(request.url);
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || url.origin;
  return NextResponse.json({ manifest: pluginManifest(appUrl), configs: Object.fromEntries(EXTERNAL_AGENTS.map((a) => [a.id, clientConfig(a.id, appUrl)])) });
}
