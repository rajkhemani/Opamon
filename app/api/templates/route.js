
import { NextResponse } from "next/server";
import { TEMPLATE_CATALOG } from "@/lib/generation-modes";
export const runtime = "nodejs";
export async function GET(request) {
  const url = new URL(request.url);
  const category = url.searchParams.get("category");
  return NextResponse.json({ templates: category ? TEMPLATE_CATALOG.filter((t) => t.category === category) : TEMPLATE_CATALOG });
}
