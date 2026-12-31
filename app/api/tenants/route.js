
import { NextResponse } from "next/server";
import { listTenants, createTenant } from "@/lib/store";
import { usageForTenant } from "@/lib/tenancy";

export async function GET() {
  return NextResponse.json({ tenants: listTenants().map((t) => ({ ...t, usage: usageForTenant(t) })) });
}

export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  if (!body.name) return NextResponse.json({ error: "name is required" }, { status: 400 });
  const tenant = createTenant(body);
  return NextResponse.json({ tenant, usage: usageForTenant(tenant), nextStep: "Create owner user, start trial subscription, issue license if self-host." }, { status: 201 });
}
