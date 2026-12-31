
import { NextResponse } from "next/server";

export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  return NextResponse.json({
    received: true,
    type: body.type || body.event || "unknown",
    action: "Verify Stripe or Razorpay signature, update subscriptions table, set tenant status and plan."
  });
}
