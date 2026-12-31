
import { NextResponse } from "next/server";
import { requireUser } from "@/lib/auth";
import { audit } from "@/lib/db";
export const runtime = "nodejs";
export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  let session = null;
  try { session = await requireUser(request); } catch (e) { return NextResponse.json({ error: e.message }, { status: e.status || 401 }); }
  const tenantSlug = session ? session.organization.slug : (body.tenantSlug || "luxor9");
  const action = body.action || "approve";
  const status = action === "approve" ? "approved_for_publish" : action === "reject" ? "rejected" : "change_requested_new_version_required";
  await audit(tenantSlug, "factory.approval", { runId: body.runId, action, note: body.note || "" });
  return NextResponse.json({ tenantSlug, runId: body.runId, action, status, next: action === "approve" ? "Publish factory can post through connected accounts" : "AI Studio Agent creates next version and re-audits" });
}
