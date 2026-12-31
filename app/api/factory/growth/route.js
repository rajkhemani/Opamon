
import { NextResponse } from "next/server";
import { growthAudit } from "@/lib/creator-factory";
import { requireUser } from "@/lib/auth";
import { saveGrowthSnapshot } from "@/lib/db";
export const runtime = "nodejs";
export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  let session = null;
  try { session = await requireUser(request); } catch (e) { return NextResponse.json({ error: e.message }, { status: e.status || 401 }); }
  const tenantSlug = session ? session.organization.slug : (body.tenantSlug || "luxor9");
  const result = growthAudit(body);
  await saveGrowthSnapshot({ tenantSlug, ...result });
  return NextResponse.json({ tenantSlug, growth: result });
}
