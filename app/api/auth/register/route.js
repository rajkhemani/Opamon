import { NextResponse } from "next/server";
import { createUserWithOrg, findUserByEmail, getOrganizationBySlug, hasOrganizationOwner, persistenceMode } from "@/lib/db";
import { createSession, hashPassword, sessionCookie } from "@/lib/auth";
export const runtime = "nodejs";
export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  const email = String(body.email || "").toLowerCase().trim();
  const password = String(body.password || "");
  const tenantSlug = String(body.tenantSlug || "luxor9").toLowerCase().replace(/[^a-z0-9-]/g, "-");
  if (!email.includes("@")) return NextResponse.json({ error: "Valid email required" }, { status: 400 });
  if (password.length < 10) return NextResponse.json({ error: "Password must be at least 10 characters" }, { status: 400 });
  if (await findUserByEmail(email)) return NextResponse.json({ error: "Email already registered" }, { status: 409 });
  const bootstrapEmail = String(process.env.BOOTSTRAP_OWNER_EMAIL || "").toLowerCase().trim();
  const allowPublic = process.env.ALLOW_PUBLIC_REGISTER === "true";
  const existingOrg = await getOrganizationBySlug(tenantSlug);
  const ownerExists = existingOrg ? await hasOrganizationOwner(tenantSlug) : false;
  if (ownerExists) return NextResponse.json({ error: "Registration closed for this tenant" }, { status: 403 });
  if (!allowPublic && !bootstrapEmail && process.env.NODE_ENV === "production") return NextResponse.json({ error: "BOOTSTRAP_OWNER_EMAIL not configured" }, { status: 503 });
  if (!allowPublic && bootstrapEmail && email !== bootstrapEmail) return NextResponse.json({ error: "Bootstrap owner only" }, { status: 403 });
  const result = await createUserWithOrg({ email, name: body.name, passwordHash: hashPassword(password), tenantSlug, tenantName: body.tenantName || "LUXOR9" });
  const token = await createSession(result.user, result.organization);
  return NextResponse.json({ user: { id: result.user.id, email, name: result.user.name }, organization: result.organization, role: result.role, persistence: persistenceMode() }, { headers: { "set-cookie": sessionCookie(token) } });
}
