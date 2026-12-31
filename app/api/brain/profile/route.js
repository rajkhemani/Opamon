
import { NextResponse } from "next/server";
import { brainScore, createBrainProfile } from "@/lib/brain-layer";
import { requireUser } from "@/lib/auth";
import { audit, getBrainProfile, saveBrainProfile } from "@/lib/db";
export const runtime = "nodejs";
export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  let session = null;
  try { session = await requireUser(request); } catch (e) { return NextResponse.json({ error: e.message }, { status: e.status || 401 }); }
  const tenantSlug = session ? session.organization.slug : (body.tenantSlug || "luxor9");
  const existing = await getBrainProfile(tenantSlug);
  if (existing && body.explicitUserChange !== true) {
    return NextResponse.json({ tenantSlug, profile: existing, score: brainScore(existing), status: "existing_brain_preserved", note: "Brain already locked. Send explicitUserChange true only when user asks change." });
  }
  const profile = createBrainProfile({ ...body, tenantSlug, version: existing ? "brain_v" + ((Number(String(existing.version).replace("brain_v", "")) || 1) + 1) : "brain_v1" });
  await saveBrainProfile(profile);
  await audit(tenantSlug, existing ? "brain.profile_explicit_change" : "brain.profile_created", { version: profile.version });
  return NextResponse.json({ tenantSlug, profile, score: brainScore(profile), status: existing ? "brain_updated_by_explicit_command" : "brain_locked_first_setup" });
}
