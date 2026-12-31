
import { planFilmJob } from "./live-studio.js";

export const PROOF_BRIEF = "30 second vertical premium LUXOR9 brand film. Founder in black premium outfit, dark monolith studio, hook crash zoom, confident orbit, dialogue: Wi-Fi off. Mind on. This is LUXOR9. Logo lockup final 3 seconds. Identity, wardrobe, voice and pronunciation locked.";

export const PROOF_CRITERIA = [
  { id: "identity", name: "Identity lock", max: 20 },
  { id: "camera", name: "Camera control", max: 20 },
  { id: "motion", name: "Motion and physics", max: 15 },
  { id: "audio", name: "Voice and lip sync", max: 15 },
  { id: "brand", name: "Brand and logo", max: 15 },
  { id: "finish", name: "Finish quality", max: 15 }
];

export function higgsfieldPromptPack() {
  return [
    { shot: "S01", duration: 5, preset: "crash zoom", prompt: "Vertical 9:16 cinematic crash zoom into confident founder in black premium outfit inside dark monolith studio, dramatic rim light, sharp identity, premium Apple-grade minimalism, no text distortion" },
    { shot: "S02", duration: 6, preset: "360 orbit", prompt: "Vertical 9:16 smooth 360 orbit around same founder, same face, same wardrobe, dark monolith panels, controlled reflections, cinematic lens, stable hands" },
    { shot: "S03", duration: 7, preset: "dolly push dialogue", prompt: "Vertical 9:16 dolly push to close-up, founder says clearly: Wi-Fi off. Mind on. This is LUXOR9. Natural lip sync, confident expression, premium studio light" },
    { shot: "S04", duration: 6, preset: "tracking proof", prompt: "Vertical 9:16 side tracking shot, founder walks past glowing agent command screens, same identity and wardrobe, no warped UI text, cinematic motion" },
    { shot: "S05", duration: 6, preset: "hero lockup", prompt: "Vertical 9:16 hero lockup, founder centered, dark monolith, clean negative space for LUXOR9 logo, premium black and white contrast, final brand frame" }
  ];
}

export function createProofPlan(input) {
  const tenantSlug = input.tenantSlug || "luxor9";
  const brief = input.brief || PROOF_BRIEF;
  const luxorPlan = planFilmJob({ tenantSlug, brief, duration: 30, format: "9:16", publishTargets: ["instagram", "youtube", "linkedin"] });
  return {
    tenantSlug, brief, format: "9:16", duration: 30,
    rules: ["Same brief", "Same reference identity", "Same 5 shots", "No cherry-picked extra retries unless logged", "Score blind by criteria", "Log time, cost, retries and failures"],
    criteria: PROOF_CRITERIA,
    luxor9: { plan: luxorPlan, advantages: ["Blender control every shot", "Agent QA gate", "Version snapshot", "Connector publish", "Tenant approval"] },
    higgsfield: { promptPack: higgsfieldPromptPack(), modelRoute: process.env.HF_MODEL_PATH || "bytedance/seedance-2.0/text-to-video", advantages: ["Fast model access", "Camera preset UX", "Polished generator interface"] }
  };
}

export function scoreProof(input = {}) {
  function total(scores) {
    let complete = true;
    const sum = PROOF_CRITERIA.reduce((acc, c) => {
      const raw = scores ? scores[c.id] : undefined;
      const value = Number(raw);
      if (raw === undefined || raw === null || raw === "" || !Number.isFinite(value)) { complete = false; return acc; }
      return acc + Math.max(0, Math.min(value, c.max));
    }, 0);
    return { sum, complete };
  }
  const luxor = total(input.luxor9);
  const higgs = total(input.higgsfield);
  const complete = luxor.complete && higgs.complete;
  return { luxor9: luxor.sum, higgsfield: higgs.sum, complete, status: complete ? "scored" : "incomplete", winner: !complete ? null : luxor.sum === higgs.sum ? "tie" : luxor.sum > higgs.sum ? "LUXOR9" : "Higgsfield", margin: complete ? Math.abs(luxor.sum - higgs.sum) : null, criteria: PROOF_CRITERIA };
}
