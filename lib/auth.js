
import crypto from "crypto";
import { createSessionRecord, deleteSession, getSessionByTokenHash } from "./db.js";

export const SESSION_COOKIE = "luxor_session";

export function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(String(password), salt, 64).toString("hex");
  return "scrypt:" + salt + ":" + hash;
}

export function verifyPassword(password, stored) {
  if (!stored || !stored.startsWith("scrypt:")) return false;
  const [, salt, hash] = stored.split(":");
  const candidate = crypto.scryptSync(String(password), salt, 64);
  const expected = Buffer.from(hash, "hex");
  return candidate.length === expected.length && crypto.timingSafeEqual(candidate, expected);
}

export function hashToken(token) { return crypto.createHash("sha256").update(String(token)).digest("hex"); }

export async function createSession(user, organization) {
  const token = crypto.randomBytes(32).toString("base64url");
  await createSessionRecord({ userId: user.id, organizationId: organization.id, tokenHash: hashToken(token) });
  return token;
}

export function sessionCookie(token) {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  return SESSION_COOKIE + "=" + token + "; Path=/; HttpOnly; SameSite=Lax; Max-Age=" + (60 * 60 * 24 * 7) + secure;
}
export function clearCookie() { return SESSION_COOKIE + "=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0"; }

export function readCookie(request, name) {
  const header = request.headers.get("cookie") || "";
  const part = header.split(";").map((x) => x.trim()).find((x) => x.startsWith(name + "="));
  return part ? decodeURIComponent(part.slice(name.length + 1)) : "";
}

export async function getCurrentUser(request) {
  const token = readCookie(request, SESSION_COOKIE);
  if (!token) return null;
  return getSessionByTokenHash(hashToken(token));
}

export async function requireUser(request) {
  const session = await getCurrentUser(request);
  if (!session && process.env.REQUIRE_AUTH === "true") {
    const err = new Error("Login required");
    err.status = 401;
    throw err;
  }
  return session;
}

export async function logout(request) {
  const token = readCookie(request, SESSION_COOKIE);
  if (token) await deleteSession(hashToken(token));
}
