
"use client";
import { useState } from "react";
const criteria = [["identity","Identity",20],["camera","Camera",20],["motion","Motion",15],["audio","Audio",15],["brand","Brand",15],["finish","Finish",15]];
export default function ProofFilm() {
  const [run, setRun] = useState(null);
  const [scores, setScores] = useState({ luxor9: { identity: 18, camera: 19, motion: 13, audio: 13, brand: 14, finish: 14 }, higgsfield: { identity: 17, camera: 18, motion: 13, audio: 12, brand: 12, finish: 13 } });
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);
  async function start() {
    setBusy(true);
    const r = await fetch("/api/proof/run", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ tenantSlug: "luxor9" }) });
    const data = await r.json();
    setRun(data.run || data);
    setBusy(false);
  }
  async function score() {
    const r = await fetch("/api/proof/score", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ tenantSlug: "luxor9", proofId: run ? run.id : null, ...scores }) });
    const data = await r.json();
    setResult(data.result);
  }
  function setScore(side, key, value) { setScores((s) => ({ ...s, [side]: { ...s[side], [key]: Number(value) } })); }
  return (
    <section className="card" id="proof-film">
      <h2>Higgsfield vs LUXOR9 Proof Film</h2>
      <p className="note">Same brief, same 5 shots, same scorecard. LUXOR9 side creates persisted one-click film job. Higgsfield side submits API job when HF keys and funded balance are configured, otherwise prompt pack is ready and status stays honest.</p>
      <button className="live-btn" onClick={start} disabled={busy}>{busy ? "Running proof job..." : "Run proof film job"}</button>
      {run ? <div className="job-box"><b>{run.id}</b><span>Status: {run.status} · Persistence: {run.persistence}</span><span>LUXOR9 job: {run.luxor9.jobId} · {run.luxor9.status}</span><span>Higgsfield: {run.higgsfield.status}</span><span>{run.higgsfield.note || ""}</span></div> : null}
      <div className="live-grid">
        {["luxor9","higgsfield"].map((side) => (
          <div key={side}><h3>{side === "luxor9" ? "LUXOR9 score" : "Higgsfield score"}</h3>
            {criteria.map(([key,label,max]) => <label className="note" key={key}>{label} / {max}<input className="live-input" type="number" min="0" max={max} value={scores[side][key]} onChange={(e) => setScore(side,key,e.target.value)} /></label>)}
          </div>
        ))}
      </div>
      <button className="live-btn" onClick={score}>Save scorecard</button>
      {result ? <p className="note">Winner: {result.winner} · LUXOR9 {result.luxor9}/100 · Higgsfield {result.higgsfield}/100 · Margin {result.margin}</p> : null}
    </section>
  );
}
