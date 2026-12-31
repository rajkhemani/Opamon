
import crypto from "crypto";

function secret() { if (!process.env.AUTH_SECRET) throw new Error("AUTH_SECRET not configured"); return process.env.AUTH_SECRET; }
function b64(obj) { return Buffer.from(JSON.stringify(obj)).toString("base64url"); }

export function signState(payload) {
  const body = b64({ ...payload, exp: Date.now() + 1000 * 60 * 15 });
  const sig = crypto.createHmac("sha256", secret()).update(body).digest("base64url");
  return body + "." + sig;
}

export function verifyState(state) {
  if (!state || !state.includes(".")) return null;
  const [body, sig] = state.split(".");
  const expected = crypto.createHmac("sha256", secret()).update(body).digest("base64url");
  if (sig !== expected) return null;
  try {
    const payload = JSON.parse(Buffer.from(body, "base64url").toString("utf8"));
    if (payload.exp < Date.now()) return null;
    return payload;
  } catch (e) { return null; }
}

export function appUrl(request) {
  return process.env.NEXT_PUBLIC_APP_URL || new URL(request.url).origin;
}
