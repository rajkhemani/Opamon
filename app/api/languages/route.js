
import { NextResponse } from "next/server";
import { LANGUAGE_TIERS, LANGUAGE_WAVES, LOCALE_VARIANTS, languageStats, searchLanguages } from "@/lib/world-languages";
export const runtime = "nodejs";
export async function GET(request) {
  const url = new URL(request.url);
  const q = url.searchParams.get("q") || "";
  const tier = url.searchParams.get("tier");
  const limit = Number(url.searchParams.get("limit") || 80);
  let languages = searchLanguages(q, 500);
  if (tier) languages = languages.filter((l) => l.tier === tier);
  return NextResponse.json({
    promise: "All world languages enter one registry and workflow. Tier A native production, Tier B assisted, Tier C long-tail ISO BCP47 queue, Tier S sign and accessibility.",
    stats: languageStats(),
    tiers: LANGUAGE_TIERS,
    waves: LANGUAGE_WAVES,
    localeVariants: LOCALE_VARIANTS,
    languages: languages.slice(0, limit)
  });
}
