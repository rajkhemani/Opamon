
import { NextResponse } from "next/server";
import { FILM_PIPELINE } from "@/lib/live-studio";

export async function GET(request, context) {
  const id = context.params.id;
  return NextResponse.json({
    id,
    status: "running_demo",
    progress: 62,
    currentStage: "generation",
    pipeline: FILM_PIPELINE.map((s, i) => ({ ...s, state: i < 4 ? "done" : i === 4 ? "running" : "waiting" })),
    note: "Production status comes from worker webhook and database job events."
  });
}
