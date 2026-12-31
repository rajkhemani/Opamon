
import crypto from "crypto";

// Server only. Never import this file in client components.
function secret() {
  if (!process.env.LICENSE_SECRET) throw new Error("LICENSE_SECRET not configured"); return process.env.LICENSE_SECRET;
}

function sign(payload) {
  return crypto.createHmac("sha256", secret()).update(payload).digest("hex").slice(0, 16).toUpperCase();
}

export function generateLicenseKey({ tenantSlug, plan, licenseType, expiresAt }) {
  const payload = [tenantSlug, plan, licenseType, expiresAt].join("|");
  const body = Buffer.from(payload).toString("base64url").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 24);
  const chunks = body.match(/.{1,6}/g).join("-");
  return "LUX9-" + chunks + "-" + sign(payload);
}

export function validateLicenseKey(key) {
  if (!key || !key.startsWith("LUX9-")) return { ok: false, reason: "bad_prefix" };
  const parts = key.split("-");
  if (parts.length < 3) return { ok: false, reason: "bad_format" };
  return { ok: true, format: "luxor9_license", note: "Verify signature against database license record in production." };
}

export function verifyLicensePayload(key, payload) {
  const expected = sign(payload);
  return { ok: key.endsWith(expected), expectedSuffix: expected };
}
