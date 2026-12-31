
import { NextResponse } from "next/server";
import crypto from "crypto";
import { FILM_PIPELINE, planFilmJob } from "@/lib/live-studio";
import { requireUser } from "@/lib/auth";
import { audit, listFilmJobs, persistenceMode, saveFilmJob } from "@/lib/db";
export const runtime = "nodejs";
export async function GET(request) {
  let session = null;
  try { session = await requireUser(request); } catch (e) { return NextResponse.json({ error: e.message }, { status: e.status || 401 }); }
  const url = new URL(request.url);
  const tenantSlug = session ? session.organization.slug : (url.searchParams.get("tenant") || "luxor9");
  return NextResponse.json({ pipeline: FILM_PIPELINE, persistence: persistenceMode(), jobs: await listFilmJobs(tenantSlug) });
}
export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  let session = null;
  try { session = await requireUser(request); } catch (e) { return NextResponse.json({ error: e.message }, { status: e.status || 401 }); }
  const tenantSlug = session ? session.organization.slug : (body.tenantSlug || "luxor9");
  const plan = planFilmJob({ ...body, tenantSlug });
  const job = { id: "film_" + crypto.randomUUID().slice(0, 8), createdAt: new Date().toISOString(), ...plan };
  await saveFilmJob(job, session ? session.organization.id : null);
  let worker = { status: process.env.NODE_ENV === "production" ? "blocked_worker_not_configured" : "queued_demo", note: "Set WORKER_SERVER_URL and FEATURE_WORKER_DISPATCH=true to dispatch to always-on worker." };
  if (process.env.WORKER_SERVER_URL && process.env.FEATURE_WORKER_DISPATCH === "true") {
    try {
      const r = await fetch(process.env.WORKER_SERVER_URL.replace(/\/$/, "") + "/jobs", { method: "POST", headers: { "content-type": "application/json", authorization: "Bearer " + (process.env.WORKER_TOKEN || "") }, body: JSON.stringify({ jobId: job.id, ...plan.workerPayload }) });
      worker = { status: r.ok ? "dispatched" : "worker_error", code: r.status, body: await r.json().catch(() => ({})) };
    } catch (e) { worker = { status: "worker_unreachable", error: String(e.message || e) }; }
  }
  await audit(tenantSlug, "film_job.created", { jobId: job.id, workerStatus: worker.status });
  return NextResponse.json({ job, worker, persistence: persistenceMode(), authenticatedTenant: session ? tenantSlug : null, publishGate: "Human approval required before connector publish execution." });
}
