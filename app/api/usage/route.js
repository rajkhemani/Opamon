
import { NextResponse } from "next/server";
import { getTenant, recordUsage, listUsage } from "@/lib/store";
import { checkQuota, usageForTenant } from "@/lib/tenancy";

export async function GET(request) {
  const tenantId = request.nextUrl.searchParams.get("tenant") || "luxor9";
  const tenant = getTenant(tenantId);
  if (!tenant) return NextResponse.json({ error: "tenant not found" }, { status: 404 });
  return NextResponse.json({ tenant, usage: usageForTenant(tenant), events: listUsage(tenant.id) });
}

export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  const tenant = getTenant(body.tenant || "luxor9");
  if (!tenant) return NextResponse.json({ error: "tenant not found" }, { status: 404 });
  const metric = body.metric || "renders";
  const amount = Number(body.amount || 1);
  const quota = checkQuota(tenant, metric, amount);
  if (!quota.ok) return NextResponse.json({ error: "quota_exceeded", quota, upgrade: "Move tenant to next plan or sell usage pack." }, { status: 402 });
  const event = recordUsage({ tenantId: tenant.id, metric, amount, jobId: body.jobId || null });
  return NextResponse.json({ recorded: true, event, quota });
}
