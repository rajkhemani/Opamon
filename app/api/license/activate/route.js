
import { NextResponse } from "next/server";
import { validateLicenseKey } from "@/lib/license";

export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  const result = validateLicenseKey(body.licenseKey || "");
  if (!result.ok) return NextResponse.json(result, { status: 400 });
  return NextResponse.json({
    activated: true,
    machineId: body.machineId || "demo-machine",
    heartbeatDays: 7,
    graceDays: 14,
    note: "Store activation in license_activations table in production. Revoke by license status."
  });
}
