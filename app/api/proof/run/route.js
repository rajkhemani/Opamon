
import { NextResponse } from "next/server";
import crypto from "crypto";
import { createProofPlan, PROOF_BRIEF } from "@/lib/proof";
import { planFilmJob } from "@/lib/live-studio";
import { requireUser } from "@/lib/auth";
import { audit, persistenceMode, saveFilmJob, saveProofRun } from "@/lib/db";
export const runtime = "nodejs";

export async function GET() {
  return NextResponse.json({ proof: "Higgsfield vs LUXOR9", brief: PROOF_BRIEF, persistence: persistenceMode(), higgsfieldConfigured: Boolean(process.env.HF_API_KEY_ID && process.env.HF_API_KEY_SECRET), workerConfigured: Boolean(process.env.WORKER_SERVER_URL && process.env.WORKER_TOKEN && process.env.FEATURE_WORKER_DISPATCH === "true") });
}

export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  let session = null;
  try { session = await requireUser(request); } catch (e) { return NextResponse.json({ error: e.message }, { status: e.status || 401 }); }
  const tenantSlug = session ? session.organization.slug : (body.tenantSlug || "luxor9");
  const plan = createProofPlan({ tenantSlug, brief: body.brief || PROOF_BRIEF });
  const luxorJob = { id: "film_" + crypto.randomUUID().slice(0, 8), createdAt: new Date().toISOString(), ...planFilmJob({ tenantSlug, brief: plan.brief, duration: 30, format: "9:16", publishTargets: ["instagram", "youtube", "linkedin"] }) };
  await saveFilmJob(luxorJob, session ? session.organization.id : null);

  let worker = { status: process.env.NODE_ENV === "production" ? "blocked_worker_not_configured" : "queued_demo", note: "Set WORKER_SERVER_URL and FEATURE_WORKER_DISPATCH=true to dispatch LUXOR9 render worker." };
  if (process.env.WORKER_SERVER_URL && process.env.FEATURE_WORKER_DISPATCH === "true") {
    try {
      const r = await fetch(process.env.WORKER_SERVER_URL.replace(/\/$/, "") + "/jobs", { method: "POST", headers: { "content-type": "application/json", authorization: "Bearer " + (process.env.WORKER_TOKEN || "") }, body: JSON.stringify({ jobId: luxorJob.id, proof: true, ...luxorJob.workerPayload }) });
      worker = { status: r.ok ? "dispatched" : "worker_error", code: r.status, body: await r.json().catch(() => ({})) };
    } catch (e) { worker = { status: "worker_unreachable", error: String(e.message || e) }; }
  }

  let higgsfield = { status: "awaiting_credentials", note: "Set HF_API_KEY_ID and HF_API_KEY_SECRET with funded Higgsfield API balance to execute competitor side.", promptPack: plan.higgsfield.promptPack };
  if (process.env.HF_API_KEY_ID && process.env.HF_API_KEY_SECRET) {
    const modelPath = process.env.HF_MODEL_PATH || "bytedance/seedance-2.0/text-to-video";
    try {
      const submissions = [];
      for (const shot of plan.higgsfield.promptPack) {
        const r = await fetch("https://api.higgsfield.ai/" + modelPath, {
          method: "POST",
          headers: { authorization: "Key " + process.env.HF_API_KEY_ID + ":" + process.env.HF_API_KEY_SECRET, "content-type": "application/json" },
          body: JSON.stringify({ prompt: shot.prompt, resolution: "720p", generate_audio: true, duration: shot.duration, aspect_ratio: "9:16" })
        });
        submissions.push({ shot: shot.shot, duration: shot.duration, ok: r.ok, code: r.status, body: await r.json().catch(() => ({})) });
      }
      const submitted = submissions.filter((x) => x.ok).length;
      higgsfield = { status: submitted === submissions.length ? "submitted" : submitted ? "partial_submitted" : "api_error", modelPath, submissions, promptPack: plan.higgsfield.promptPack };
    } catch (e) { higgsfield = { status: "api_unreachable", error: String(e.message || e), promptPack: plan.higgsfield.promptPack }; }
  }

  const run = {
    id: "proof_" + crypto.randomUUID().slice(0, 8),
    tenantSlug, brief: plan.brief, status: higgsfield.status === "submitted" || worker.status === "dispatched" ? "running" : "ready_to_execute",
    createdAt: new Date().toISOString(), persistence: persistenceMode(), plan,
    luxor9: { jobId: luxorJob.id, status: worker.status, worker, job: luxorJob },
    higgsfield,
    scorecard: { status: "awaiting_outputs", criteria: plan.criteria }
  };
  await saveProofRun(run);
  await audit(tenantSlug, "proof.run_created", { proofId: run.id, luxorJobId: luxorJob.id, higgsfieldStatus: higgsfield.status });
  return NextResponse.json({ run });
}
