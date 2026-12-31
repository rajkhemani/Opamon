import { NextResponse } from "next/server";
import { validateEnv } from "@/lib/env";
export const runtime = "nodejs";
export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  const env = body.env || {};
  const profile = body.profile || "t1";
  const result = validateEnv(env, { profile, scope: body.scope || "vercel", strictScope: Boolean(body.strictScope) });
  return NextResponse.json({ ok: result.ok, profile: result.profile, errors: result.errors, warnings: result.warnings, features: result.features });
}
