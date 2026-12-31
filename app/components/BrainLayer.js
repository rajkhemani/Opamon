
"use client";
import { useEffect, useState } from "react";

export default function BrainLayer() {
  const [brain, setBrain] = useState(null);
  const [plugins, setPlugins] = useState(null);
  const [form, setForm] = useState({ brandName: "LUXOR9", voice: "Hindi voiceover, English subtitles, confident founder tone", offer: "AI creator and commercial ad factory", cta: "DM LUXOR9" });
  const [msg, setMsg] = useState("");
  const [context, setContext] = useState(null);

  useEffect(() => {
    fetch("/api/brain?tenant=luxor9").then((r) => r.json()).then(setBrain).catch(() => {});
    fetch("/api/mcp/plugins").then((r) => r.json()).then(setPlugins).catch(() => {});
  }, []);

  async function saveBrain(explicit) {
    const r = await fetch("/api/brain/profile", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ tenantSlug: "luxor9", ...form, explicitUserChange: Boolean(explicit) }) });
    const data = await r.json();
    setBrain(data);
    setMsg(data.status || data.error || "Brain saved");
  }
  async function dailyContext() {
    const r = await fetch("/api/brain/context", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ tenantSlug: "luxor9", brief: "Aaj daily video banao same brand kit same flow" }) });
    const data = await r.json();
    setContext(data.context);
    setMsg(data.context ? data.context.agentInstruction : "Context failed");
  }
  async function inferredChange() {
    const r = await fetch("/api/brain/memory", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ tenantSlug: "luxor9", type: "brand_kit", field: "brandKit.colors", value: ["red"], source: "agent_inferred", text: "brand kit color maybe red" }) });
    const data = await r.json();
    setMsg("Inferred change: " + data.result.status + ". " + data.result.reason);
  }
  async function explicitChange() {
    const r = await fetch("/api/brain/memory", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ tenantSlug: "luxor9", type: "brand_kit", field: "brandKit.cta", value: form.cta, source: "explicit_user_change", explicitUserChange: true, text: "user said change CTA" }) });
    const data = await r.json();
    setMsg("Explicit change: " + data.result.status + " " + (data.result.profile ? data.result.profile.version : ""));
  }
  async function installPlugin(clientId) {
    const r = await fetch("/api/mcp/plugins/install", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ tenantSlug: "luxor9", clientId }) });
    const data = await r.json();
    setMsg(data.install ? data.install.clientName + " config ready. Scopes: " + data.install.scopes.join(", ") : data.error);
  }

  return (
    <section className="card" id="brain-layer">
      <h2>Graded Brain Memory + MCP Plugins</h2>
      <p className="note">First time brand kit setup once. Next time no restart. Same flow, same quality gates daily. Change only when user explicitly says change.</p>
      <div className="live-grid">
        {(brain && brain.grades ? brain.grades : []).map((g) => <div className="job-box" key={g.grade}><b>{g.grade} {g.name}</b><span>{g.stores}</span><span>{g.changePolicy}</span></div>)}
      </div>
      <h3>First time brand kit lock</h3>
      <div className="live-grid">
        <label className="note">Brand name<input className="live-input" value={form.brandName} onChange={(e) => setForm({ ...form, brandName: e.target.value })} /></label>
        <label className="note">Voice lock<input className="live-input" value={form.voice} onChange={(e) => setForm({ ...form, voice: e.target.value })} /></label>
        <label className="note">Offer lock<input className="live-input" value={form.offer} onChange={(e) => setForm({ ...form, offer: e.target.value })} /></label>
        <label className="note">CTA lock<input className="live-input" value={form.cta} onChange={(e) => setForm({ ...form, cta: e.target.value })} /></label>
      </div>
      <div className="actions">
        <button className="live-btn" onClick={() => saveBrain(false)}>Lock brain first setup</button>
        <button className="live-btn" onClick={dailyContext}>Use same brain today</button>
        <button className="live-btn" onClick={inferredChange}>Test inferred change block</button>
        <button className="live-btn" onClick={explicitChange}>Apply explicit user change</button>
      </div>
      {msg ? <p className="note">{msg}</p> : null}
      {context ? <div className="job-box"><b>{context.brainVersion} · restart required: {String(context.restartRequired)}</b><span>{context.agentInstruction}</span><span>Preserved platforms: {context.preserved.flow.platforms.join(", ")} · QA commercial {context.preserved.quality.commercialThreshold}</span></div> : null}
      <h3>Connect other AI agents</h3>
      <p className="note">MCP URL: /api/mcp · Tools, resources, prompts · Tenant token scoped · External agent cannot change locked brain or publish without approval.</p>
      <div className="connector-grid">
        {(plugins && plugins.manifest ? plugins.manifest.externalAgents : []).map((a) => (
          <article className="connector-card" key={a.id}><b>{a.name}</b><span>{a.method}</span><small>{a.benefit}</small><button className="live-btn small" onClick={() => installPlugin(a.id)}>Prepare {a.name} plugin</button></article>
        ))}
      </div>
      {plugins ? <pre className="job-box">{JSON.stringify(plugins.configs.cursor, null, 2)}</pre> : null}
    </section>
  );
}
