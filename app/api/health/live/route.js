import { NextResponse } from "next/server";
export const runtime = "nodejs";
export async function GET() {
  return NextResponse.json({ ok: true, service: "luxor9-control-plane", version: "12.0.0", commit: process.env.VERCEL_GIT_COMMIT_SHA || null, timestamp: new Date().toISOString() }, { headers: { "cache-control": "no-store" } });
}
