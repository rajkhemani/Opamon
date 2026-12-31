import { NextResponse } from "next/server";
import crypto from "crypto";
import { requireUser } from "@/lib/auth";
import { audit } from "@/lib/db";
export const runtime = "nodejs";

function base64url(input) {
  return Buffer.from(input).toString("base64url");
}
function mintLiveKitToken({ apiKey, apiSecret, identity, room, tenantSlug }) {
  const now = Math.floor(Date.now() / 1000);
  const header = { alg: "HS256", typ: "JWT" };
  const payload = {
    iss: apiKey,
    sub: identity,
    nbf: now - 5,
    exp: now + 60 * 15,
    name: identity,
    metadata: JSON.stringify({ tenantSlug, product: "luxor9-mobile-voice-studio" }),
    video: { roomJoin: true, room, canPublish: true, canSubscribe: true, canPublishData: true }
  };
  const unsigned = base64url(JSON.stringify(header)) + "." + base64url(JSON.stringify(payload));
  const signature = crypto.createHmac("sha256", apiSecret).update(unsigned).digest("base64url");
  return unsigned + "." + signature;
}

export async function POST(request) {
  let session = null;
  try { session = await requireUser(request); } catch (e) { return NextResponse.json({ error: e.message }, { status: e.status || 401 }); }
  if (process.env.VOICE_AGENT_ENABLED !== "true") return NextResponse.json({ error: "Voice agent not enabled", status: "blocked_voice_agent_disabled" }, { status: 503 });
  const url = process.env.LIVEKIT_URL || "";
  const apiKey = process.env.LIVEKIT_API_KEY || "";
  const apiSecret = process.env.LIVEKIT_API_SECRET || "";
  if (!url || !apiKey || !apiSecret) return NextResponse.json({ error: "LiveKit voice transport not configured", status: "blocked_livekit_not_configured" }, { status: 503 });
  const body = await request.json().catch(() => ({}));
  const tenantSlug = session ? session.organization.slug : String(body.tenantSlug || "luxor9").toLowerCase().replace(/[^a-z0-9-]/g, "-");
  const userId = session ? session.user.id : "local-user";
  const room = "luxor9-" + tenantSlug + "-" + crypto.randomUUID().slice(0, 8);
  const identity = "user-" + userId;
  const token = mintLiveKitToken({ apiKey, apiSecret, identity, room, tenantSlug });
  await audit(tenantSlug, "voice.session_created", { room, identity, language: body.language || "hi-IN" });
  return NextResponse.json({
    transport: "livekit_webrtc",
    url,
    room,
    identity,
    token,
    expiresInSec: 900,
    agent: { dispatch: "luxor9-chief-of-staff", language: body.language || "hi-IN", mode: body.mode || "create_video" },
    qualityGates: { firstAudioP50Ms: 450, firstAudioP95Ms: 800, bargeInStopMs: 150, publishRequiresApproval: true }
  });
}
