import { NextResponse } from "next/server";
import { validateEnv } from "@/lib/env";
import { hasDb, persistenceMode, query } from "@/lib/db";
export const runtime = "nodejs";
export async function GET(request) {
  const expected = process.env.HEALTHCHECK_TOKEN || "";
  const supplied = request.headers.get("x-health-token") || "";
  if (process.env.NODE_ENV === "production" && !expected) return NextResponse.json({ ok: false, error: "HEALTHCHECK_TOKEN not configured" }, { status: 503, headers: { "cache-control": "no-store" } });
  if (expected && supplied !== expected) return NextResponse.json({ ok: false, error: "health token required" }, { status: 401, headers: { "cache-control": "no-store" } });
  const env = validateEnv(process.env, { profile: "t1", scope: "vercel" });
  let database = { ok: false, persistence: persistenceMode() };
  if (hasDb()) {
    const started = Date.now();
    try { await query("select 1 as ok"); database = { ok: true, persistence: persistenceMode(), ms: Date.now() - started }; }
    catch (e) { database = { ok: false, persistence: persistenceMode(), error: "database_unreachable", ms: Date.now() - started }; }
  }
  const lockdown = { requireAuth: process.env.REQUIRE_AUTH === "true", demoTokensOff: process.env.ALLOW_DEMO_TOKENS === "false", publicRegister: process.env.ALLOW_PUBLIC_REGISTER === "true" };
  const ok = env.ok && database.ok && lockdown.requireAuth && lockdown.demoTokensOff;
  return NextResponse.json({ ok, service: "luxor9-control-plane", version: "12.0.0", commit: process.env.VERCEL_GIT_COMMIT_SHA || null, env: { ok: env.ok, errors: env.errors, warnings: env.warnings, features: env.features }, database, lockdown, timestamp: new Date().toISOString() }, { status: ok ? 200 : 503, headers: { "cache-control": "no-store" } });
}
