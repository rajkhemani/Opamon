
import { NextResponse } from "next/server";
import { applyMemoryChange, createBrainProfile, gradeMemoryItem } from "@/lib/brain-layer";
import { requireUser } from "@/lib/auth";
import { audit, getBrainProfile, saveBrainProfile, saveMemoryItem } from "@/lib/db";
export const runtime = "nodejs";
export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  let session = null;
  try { session = await requireUser(request); } catch (e) { return NextResponse.json({ error: e.message }, { status: e.status || 401 }); }
  const tenantSlug = session ? session.organization.slug : (body.tenantSlug || "luxor9");
  const profile = (await getBrainProfile(tenantSlug)) || createBrainProfile({ tenantSlug });
  const result = applyMemoryChange(profile, body);
  await saveMemoryItem(tenantSlug, { ...gradeMemoryItem(body), status: result.status, field: body.field, source: body.source });
  if (result.applied && result.profile) await saveBrainProfile(result.profile);
  await audit(tenantSlug, "brain.memory_change", { status: result.status, grade: result.graded.grade, field: body.field });
  return NextResponse.json({ tenantSlug, result });
}
