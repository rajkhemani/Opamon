
import { NextResponse } from "next/server";
import { createBrainProfile, resolveDailyBrainContext } from "@/lib/brain-layer";
import { requireUser } from "@/lib/auth";
import { getBrainProfile } from "@/lib/db";
export const runtime = "nodejs";
export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  let session = null;
  try { session = await requireUser(request); } catch (e) { return NextResponse.json({ error: e.message }, { status: e.status || 401 }); }
  const tenantSlug = session ? session.organization.slug : (body.tenantSlug || "luxor9");
  const profile = (await getBrainProfile(tenantSlug)) || createBrainProfile({ tenantSlug });
  return NextResponse.json({ context: resolveDailyBrainContext(profile, { ...body, tenantSlug }) });
}
