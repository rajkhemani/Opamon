
"use client";
import { useEffect, useState } from "react";

export default function LiveStudio({ tenants }) {
  const tenantOptions = (tenants && tenants.length ? tenants : [{ slug: "luxor9", name: "LUXOR9" }]).map((t) => ({ slug: t.slug || t.id || "luxor9", name: t.name || t.slug || "Tenant" }));
  const [tenantSlug, setTenantSlug] = useState(tenantOptions[0].slug);
  const [message, setMessage] = useState("Create 30 second LUXOR9 film, Blender every shot, publish to Instagram and YouTube after approval");
  const [chat, setChat] = useState([{ agent: "Chief of Staff", text: "Live studio ready. Give brief, connect apps, or start one-click film job." }]);
  const [connectors, setConnectors] = useState([]);
  const [brief, setBrief] = useState("Premium 30 second brand film: hook crash zoom, identity lock, Blender orbit, voice lock, logo lockup, QA 95 plus");
  const [job, setJob] = useState(null);
  const [busy, setBusy] = useState("");

  async function loadConnectors(slug) {
    const r = await fetch("/api/connectors/oauth?tenant=" + encodeURIComponent(slug));
    const data = await r.json();
    setConnectors(data.connectors || []);
  }
  useEffect(() => { loadConnectors(tenantSlug); }, [tenantSlug]);

  async function sendChat() {
    setBusy("chat");
    setChat((c) => [...c, { agent: "You", text: message }]);
    try {
      const r = await fetch("/api/agent/stream", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ tenantSlug, message }) });
      const text = await r.text();
      const lines = text.split("\n").filter((l) => l.startsWith("data: "));
      for (const line of lines) {
        const ev = JSON.parse(line.slice(6));
        if (ev.type !== "done") setChat((c) => [...c, { agent: ev.agent, text: ev.text }]);
        else setChat((c) => [...c, { agent: ev.agent, text: ev.text }]);
      }
    } catch (e) {
      setChat((c) => [...c, { agent: "Chief of Staff", text: "Stream failed. Check /api/agent/chat." }]);
    }
    setBusy("");
  }

  async function connect(slug) {
    setBusy(slug);
    const r = await fetch("/api/connectors/oauth", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ tenantSlug, connector: slug }) });
    const data = await r.json();
    setChat((c) => [...c, { agent: "Connector Ops", text: data.mode + " OAuth started for " + slug + " under tenant " + tenantSlug }]);
    if (data.redirectUrl) window.open(data.redirectUrl, "_blank");
    setBusy("");
  }

  async function startFilm() {
    setBusy("film");
    const r = await fetch("/api/film-jobs", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ tenantSlug, brief, duration: 30, format: "9:16", publishTargets: ["instagram", "youtube", "linkedin"] }) });
    const data = await r.json();
    setJob(data);
    setChat((c) => [...c, { agent: "Chief of Staff", text: "Film job " + data.job.id + " queued. Publish gate active. Worker: " + data.worker.status }]);
    setBusy("");
  }

  return (
    <section className="card" id="live-studio">
      <h2>Live Studio · Agent Chat, OAuth, MCP, One-Click Film</h2>
      <p className="note">Tenant scoped by design. Chat streams Chief of Staff and subagent events. Connector buttons start per-tenant OAuth. Hosted MCP lives at /api/mcp with bearer tenant token. Film job goes brief to publish plan with approval gates.</p>
      <label className="note">Tenant</label>
      <select className="live-input" value={tenantSlug} onChange={(e) => setTenantSlug(e.target.value)}>
        {tenantOptions.map((t) => <option key={t.slug} value={t.slug}>{t.name} · {t.slug}</option>)}
      </select>

      <div className="live-grid">
        <div>
          <h3>Live agent chat</h3>
          <div className="chat-box">
            {chat.map((m, i) => <div className="chat-msg" key={i}><b>{m.agent}</b><span>{m.text}</span></div>)}
          </div>
          <textarea className="live-input" rows="3" value={message} onChange={(e) => setMessage(e.target.value)} />
          <button className="live-btn" onClick={sendChat} disabled={busy === "chat"}>{busy === "chat" ? "Streaming..." : "Send to Chief of Staff"}</button>
        </div>

        <div>
          <h3>One-click film job</h3>
          <textarea className="live-input" rows="4" value={brief} onChange={(e) => setBrief(e.target.value)} />
          <button className="live-btn" onClick={startFilm} disabled={busy === "film"}>{busy === "film" ? "Creating job..." : "Brief to publish job"}</button>
          {job ? <div className="job-box"><b>{job.job.id}</b><span>Status: {job.job.status} · Worker: {job.worker.status} · QA gate: {job.job.qaThreshold}+</span><span>Shots: {job.job.shots.map((s) => s.id + " " + s.preset).join(" · ")}</span><span>Publish: {job.job.publishTargets.join(", ")} after approval</span></div> : null}
          <p className="note">Hosted MCP demo token: demo_luxor9_owner. Disable demo tokens in production with ALLOW_DEMO_TOKENS=false.</p>
        </div>
      </div>

      <h3 style={{ marginTop: 22 }}>Connector OAuth per tenant</h3>
      <div className="connector-grid">
        {connectors.map((c) => (
          <div className="connector-card" key={c.slug}>
            <b>{c.name}</b><span>{c.category} · {c.status}</span><small>{c.purpose}</small>
            <button className="live-btn small" onClick={() => connect(c.slug)} disabled={busy === c.slug}>{busy === c.slug ? "Opening..." : "Connect " + c.name}</button>
          </div>
        ))}
      </div>
    </section>
  );
}
