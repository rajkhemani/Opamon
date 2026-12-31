
import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { persistenceMode } from "@/lib/db";
export const runtime = "nodejs";
export async function GET(request) {
  const session = await getCurrentUser(request);
  return NextResponse.json({ authenticated: Boolean(session), session, persistence: persistenceMode(), requireAuth: process.env.REQUIRE_AUTH === "true" });
}
