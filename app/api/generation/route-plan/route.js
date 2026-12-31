
import { NextResponse } from "next/server";
import { routeGeneration } from "@/lib/generation-modes";
import { requireUser } from "@/lib/auth";
export const runtime = "nodejs";
export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  try { await requireUser(request); } catch (e) { return NextResponse.json({ error: e.message }, { status: e.status || 401 }); }
  return NextResponse.json({ route: routeGeneration(body) });
}
