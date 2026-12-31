
import { NextResponse } from "next/server";
import crypto from "crypto";
import { planLanguagePack } from "@/lib/world-languages";
import { createBrainProfile, resolveDailyBrainContext } from "@/lib/brain-layer";
import { requireUser } from "@/lib/auth";
import { audit, getBrainProfile, saveLanguageJob } from "@/lib/db";
export const runtime = "nodejs";
export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  let session = null;
  try { session = await requireUser(request); } catch (e) { return NextResponse.json({ error: e.message }, { status: e.status || 401 }); }
  const tenantSlug = session ? session.organization.slug : (body.tenantSlug || "luxor9");
  const profile = (await getBrainProfile(tenantSlug)) || createBrainProfile({ tenantSlug });
  const languageProfile = profile.language || {};
  const languagePack = planLanguagePack({
    ...body,
    sourceLanguage: body.sourceLanguage || languageProfile.primary || "hi-IN",
    doNotTranslate: body.doNotTranslate || languageProfile.doNotTranslate,
    pronunciationLexicon: body.pronunciationLexicon || languageProfile.pronunciationLexicon
  });
  const job = {
    id: "lang_" + crypto.randomUUID().slice(0, 8),
    tenantSlug,
    status: "awaiting_human_approval",
    createdAt: new Date().toISOString(),
    brainContext: resolveDailyBrainContext(profile, { ...body, tenantSlug }),
    languagePack,
    approvalRequired: true
  };
  await saveLanguageJob(job);
  await audit(tenantSlug, "language.localization_run", { jobId: job.id, totalRequested: languagePack.totalRequested, mode: languagePack.mode });
  return NextResponse.json({ job });
}
