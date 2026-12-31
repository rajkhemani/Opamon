
import fs from "fs";
import crypto from "crypto";
const secret = () => crypto.randomBytes(32).toString("hex");
const ownerToken = "luxor_" + crypto.randomBytes(16).toString("hex");
const env = {
  NEXT_PUBLIC_APP_URL: "https://studio.luxor9.com",
  DATABASE_URL: "",
  DATABASE_URL_UNPOOLED: "",
  AUTH_SECRET: secret(),
  REQUIRE_AUTH: "true",
  ALLOW_DEMO_TOKENS: "false",
  MCP_TENANT_TOKENS: JSON.stringify({ [ownerToken]: { tenantSlug: "luxor9", role: "owner", scopes: ["studio:read","studio:write","connector:read","connector:write","tenant:read","publish:write"] } }),
  COMPOSIO_API_KEY: "",
  WORKER_SERVER_URL: "",
  WORKER_TOKEN: secret(),
  AGENT_WORKER_URL: "",
  AGENT_WORKER_TOKEN: secret(),
  HF_API_KEY_ID: "",
  HF_API_KEY_SECRET: "",
  HF_MODEL_PATH: "bytedance/seedance-2.0/text-to-video"
};
fs.writeFileSync(".env.local", Object.entries(env).map(([k,v]) => k + "=" + v).join("\n") + "\n");
console.log("Created .env.local with generated owner secrets");
console.log("MCP owner token:", ownerToken);
console.log("Open setup/START_HERE.md and tap auth links step by step");
