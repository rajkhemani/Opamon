
"use client";

import { useMemo, useState } from "react";
import AuthPanel from "@/app/components/AuthPanel";
import LiveStudio from "@/app/components/LiveStudio";
import ProofFilm from "@/app/components/ProofFilm";
import CreatorFactory from "@/app/components/CreatorFactory";
import BrainLayer from "@/app/components/BrainLayer";
import GenerationStudio from "@/app/components/GenerationStudio";
import WorldLanguages from "@/app/components/WorldLanguages";
import { PRESETS, JOB_TYPES, STATUS_FLOW, SEED_SHOTS, QUOTA, QA_AREAS, makeJob } from "@/lib/engine";
import { TENANTS } from "@/lib/tenancy";

export default function Home() {
  const [shots, setShots] = useState(SEED_SHOTS);
  const [title, setTitle] = useState("Founder command moment");
  const [type, setType] = useState("identity_orbit");
  const [preset, setPreset] = useState("orbit_360");
  const [duration, setDuration] = useState(5);
  const [qa, setQa] = useState({ identity: 18, camera: 18, motion: 13, audio: 14, brand: 15, finish: 14 });
  const [health, setHealth] = useState("Not checked yet");

  const totalDuration = useMemo(() => shots.reduce((sum, s) => sum + Number(s.duration || 0), 0), [shots]);
  const qaTotal = useMemo(() => QA_AREAS.reduce((sum, a) => sum + Number(qa[a.id] || 0), 0), [qa]);
  const queued = shots.filter((s) => s.status === "queued").length;

  function addShot() {
    const job = makeJob({ title, type, preset, duration });
    setShots([job, ...shots]);
  }

  function advance(id) {
    setShots(shots.map((s) => {
      if (s.id !== id) return s;
      const i = STATUS_FLOW.indexOf(s.status);
      return { ...s, status: STATUS_FLOW[Math.min(i + 1, STATUS_FLOW.length - 1)] };
    }));
  }

  function removeShot(id) {
    setShots(shots.filter((s) => s.id !== id));
  }

  function exportTimeline() {
    const data = {
      project: "luxor9_demo30",
      format: "9:16",
      fps: 30,
      totalDuration,
      shots: shots.map((s) => ({ id: s.id, title: s.title, file: "shots/" + s.id + ".mp4", duration: s.duration, status: s.status, worker: s.worker, model: s.model, preset: s.preset })),
      voice: "audio/voice_locked.wav",
      music: "audio/music.mp3",
      logo: "bible/brand/logo_white.png",
      logo_from_sec: Math.max(totalDuration - 3, 0),
      output: "exports/luxor9_9x16.mp4"
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "timeline.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  async function checkHealth() {
    try {
      const res = await fetch("/api/health");
      const data = await res.json();
      setHealth(data.mode + " mode, workers configured: " + data.configuredWorkers + " of 4");
    } catch (e) {
      setHealth("Health check failed");
    }
  }

  return (
    <main>
      <header className="hero">
        <div>
          <p className="eyebrow">LUXOR9 BRAND STUDIO</p>
          <h1>Lite Cloud Video Engine</h1>
          <p className="sub">Phone control. Vercel brain. Kaggle free GPU factory. ZeroGPU hero shot. GitHub Actions FFmpeg finish. Zero cost route by default.</p>
          <div className="actions">
            <button onClick={exportTimeline}>Export timeline.json</button>
            <button className="ghost" onClick={checkHealth}>Check cloud health</button>
          </div>
          <p className="note">{health}</p>
        </div>
        <div className="monolith">
          <span>9</span>
          <p>Wi-Fi off.<br />Mind on.</p>
        </div>
      </header>

      <section className="grid stats">
        <div className="card"><p>Total duration</p><strong>{totalDuration}s</strong><span>Current timeline</span></div>
        <div className="card"><p>Queued jobs</p><strong>{queued}</strong><span>Waiting for worker</span></div>
        <div className="card"><p>QA score</p><strong>{qaTotal} / 100</strong><span>{qaTotal >= 95 ? "Paid brand gate passed" : qaTotal >= 90 ? "Social gate passed" : "Fix before publish"}</span></div>
        <div className="card"><p>Route cost</p><strong>0</strong><span>Free quota engineering</span></div>
      </section>

      <section className="grid two">
        <div className="card">
          <h2>Create shot job</h2>
          <label>Shot title<input value={title} onChange={(e) => setTitle(e.target.value)} /></label>
          <label>Job type
            <select value={type} onChange={(e) => setType(e.target.value)}>
              {JOB_TYPES.map((j) => <option key={j.id} value={j.id}>{j.name}</option>)}
            </select>
          </label>
          <label>Camera preset
            <select value={preset} onChange={(e) => setPreset(e.target.value)}>
              {PRESETS.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          </label>
          <label>Duration seconds<input type="number" min="1" max="30" value={duration} onChange={(e) => setDuration(e.target.value)} /></label>
          <button onClick={addShot}>Route and queue shot</button>
          <p className="note">Router chooses worker by job type. Dialogue goes to free flagship plate, identity orbit to Kaggle VACE Phantom, hero to ZeroGPU, finish to GitHub Actions.</p>
        </div>

        <div className="card">
          <h2>Quota ledger</h2>
          {QUOTA.map((q) => (
            <div className="quota" key={q.name}>
              <div><span>{q.name}</span><b>{q.used} / {q.total} {q.unit}</b></div>
              <div className="bar"><i style={{ width: Math.min((q.used / q.total) * 100, 100) + "%" }} /></div>
            </div>
          ))}
          <p className="note">Edit quota in lib/engine.js for demo. Connect database later for live team quota.</p>
        </div>
      </section>

      <section className="card">
        <h2>Shot queue</h2>
        <div className="shots">
          {shots.map((s) => (
            <article className="shot" key={s.id}>
              <div>
                <p className="eyebrow">{s.id} · {s.duration}s · {s.preset}</p>
                <h3>{s.title}</h3>
                <p>{s.worker}</p>
                <span>{s.model}</span>
              </div>
              <div className="shotActions">
                <b>{s.status}</b>
                <button className="small" onClick={() => advance(s.id)}>Advance gate</button>
                <button className="small ghost" onClick={() => removeShot(s.id)}>Remove</button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="grid two">
        <div className="card">
          <h2>Camera preset library</h2>
          <div className="presets">
            {PRESETS.map((p) => (
              <button className="preset" key={p.id} onClick={() => setPreset(p.id)}>
                <b>{p.name}</b>
                <span>{p.camera}</span>
                <small>{p.route} · {p.duration}s</small>
              </button>
            ))}
          </div>
        </div>

        <div className="card">
          <h2>QA score gate</h2>
          {QA_AREAS.map((a) => (
            <label key={a.id}>{a.name} · {qa[a.id]} / {a.max}
              <input type="range" min="0" max={a.max} value={qa[a.id]} onChange={(e) => setQa({ ...qa, [a.id]: Number(e.target.value) })} />
            </label>
          ))}
          <p className="note">Gate rule: 90 plus for social, 95 plus for paid brand film. Every score below 95 creates one mistake register entry.</p>
        </div>
      </section>

      <section className="grid workers">
        <div className="card"><h3>Vercel</h3><p>Control plane, dashboard, API routes, webhook receiver.</p><span>Deploy this repo</span></div>
        <div className="card"><h3>Kaggle</h3><p>Batch GPU factory. Manual notebook start, queue render, download, stop.</p><span>workers/kaggle_worker.ipynb</span></div>
        <div className="card"><h3>HF ZeroGPU</h3><p>Hero shot Space. One approved shot button.</p><span>workers/hf_space/app.py</span></div>
        <div className="card"><h3>GitHub Actions</h3><p>FFmpeg finishing room for logo, subtitles, loudness and exports.</p><span>.github/workflows/finish.yml</span></div>
      </section>

      <footer>
        <p>LUXOR9 Lite Cloud · Scalable path: add database, object storage and queue without changing job format.</p>
      </footer>
    <section className="card"><h2>One-Time Setup Kit</h2><p className="note">Tap auth links step by step, paste keys once, push env to Vercel, lockdown, then control tenants, workers, connectors and MCP.</p><a className="live-btn" href="/setup">Open setup wizard</a></section>

      <AuthPanel />

      <LiveStudio tenants={TENANTS} />

      <CreatorFactory />

      <BrainLayer />

      <GenerationStudio />

      <WorldLanguages />

      <ProofFilm /></main>
  );
}
