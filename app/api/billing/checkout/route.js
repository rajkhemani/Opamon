
import { NextResponse } from "next/server";
import { getPlan } from "@/lib/plans";

export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  const plan = getPlan(body.plan || "pro");
  const provider = process.env.STRIPE_SECRET_KEY ? "stripe" : process.env.RAZORPAY_KEY_ID ? "razorpay" : "demo";
  return NextResponse.json({
    provider,
    plan: plan.id,
    amountMonthly: plan.monthly,
    amountYearly: plan.yearly,
    checkoutUrl: provider === "demo" ? null : "Create provider checkout session server-side with tenant metadata.",
    metadata: { tenantSlug: body.tenantSlug || "luxor9", plan: plan.id }
  });
}
