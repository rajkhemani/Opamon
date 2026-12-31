
"use client";
import { useEffect, useMemo, useState } from "react";

const QUICK = ["hi-IN","hi-Latn-IN","en-IN","ar-AE","ur-PK","es-MX","pt-BR","bn-IN","ta-IN","te-IN","mr-IN","fr-FR","de-DE","ja-JP","ko-KR","zh-Hans-CN","ins-IN"];

export default function WorldLanguages() {
  const [meta, setMeta] = useState(null);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(["hi-IN","en-IN","ar-AE","ur-PK","es-MX","pt-BR"]);
  const [mode, setMode] = useState("native_first");
  const [brief, setBrief] = useState("Same commercial ad all world languages native voice captions");
  const [job, setJob] = useState(null);
  const [msg, setMsg] = useState("");
  useEffect(() => { fetch("/api/languages?limit=80").then((r) => r.json()).then(setMeta).catch(() => {}); }, []);
  useEffect(() => {
    const t = setTimeout(() => {
      fetch("/api/languages?limit=80&q=" + encodeURIComponent(query)).then((r) => r.json()).then(setMeta).catch(() => {});
    }, 250);
    return () => clearTimeout(t);
  }, [query]);
  const stats = meta ? meta.stats : null;
  const selectedText = useMemo(() => selected.join(", "), [selected]);
  function toggle(tag) { setSelected((prev) => prev.includes(tag) ? prev.filter((x) => x !== tag) : [...prev, tag]); }
  async function run(all) {
    const r = await fetch("/api/languages/run", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ tenantSlug: "luxor9", brief, languageMode: mode, sourceLanguage: "hi-IN", targetLanguages: all ? ["all"] : selected, batchSize: 24 }) });
    const data = await r.json();
    setJob(data.job || data);
    setMsg(data.job ? "Language job created. First batch ready, remaining queued by wave. Human approval required." : data.error || "Failed");
  }
  return (
    <section className="card" id="world-languages">
      <h2>All World Languages Factory</h2>
      <p className="note">Every language enters one registry: ISO 639 and BCP 47 tag, native script, voice route, captions, dubbing, website locale, metadata and QA. Tier A native production, Tier B assisted, Tier C long-tail queue, Tier S sign and accessibility.</p>
      {stats ? <div className="live-grid">
        <div className="job-box"><b>{stats.registeredLanguages} registered languages</b><span>{stats.localeVariants} locale variants, {stats.scripts} scripts</span></div>
        <div className="job-box"><b>Tier A {stats.byTier.A || 0} · Tier B {stats.byTier.B || 0}</b><span>Tier C {stats.byTier.C || 0} long-tail · Tier S {stats.byTier.S || 0} sign</span></div>
        <div className="job-box"><b>RTL {stats.byDirection.rtl || 0} languages</b><span>Arabic, Urdu, Persian, Hebrew, Pashto, Sorani layout audit</span></div>
        <div className="job-box"><b>Custom tag accepted</b><span>Any ISO 639-3 or BCP 47 tag becomes Tier C until reviewer and voice are added</span></div>
      </div> : null}
      <div className="live-grid">
        <label className="note">Brief<input className="live-input" value={brief} onChange={(e) => setBrief(e.target.value)} /></label>
        <label className="note">Mode<select className="live-input" value={mode} onChange={(e) => setMode(e.target.value)}><option value="native_first">Native first video</option><option value="dubbing">Dubbing</option><option value="subtitles">Subtitles only</option><option value="website_i18n">Website i18n</option><option value="audio_first">Audio first</option></select></label>
        <label className="note">Search language<input className="live-input" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Arabic, Tamil, Sorani, ASL, ar-AE" /></label>
        <label className="note">Selected targets<input className="live-input" value={selectedText} readOnly /></label>
      </div>
      <div className="connector-grid">{QUICK.map((tag) => <button key={tag} className="live-btn small" onClick={() => toggle(tag)}>{selected.includes(tag) ? "✓ " : ""}{tag}</button>)}</div>
      <div className="actions"><button className="live-btn" onClick={() => run(false)}>Run selected languages</button><button className="live-btn" onClick={() => run(true)}>Queue all world languages</button></div>
      {msg ? <p className="note">{msg}</p> : null}
      {job && job.languagePack ? <div className="job-box"><b>{job.id} · {job.languagePack.mode} · {job.languagePack.totalRequested} requested</b><span>First batch {job.languagePack.firstBatch}, remaining queued {job.languagePack.remainingQueued}. Source {job.languagePack.source.tag}.</span><span>{job.languagePack.honestLimit}</span></div> : null}
      {job && job.languagePack ? <div className="connector-grid">{job.languagePack.packs.slice(0, 12).map((p) => <article className="connector-card" key={p.tag}><b>{p.language} · {p.tag}</b><span>{p.nativeName} · Tier {p.tier} · {p.script} · {p.direction}</span><small>{p.outputs.join(", ")} · {p.status}</small></article>)}</div> : null}
      <h3>Language registry</h3>
      <div className="connector-grid">{(meta ? meta.languages : []).slice(0, 36).map((l) => <article className="connector-card" key={l.bcp47 + l.code}><b>{l.name} · {l.bcp47}</b><span>{l.nativeName} · {l.region}</span><small>Tier {l.tier} · {l.script} · {l.direction}</small><button className="live-btn small" onClick={() => toggle(l.bcp47)}>Toggle target</button></article>)}</div>
    </section>
  );
}
