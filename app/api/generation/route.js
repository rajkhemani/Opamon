
import { NextResponse } from "next/server";
import { GENERATION_MODES, RESEARCH_FINDINGS, TEMPLATE_CATALOG } from "@/lib/generation-modes";
export const runtime = "nodejs";
export async function GET() {
  return NextResponse.json({ modes: GENERATION_MODES, templates: TEMPLATE_CATALOG, research: RESEARCH_FINDINGS, promise: "Text to image, image to video, text to video, HTML video, Blood, NVIDIA code2video, React, TypeScript, Python, website templates and all world languages in one routed factory." });
}
