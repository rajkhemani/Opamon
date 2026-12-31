
import { NextResponse } from "next/server";
import crypto from "crypto";
import { planDailyFactory } from "@/lib/creator-factory";
import { audit, persistenceMode, saveFactoryRun } from "@/lib/db";
export const runtime = "nodejs";
export async function GET(request) {
  const url = new URL(request.url);
  const phase = url.searchParams.get("phase") || "production";
  const secret = process.env.CRON_SECRET || "";
  const auth = request.headers.get("authorization") || "";
  const headerSecret = request.headers.get("x-cron-secret") || "";
  if (!secret) return NextResponse.json({ error: "CRON_SECRET not configured" }, { status: 503 });
  if (auth !== "Bearer " + secret && headerSecret !== secret) {
    return NextResponse.json({ error: "Cron secret required" }, { status: 401 });
  }
  let tenants = [{ tenantSlug: "luxor9", niche: "AI creator brand", goal: "growth and leads", planId: "brand_studio", durationSec: 60, platforms: ["instagram", "linkedin", "canva", "youtube"] }];
  try { if (process.env.FACTORY_TENANTS) tenants = JSON.parse(process.env.FACTORY_TENANTS); } catch (e) {}
  const runs = [];
  for (const tenant of tenants) {
    const factory = planDailyFactory({ ...tenant, brief: tenant.brief || ("Daily " + phase + " factory for " + (tenant.niche || tenant.tenantSlug)) });
    const run = { id: "factory_" + crypto.randomUUID().slice(0, 8), tenantSlug: factory.tenantSlug, phase, status: phase === "growth" ? "growth_audit_due" : factory.audit.pass ? "awaiting_human_approval" : "auto_fix_required", createdAt: new Date().toISOString(), persistence: persistenceMode(), factory };
    await saveFactoryRun(run);
    await audit(factory.tenantSlug, "factory.cron", { phase, runId: run.id });
    runs.push({ id: run.id, tenantSlug: run.tenantSlug, phase, status: run.status, score: factory.audit.total, durationSec: factory.durationSec });
  }
  return NextResponse.json({ ok: true, phase, runs, note: "Cron creates factory run. Publish remains blocked until quality pass and human approval." });
}
