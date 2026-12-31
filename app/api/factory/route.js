
import { NextResponse } from "next/server";
import { FACTORY_PIPELINE, FACTORY_PLANS, QUALITY_GATES, SOCIAL_CONNECTORS } from "@/lib/creator-factory";
export const runtime = "nodejs";
export async function GET() {
  return NextResponse.json({ plans: FACTORY_PLANS, connectors: SOCIAL_CONNECTORS, pipeline: FACTORY_PIPELINE, qualityGates: QUALITY_GATES, promise: "Single line brief to researched, generated, QA audited, version controlled, human approved, published and growth audited video." });
}
