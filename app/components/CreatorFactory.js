
"use client";
import { useEffect, useState } from "react";

export default function CreatorFactory() {
  const [meta, setMeta] = useState(null);
  const [form, setForm] = useState({ brief: "Daily premium video for AI creator brand, hook strong, commercial grade, leads CTA", niche: "AI creator brand", goal: "growth and leads", planId: "creator_pro", durationSec: 60, mode: "commercial", platforms: ["instagram", "linkedin", "canva", "youtube"] });
  const [run, setRun] = useState(null);
  const [growth, setGrowth] = useState(null);
  const [msg, setMsg] = useState("");

  useEffect(() => { fetch("/api/factory").then((r) => r.json()).then(setMeta).catch(() => {}); }, []);

  function togglePlatform(slug) {
    setForm((f) => ({ ...f, platforms: f.platforms.includes(slug) ? f.platforms.filter((p) => p !== slug) : [...f.platforms, slug] }));
  }
  async function connect(slug) {
    const r = await fetch("/api/connectors/oauth", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ tenantSlug: "luxor9", connector: slug }) });
    const data = await r.json();
    if (data.redirectUrl) window.location.href = data.redirectUrl;
    else setMsg(data.error || "Connect failed");
  }
  async function startFactory() {
    setMsg("AI Studio Agent running research to QA audit...");
    const r = await fetch("/api/factory/run", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ tenantSlug: "luxor9", ...form, durationSec: Number(form.durationSec) }) });
    const data = await r.json();
    setRun(data.run || data);
    setMsg(data.run ? "Factory run created. Publish blocked until human approval." : data.error || "Factory failed");
  }
  async function approve(action) {
    const r = await fetch("/api/factory/approve", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ tenantSlug: "luxor9", runId: run ? run.id : null, action }) });
    const data = await r.json();
    setMsg(data.status + ": " + data.next);
  }
  async function auditGrowth() {
    const r = await fetch("/api/factory/growth", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ tenantSlug: "luxor9", platform: "instagram", postId: "demo_post", views: 10000, likes: 800, comments: 90, shares: 140, saves: 220, follows: 65, leads: 18 }) });
    const data = await r.json();
    setGrowth(data.growth);
  }

  return (
    <section className="card" id="creator-factory">
      <h2>Creator and Commercial Ad Factory</h2>
      <p className="note">Single line brief. No skill hassle. Market research, competitor audit, idea, script, Canva cover, video, QA benchmark, version control, human approval, publish, audited growth. Daily cron after one setup.</p>

      <div className="live-grid">
        <label className="note">Single line brief<input className="live-input" value={form.brief} onChange={(e) => setForm({ ...form, brief: e.target.value })} /></label>
        <label className="note">Niche<input className="live-input" value={form.niche} onChange={(e) => setForm({ ...form, niche: e.target.value })} /></label>
        <label className="note">Goal<input className="live-input" value={form.goal} onChange={(e) => setForm({ ...form, goal: e.target.value })} /></label>
        <label className="note">Plan<select className="live-input" value={form.planId} onChange={(e) => setForm({ ...form, planId: e.target.value })}>
          <option value="creator_lite">Creator Lite ₹499 · 30s</option>
          <option value="creator_pro">Creator Pro ₹999 · 60s</option>
          <option value="brand_studio">Brand Studio ₹1999 · 120s</option>
          <option value="premium_film">Premium Film ₹4999 · 300s</option>
        </select></label>
        <label className="note">Duration<select className="live-input" value={form.durationSec} onChange={(e) => setForm({ ...form, durationSec: e.target.value })}>
          <option value="30">30 sec daily reel</option>
          <option value="60">60 sec creator pro</option>
          <option value="120">2 min brand studio</option>
          <option value="300">5 min premium only</option>
        </select></label>
        <label className="note">Mode<select className="live-input" value={form.mode} onChange={(e) => setForm({ ...form, mode: e.target.value })}>
          <option value="social">Social QA 90</option>
          <option value="commercial">Commercial QA 95</option>
          <option value="premium">Premium QA 97</option>
        </select></label>
      </div>

      <h3>Connect social and design</h3>
      <div className="connector-grid">
        {(meta ? meta.connectors : []).map((c) => (
          <article className="connector-card" key={c.slug}>
            <b>{c.name}</b><span>{c.use}</span>
            <label className="note"><input type="checkbox" checked={form.platforms.includes(c.slug)} onChange={() => togglePlatform(c.slug)} /> Include in factory</label>
            <button className="live-btn small" onClick={() => connect(c.slug)}>Connect {c.name}</button>
          </article>
        ))}
      </div>

      <div className="actions">
        <button className="live-btn" onClick={startFactory}>Run AI Studio Agent factory</button>
        <button className="live-btn" onClick={() => approve("approve")}>Approve publish</button>
        <button className="live-btn" onClick={() => approve("request_change")}>Request change version</button>
        <button className="live-btn" onClick={auditGrowth}>Audit growth demo</button>
      </div>
      {msg ? <p className="note">{msg}</p> : null}

      {run && run.factory ? (
        <div className="job-box">
          <b>{run.id}</b>
          <span>Status: {run.status} · Film job: {run.filmJob.id} · Duration: {run.factory.durationSec}s · {run.factory.upgradeNote}</span>
          <span>QA audit: {run.factory.audit.total}/100 · Threshold {run.factory.audit.threshold} · {run.factory.audit.verdict}</span>
          <span>Version: {run.factory.version.version} · Missing assets: {run.factory.version.missing.join(", ") || "none"}</span>
          <span>Schedule IST: {run.factory.scheduleIST.map((s) => s.time + " " + s.phase).join(" · ")}</span>
          <span>7 day angles: {run.factory.sevenDayAngles.map((a) => "Day " + a.day).join(", ")}</span>
        </div>
      ) : null}

      {growth ? <div className="job-box"><b>Audited growth score {growth.score}/100</b><span>Engagement {growth.engagementRate}% · Save {growth.saveRate}% · Share {growth.shareRate}% · Follow {growth.followRate}% · Lead {growth.leadRate}%</span><span>{growth.verdict}. Next: {growth.nextActions.join(", ")}</span></div> : null}

      <h3>Low price, full outcome</h3>
      <div className="live-grid">
        {(meta ? meta.plans : []).map((p) => <div className="job-box" key={p.id}><b>{p.name} ₹{p.priceInr} / ${p.priceUsd}</b><span>{p.maxDurationSec}s max · {p.videosPerDay} video/day · {p.platforms} platforms</span><span>{p.positioning}</span></div>)}
      </div>
    </section>
  );
}
