
import { NextResponse } from "next/server";
import { SEED_SHOTS, makeJob } from "@/lib/engine";

export async function GET() {
  return NextResponse.json({ jobs: SEED_SHOTS, storage: "demo-seed" });
}

export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  if (!body.title) {
    return NextResponse.json({ error: "title is required" }, { status: 400 });
  }
  const job = makeJob(body);
  return NextResponse.json({
    job,
    nextStep: "Save this job to database or queue.json, then start the routed worker.",
    storage: "demo-response"
  }, { status: 201 });
}
