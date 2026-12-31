export const VOICE_QUALITY_GATES = [
  { id: "firstAudioP50Ms", label: "First audio p50", threshold: 450, direction: "lower", weight: 15 },
  { id: "firstAudioP95Ms", label: "First audio p95", threshold: 800, direction: "lower", weight: 10 },
  { id: "bargeInStopMs", label: "Barge-in stop", threshold: 150, direction: "lower", weight: 15 },
  { id: "falseInterruptionRate", label: "False interruption rate", threshold: 0.02, direction: "lower", weight: 10 },
  { id: "werHinglish", label: "Hinglish WER", threshold: 0.08, direction: "lower", weight: 10 },
  { id: "pronunciationAccuracy", label: "Pronunciation accuracy", threshold: 0.99, direction: "higher", weight: 10 },
  { id: "taskSuccessRate", label: "Task success rate", threshold: 0.95, direction: "higher", weight: 15 },
  { id: "mos", label: "Blind MOS", threshold: 4.3, direction: "higher", weight: 10 },
  { id: "loudnessErrorLu", label: "Loudness error LU", threshold: 1, direction: "lower", weight: 5 }
];

function metricValue(scores, id) {
  const raw = scores ? scores[id] : undefined;
  const value = Number(raw);
  return raw === undefined || raw === null || raw === "" || !Number.isFinite(value) ? null : value;
}

export function scoreVoiceBenchmark(input = {}) {
  const detail = {};
  const missing = [];
  let luxorPoints = 0;
  let elevenPoints = 0;
  let gatesPassed = true;
  for (const gate of VOICE_QUALITY_GATES) {
    const luxor = metricValue(input.luxor9, gate.id);
    const eleven = metricValue(input.elevenlabs, gate.id);
    if (luxor === null || eleven === null) {
      missing.push(gate.id);
      detail[gate.id] = { luxor9: luxor, elevenlabs: eleven, gatePassed: false, winner: null };
      gatesPassed = false;
      continue;
    }
    const gatePassed = gate.direction === "lower" ? luxor <= gate.threshold : luxor >= gate.threshold;
    if (!gatePassed) gatesPassed = false;
    let winner = "tie";
    if (luxor !== eleven) {
      winner = gate.direction === "lower" ? (luxor < eleven ? "LUXOR9" : "ElevenLabs") : (luxor > eleven ? "LUXOR9" : "ElevenLabs");
    }
    if (winner === "LUXOR9") luxorPoints += gate.weight;
    if (winner === "ElevenLabs") elevenPoints += gate.weight;
    detail[gate.id] = { luxor9: luxor, elevenlabs: eleven, threshold: gate.threshold, direction: gate.direction, gatePassed, winner, weight: gate.weight };
  }
  const complete = missing.length === 0;
  const betterThanElevenLabs = complete && gatesPassed && luxorPoints > elevenPoints;
  return {
    complete,
    missing,
    gatesPassed: complete ? gatesPassed : false,
    luxorPoints,
    elevenPoints,
    betterThanElevenLabs,
    winner: !complete ? null : betterThanElevenLabs ? "LUXOR9" : elevenPoints > luxorPoints ? "ElevenLabs" : "tie",
    claim: betterThanElevenLabs ? "APPROVED_FOR_BENCHMARK_SCOPE" : "NOT_APPROVED",
    detail,
    gates: VOICE_QUALITY_GATES
  };
}
