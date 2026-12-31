
import { NextResponse } from "next/server";
import { routeJob, PRESETS } from "@/lib/engine";

export async function GET() {
  return NextResponse.json({ presets: PRESETS });
}

export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  return NextResponse.json({ route: routeJob(body) });
}
