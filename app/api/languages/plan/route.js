
import { NextResponse } from "next/server";
import { languageQaAudit, languageSupportProfile, planLanguagePack } from "@/lib/world-languages";
import { requireUser } from "@/lib/auth";
export const runtime = "nodejs";
export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  try { await requireUser(request); } catch (e) { return NextResponse.json({ error: e.message }, { status: e.status || 401 }); }
  if (body.profileOnly) return NextResponse.json({ profile: languageSupportProfile(body.language || body.tag || "hi-IN") });
  if (body.qaOnly) return NextResponse.json({ qa: languageQaAudit(body) });
  return NextResponse.json({ languagePack: planLanguagePack(body) });
}
