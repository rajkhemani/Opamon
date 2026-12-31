
import { NextResponse } from "next/server";
import crypto from "crypto";
import { createTemplateJob } from "@/lib/generation-modes";
import { createBrainProfile, resolveDailyBrainContext } from "@/lib/brain-layer";
import { requireUser } from "@/lib/auth";
import { audit, getBrainProfile, saveGenerationJob } from "@/lib/db";
export const runtime = "nodejs";
export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  let session = null;
  try { session = await requireUser(request); } catch (e) { return NextResponse.json({ error: e.message }, { status: e.status || 401 }); }
  const tenantSlug = session ? session.organization.slug : (body.tenantSlug || "luxor9");
  const profile = (await getBrainProfile(tenantSlug)) || createBrainProfile({ tenantSlug });
  const brainContext = resolveDailyBrainContext(profile, { ...body, tenantSlug });
  const job = { id: "gen_" + crypto.randomUUID().slice(0, 8), tenantSlug, status: "awaiting_human_approval", createdAt: new Date().toISOString(), brainContext, ...createTemplateJob({ ...body, cta: body.cta || profile.brandKit.cta, offer: body.offer || profile.brandKit.offer }) };
  await saveGenerationJob(job);
  await audit(tenantSlug, "generation.template_run", { jobId: job.id, mode: job.route.mode.id, template: job.route.template.id });
  return NextResponse.json({ job });
}
