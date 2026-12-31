
import { NextResponse } from "next/server";
import { VERSIONING } from "@/lib/studio";
export async function GET() {
  return NextResponse.json({ studioVersion: "4.0.0", schemaVersion: "4.0.0", channel: process.env.RELEASE_CHANNEL || "stable", versioning: VERSIONING });
}
