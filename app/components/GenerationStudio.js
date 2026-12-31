
"use client";
import { useEffect, useState } from "react";

export default function GenerationStudio() {
  const [meta, setMeta] = useState(null);
  const [form, setForm] = useState({ brief: "HTML website product demo video banao same brand kit", modeId: "html_to_video_hyperframes", templateId: "saas_product_demo", language: "Hindi Hinglish" });
  const [job, setJob] = useState(null);
  const [msg, setMsg] = useState("");
  useEffect(() => { fetch("/api/generation").then((r) => r.json()).then(setMeta).catch(() => {}); }, []);
  async function runTemplate() {
    const r = await fetch("/api/templates/run", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ tenantSlug: "luxor9", ...form }) });
    const data = await r.json();
    setJob(data.job || data);
    setMsg(data.job ? "Template job created with locked brain. Approval required." : data.error || "Failed");
  }
  return (
    <section className="card" id="generation-studio">
      <h2>Generation Modes + Template Factory</h2>
      <p className="note">Text to image, image to video, text to video, HTML video HyperFrames, bloodmotion, Bloodshot, NVIDIA nano-code2video, Remotion React, Motion Canvas TypeScript, Manim Python, website templates. User template select kare, brain variables fill karega.</p>
      <div className="live-grid">
        <label className="note">Brief<input className="live-input" value={form.brief} onChange={(e) => setForm({ ...form, brief: e.target.value })} /></label>
        <label className="note">Mode<select className="live-input" value={form.modeId} onChange={(e) => setForm({ ...form, modeId: e.target.value })}>{(meta ? meta.modes : []).map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}</select></label>
        <label className="note">Template<select className="live-input" value={form.templateId} onChange={(e) => setForm({ ...form, templateId: e.target.value })}>{(meta ? meta.templates : []).map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}</select></label>
        <label className="note">Language<input className="live-input" value={form.language} onChange={(e) => setForm({ ...form, language: e.target.value })} /></label>
      </div>
      <div className="actions"><button className="live-btn" onClick={runTemplate}>Run template with locked brain</button></div>
      {msg ? <p className="note">{msg}</p> : null}
      {job && job.route ? <div className="job-box"><b>{job.id} · {job.route.mode.name} · {job.route.template.name}</b><span>Worker: {job.route.mode.worker} · Command: {job.route.mode.command}</span><span>Outputs: {job.outputs.join(", ")} · Fallback: {job.route.fallbackModes.map((m) => m.name).join(", ")}</span>{job.route.experimentalWarning ? <span>{job.route.experimentalWarning}</span> : null}</div> : null}
      <h3>Research findings integrated</h3>
      <div className="live-grid">{(meta ? meta.research : []).map((r) => <div className="job-box" key={r.id}><b>{r.name} · {r.date}</b><span>{r.finding}</span><span>Status: {r.status}. Use: {r.use}</span></div>)}</div>
      <h3>Templates user can pick</h3>
      <div className="connector-grid">{(meta ? meta.templates : []).map((t) => <article className="connector-card" key={t.id}><b>{t.name}</b><span>{t.category} · {t.language} · {t.format} · {t.durationSec}s</span><small>Outputs: {t.outputs.join(", ")} · Plan: {t.plan} · QA {t.quality}</small><button className="live-btn small" onClick={() => setForm({ ...form, templateId: t.id, modeId: t.mode })}>Use template</button></article>)}</div>
    </section>
  );
}
