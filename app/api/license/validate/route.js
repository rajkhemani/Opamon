
import { NextResponse } from "next/server";
import { validateLicenseKey, generateLicenseKey } from "@/lib/license";
import { getTenant } from "@/lib/store";

export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  if (body.action === "issue") {
    const tenant = getTenant(body.tenantSlug || "luxor9");
    if (!tenant) return NextResponse.json({ error: "tenant not found" }, { status: 404 });
    const expiresAt = body.expiresAt || "2027-12-31";
    const key = generateLicenseKey({ tenantSlug: tenant.slug, plan: tenant.plan, licenseType: tenant.licenseType, expiresAt });
    return NextResponse.json({ licenseKey: key, tenant: tenant.slug, plan: tenant.plan, licenseType: tenant.licenseType, expiresAt });
  }
  const result = validateLicenseKey(body.licenseKey || "");
  return NextResponse.json({ ...result, status: result.ok ? "active_demo" : "invalid" }, { status: result.ok ? 200 : 400 });
}
