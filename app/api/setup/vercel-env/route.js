
import { NextResponse } from "next/server";
import { ENV_SCHEMA } from "@/lib/setup-kit";
export const runtime = "nodejs";
export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  if (!body.token) return NextResponse.json({ error: "Vercel token required" }, { status: 400 });
  if (!body.projectIdOrName) return NextResponse.json({ error: "VERCEL_PROJECT_ID required" }, { status: 400 });
  const allowed = new Set(ENV_SCHEMA.map((x) => x.key));
  const env = body.env || {};
  const payload = Object.entries(env)
    .filter(([key, value]) => allowed.has(key) && String(value || "").trim() && key !== "VERCEL_PROJECT_ID" && key !== "VERCEL_TEAM_ID")
    .map(([key, value]) => ({ key, value: String(value), type: key.startsWith("NEXT_PUBLIC_") ? "plain" : "encrypted", target: ["production", "preview", "development"] }));
  if (!payload.length) return NextResponse.json({ error: "No env values to push" }, { status: 400 });
  const qs = new URLSearchParams({ upsert: "true" });
  if (body.teamId) qs.set("teamId", body.teamId);
  const url = "https://api.vercel.com/v10/projects/" + encodeURIComponent(body.projectIdOrName) + "/env?" + qs.toString();
  const r = await fetch(url, { method: "POST", headers: { authorization: "Bearer " + body.token, "content-type": "application/json" }, body: JSON.stringify(payload) });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) return NextResponse.json({ error: data.error?.message || data.message || "Vercel API error", code: r.status }, { status: r.status });
  return NextResponse.json({ pushed: payload.map((x) => x.key), count: payload.length });
}
