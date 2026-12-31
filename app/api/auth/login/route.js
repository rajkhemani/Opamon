
import { NextResponse } from "next/server";
import { findUserByEmail, getMembership, persistenceMode } from "@/lib/db";
import { createSession, sessionCookie, verifyPassword } from "@/lib/auth";
export const runtime = "nodejs";
export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  const user = await findUserByEmail(body.email || "");
  if (!user || !verifyPassword(body.password || "", user.password_hash)) return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
  const membership = await getMembership(user.id);
  if (!membership) return NextResponse.json({ error: "No tenant membership" }, { status: 403 });
  const token = await createSession(user, membership.organization);
  return NextResponse.json({ user: { id: user.id, email: user.email, name: user.name }, organization: membership.organization, role: membership.role, persistence: persistenceMode() }, { headers: { "set-cookie": sessionCookie(token) } });
}
