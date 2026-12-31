
"use client";
import { useEffect, useMemo, useState } from "react";
import { ENV_SCHEMA, SETUP_STEPS, setupProgress } from "@/lib/setup-kit";

function randomSecret() {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  return Array.from(bytes).map((b) => b.toString(16).padStart(2, "0")).join("");
}
function download(name, text) {
  const blob = new Blob([text], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = name; a.click();
  URL.revokeObjectURL(url);
}

export default function SetupPage() {
  const [env, setEnv] = useState({ REQUIRE_AUTH: "true", ALLOW_DEMO_TOKENS: "false", HF_MODEL_PATH: "bytedance/seedance-2.0/text-to-video" });
  const [doneSteps, setDoneSteps] = useState({});
  const [vercelToken, setVercelToken] = useState("");
  const [status, setStatus] = useState(null);
  const [msg, setMsg] = useState("");
  const progress = useMemo(() => setupProgress(env), [env]);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("luxor9_setup_env") || "{}");
      const savedSteps = JSON.parse(localStorage.getItem("luxor9_setup_steps") || "{}");
      setEnv((e) => ({ ...e, ...saved }));
      setDoneSteps(savedSteps);
    } catch (e) {}
  }, []);
  useEffect(() => { localStorage.setItem("luxor9_setup_env", JSON.stringify(env)); }, [env]);
  useEffect(() => { localStorage.setItem("luxor9_setup_steps", JSON.stringify(doneSteps)); }, [doneSteps]);

  function setKey(key, value) { setEnv((e) => ({ ...e, [key]: value })); }
  function generateSecrets() {
    const ownerToken = "luxor_" + randomSecret().slice(0, 32);
    setEnv((e) => ({
      ...e,
      AUTH_SECRET: randomSecret(),
      WORKER_TOKEN: randomSecret(),
      AGENT_WORKER_TOKEN: randomSecret(),
      MCP_TENANT_TOKENS: JSON.stringify({ [ownerToken]: { tenantSlug: "luxor9", role: "owner", scopes: ["studio:read", "studio:write", "connector:read", "connector:write", "tenant:read", "publish:write"] } })
    }));
    setMsg("Secrets generated. Save MCP owner token from MCP_TENANT_TOKENS in password manager.");
  }
  function envText() {
    return ENV_SCHEMA.map((x) => x.key + "=" + (env[x.key] || "")).join("\n") + "\n";
  }
  async function pushVercel() {
    setMsg("Pushing env to Vercel...");
    const r = await fetch("/api/setup/vercel-env", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ token: vercelToken, projectIdOrName: env.VERCEL_PROJECT_ID, teamId: env.VERCEL_TEAM_ID, env }) });
    const data = await r.json();
    setMsg(r.ok ? "Vercel env pushed: " + data.pushed.join(", ") : "Vercel push failed: " + (data.error || r.status));
  }
  async function checkStatus() {
    const r = await fetch("/api/setup/status");
    const data = await r.json();
    setStatus(data);
    setMsg("Server setup score: " + data.score + "% · persistence: " + data.persistence);
  }
  function clearLocal() {
    localStorage.removeItem("luxor9_setup_env");
    localStorage.removeItem("luxor9_setup_steps");
    setEnv({ REQUIRE_AUTH: "true", ALLOW_DEMO_TOKENS: "false" });
    setDoneSteps({});
    setVercelToken("");
    setMsg("Local setup secrets cleared from this browser.");
  }

  return (
    <main>
      <header className="hero">
        <div>
          <p className="eyebrow">LUXOR9 ONE-TIME SETUP KIT</p>
          <h1>Tap auth links. Paste keys. Own the system.</h1>
          <p className="sub">Step by step wiring for GitHub, Vercel, Neon, Composio, worker plane, Higgsfield proof, Stripe and domain. After setup: tenant control, MCP control, connector control, worker control, version control.</p>
          <div className="actions">
            <button onClick={generateSecrets}>Generate owner secrets</button>
            <button className="ghost" onClick={() => download(".env.local", envText())}>Download .env.local</button>
            <button className="ghost" onClick={checkStatus}>Check server status</button>
          </div>
          <p className="note">Required env progress: {progress.done}/{progress.total} · {progress.percent}%</p>
          <div className="bar"><i style={{ width: progress.percent + "%" }} /></div>
          {msg ? <p className="note">{msg}</p> : null}
        </div>
        <div className="monolith"><span>9</span><p>Setup once.<br />Control forever.</p></div>
      </header>

      <section className="card">
        <h2>Tap-through setup steps</h2>
        <div className="connector-grid">
          {SETUP_STEPS.map((s) => (
            <article className="connector-card" key={s.id}>
              <b>{s.step}. {s.title}</b>
              <span>{s.provider} · {s.required ? "Required" : "Optional"}</span>
              <small>{s.why}</small>
              <small>Verify: {s.verify}</small>
              <small>Scale: {s.scale}</small>
              <div className="actions">
                <a className="live-btn small" href={s.authUrl} target="_blank" rel="noreferrer">Tap auth</a>
                <a className="live-btn small" href={s.actionUrl} target="_blank" rel="noreferrer">{s.actionLabel}</a>
              </div>
              <label className="note"><input type="checkbox" checked={Boolean(doneSteps[s.id])} onChange={(e) => setDoneSteps({ ...doneSteps, [s.id]: e.target.checked })} /> Done</label>
            </article>
          ))}
        </div>
      </section>

      <section className="card">
        <h2>Paste keys once</h2>
        <p className="note">Keys stay in this browser local storage until you download env or push to Vercel. Clear local secrets after setup.</p>
        <div className="live-grid">
          {ENV_SCHEMA.map((x) => (
            <label className="note" key={x.key}>{x.label} {x.required ? "*" : ""}<br />{x.key}
              <input className="live-input" type={x.secret ? "password" : "text"} placeholder={x.placeholder} value={env[x.key] || ""} onChange={(e) => setKey(x.key, e.target.value)} />
            </label>
          ))}
        </div>
      </section>

      <section className="card">
        <h2>Push env to Vercel</h2>
        <p className="note">Create Vercel token, paste here, set VERCEL_PROJECT_ID above, push. Token is not saved in env file.</p>
        <div className="actions">
          <a className="live-btn small" href="https://vercel.com/account/tokens" target="_blank" rel="noreferrer">Tap Vercel token auth</a>
        </div>
        <input className="live-input" type="password" placeholder="Vercel token" value={vercelToken} onChange={(e) => setVercelToken(e.target.value)} />
        <div className="actions">
          <button onClick={pushVercel}>Push env to Vercel</button>
          <button className="ghost" onClick={() => download("luxor9-setup-state.json", JSON.stringify({ doneSteps, progress, envKeys: Object.keys(env).filter((k) => env[k]) }, null, 2))}>Download setup state</button>
          <button className="ghost" onClick={clearLocal}>Clear local secrets</button>
        </div>
        {status ? <pre className="job-box">{JSON.stringify(status, null, 2)}</pre> : null}
      </section>

      <section className="card">
        <h2>After setup control</h2>
        <div className="live-grid">
          <div className="job-box"><b>Owner control</b><span>Register owner, REQUIRE_AUTH=true, demo tokens off, MCP owner token saved.</span></div>
          <div className="job-box"><b>Tenant scale</b><span>New tenant equals organization, membership, plan, license, connector accounts, MCP token.</span></div>
          <div className="job-box"><b>Worker scale</b><span>Add GPU workers behind WORKER_SERVER_URL queue. Vercel brain stays light.</span></div>
          <div className="job-box"><b>Version scale</b><span>GitHub tag per studio release, timeline snapshot per film, rollback any tenant.</span></div>
        </div>
        <p className="note">Final commands after env push: redeploy Vercel, run npm run db:migrate locally or in CI, register owner, connect one Composio app, run proof film.</p>
      </section>
    </main>
  );
}
