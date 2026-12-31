
import { NextResponse } from "next/server";
import { MEMORY_GRADES, brainScore, createBrainProfile } from "@/lib/brain-layer";
import { getBrainProfile } from "@/lib/db";
export const runtime = "nodejs";
export async function GET(request) {
  const url = new URL(request.url);
  const tenantSlug = url.searchParams.get("tenant") || "luxor9";
  const profile = (await getBrainProfile(tenantSlug)) || createBrainProfile({ tenantSlug });
  return NextResponse.json({ tenantSlug, grades: MEMORY_GRADES, profile, score: brainScore(profile), rule: "First time setup once. Next time no restart. Change only on explicit user command." });
}
