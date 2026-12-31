import test from "node:test";
import assert from "node:assert/strict";
import { scoreVoiceBenchmark } from "../lib/voice-quality.js";
const good={firstAudioP50Ms:420,firstAudioP95Ms:760,bargeInStopMs:130,falseInterruptionRate:0.01,werHinglish:0.06,pronunciationAccuracy:0.995,taskSuccessRate:0.97,mos:4.4,loudnessErrorLu:0.7};
const eleven={firstAudioP50Ms:500,firstAudioP95Ms:850,bargeInStopMs:180,falseInterruptionRate:0.03,werHinglish:0.09,pronunciationAccuracy:0.98,taskSuccessRate:0.93,mos:4.2,loudnessErrorLu:1.2};
test("voice benchmark incomplete winner null",()=>{
  const score=scoreVoiceBenchmark({luxor9:{},elevenlabs:eleven});
  assert.equal(score.winner,null);
  assert.equal(score.claim,"NOT_APPROVED");
});
test("voice benchmark better claim requires gates and weighted win",()=>{
  const score=scoreVoiceBenchmark({luxor9:good,elevenlabs:eleven});
  assert.equal(score.betterThanElevenLabs,true);
  assert.equal(score.winner,"LUXOR9");
  const slow=scoreVoiceBenchmark({luxor9:{...good,bargeInStopMs:300},elevenlabs:eleven});
  assert.equal(slow.betterThanElevenLabs,false);
  assert.equal(slow.claim,"NOT_APPROVED");
});
