
import { NextResponse } from "next/server";
import { scoreProof } from "@/lib/proof";
import { requireUser } from "@/lib/auth";
import { getProofRun, saveProofRun } from "@/lib/db";
export const runtime = "nodejs";
export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  let session = null;
  try { session = await requireUser(request); } catch (e) { return NextResponse.json({ error: e.message }, { status: e.status || 401 }); }
  const tenantSlug = session ? session.organization.slug : (body.tenantSlug || "luxor9");
  const result = scoreProof(body);
  let run = body.proofId ? await getProofRun(body.proofId, tenantSlug) : null;
  if (run) { run.scorecard = { status: "scored", input: body, result }; run.status = "scored"; await saveProofRun(run); }
  return NextResponse.json({ tenantSlug, result, run });
}
