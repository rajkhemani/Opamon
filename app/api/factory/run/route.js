
import { NextResponse } from "next/server";
import crypto from "crypto";
import { planDailyFactory } from "@/lib/creator-factory";
import { planFilmJob } from "@/lib/live-studio";
import { requireUser } from "@/lib/auth";
import { audit, getBrainProfile, persistenceMode, saveFactoryRun, saveFilmJob } from "@/lib/db";
import { createBrainProfile, resolveDailyBrainContext } from "@/lib/brain-layer";
export const runtime = "nodejs";
export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  let session = null;
  try { session = await requireUser(request); } catch (e) { return NextResponse.json({ error: e.message }, { status: e.status || 401 }); }
  const tenantSlug = session ? session.organization.slug : (body.tenantSlug || "luxor9");
  const brainProfile = (await getBrainProfile(tenantSlug)) || createBrainProfile({ tenantSlug });
  const brainContext = resolveDailyBrainContext(brainProfile, { ...body, tenantSlug });
  const factory = planDailyFactory({ ...body, tenantSlug, platforms: body.platforms || brainProfile.flow.platforms, durationSec: body.durationSec || brainProfile.flow.durationSec, mode: body.mode || brainProfile.flow.mode });
  const filmJob = { id: "film_" + crypto.randomUUID().slice(0, 8), createdAt: new Date().toISOString(), ...planFilmJob({ tenantSlug, brief: factory.singleLineBrief, duration: factory.durationSec, format: body.format || "9:16", publishTargets: factory.platforms.filter((p) => p !== "canva") }) };
  await saveFilmJob(filmJob, session ? session.organization.id : null);
  const run = {
    id: "factory_" + crypto.randomUUID().slice(0, 8),
    tenantSlug,
    phase: body.phase || "manual_single_line",
    status: factory.audit.pass ? "awaiting_human_approval" : "auto_fix_required",
    createdAt: new Date().toISOString(),
    persistence: persistenceMode(),
    factory,
    brainContext,
    filmJob,
    approval: { required: true, actions: ["approve", "reject", "request_change"], publishBlockedUntilApproval: true }
  };
  await saveFactoryRun(run);
  await audit(tenantSlug, "factory.run_created", { runId: run.id, filmJobId: filmJob.id, score: factory.audit.total, durationSec: factory.durationSec });
  return NextResponse.json({ run });
}
