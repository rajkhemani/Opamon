import { NextResponse } from "next/server";
import { validateEnv } from "@/lib/env";
import { persistenceMode } from "@/lib/db";
export const runtime = "nodejs";
export async function GET() {
  const t1 = validateEnv(process.env, { profile: "t1", scope: "vercel" });
  const worker = validateEnv(process.env, { profile: "worker", scope: "vercel" });
  const proof = validateEnv(process.env, { profile: "proof", scope: "vercel" });
  return NextResponse.json({ ok: t1.ok, persistence: persistenceMode(), t1: { ok: t1.ok, errors: t1.errors, warnings: t1.warnings, features: t1.features }, worker: { ok: worker.ok, errors: worker.errors, features: worker.features }, proof: { ok: proof.ok, errors: proof.errors, features: proof.features }, next: t1.ok ? "Run deploy gate smoke and register bootstrap owner" : "Fix T1 env errors; deferred providers do not block T1" });
}
