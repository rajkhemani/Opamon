
import fs from "fs";
const token = process.env.VERCEL_TOKEN;
const project = process.env.VERCEL_PROJECT_ID;
const teamId = process.env.VERCEL_TEAM_ID;
if (!token || !project) { console.error("Set VERCEL_TOKEN and VERCEL_PROJECT_ID"); process.exit(1); }
const text = fs.readFileSync(".env.local", "utf8");
const payload = text.split("\n").filter(Boolean).map((line) => {
  const i = line.indexOf("=");
  return { key: line.slice(0, i), value: line.slice(i + 1) };
}).filter((x) => x.key && x.value).map((x) => ({ ...x, type: x.key.startsWith("NEXT_PUBLIC_") ? "plain" : "encrypted", target: ["production", "preview", "development"] }));
const qs = new URLSearchParams({ upsert: "true" });
if (teamId) qs.set("teamId", teamId);
const r = await fetch("https://api.vercel.com/v10/projects/" + encodeURIComponent(project) + "/env?" + qs, { method: "POST", headers: { authorization: "Bearer " + token, "content-type": "application/json" }, body: JSON.stringify(payload) });
console.log(r.status, await r.text());
