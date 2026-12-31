import { NextResponse } from "next/server";
import { audit, saveFilmJob } from "@/lib/db";
export const runtime = "nodejs";
export async function POST(request) {
  const secret = process.env.WORKER_WEBHOOK_SECRET;
  if (!secret) return NextResponse.json({ error: "WORKER_WEBHOOK_SECRET not configured" }, { status: 503 });
  if (request.headers.get("x-luxor-secret") !== secret) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const body = await request.json().catch(() => ({}));
  const jobId = body.jobId || body.id || null;
  const tenantSlug = body.tenantSlug || "luxor9";
  const status = body.status || "rendered";
  if (jobId) {
    await saveFilmJob({ id: jobId, tenantSlug, brief: body.brief || "worker callback", status, outputUrl: body.outputUrl || null, workerCallback: body, updatedAt: new Date().toISOString() });
    await audit(tenantSlug, "worker.callback", { jobId, status, outputUrl: body.outputUrl || null });
  }
  return NextResponse.json({ accepted: true, persisted: Boolean(jobId), jobId, status, outputUrl: body.outputUrl || null, receivedAt: new Date().toISOString() });
}
