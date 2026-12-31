import test from "node:test";
import assert from "node:assert/strict";
import { higgsfieldPromptPack, scoreProof, createProofPlan } from "../lib/proof.js";
import { planFilmJob } from "../lib/live-studio.js";
test("empty proof score has winner null",()=>{
  const score=scoreProof({});
  assert.equal(score.winner,null);
  assert.equal(score.complete,false);
});
test("proof scores clamp and winner requires complete evidence",()=>{
  const score=scoreProof({luxor9:{identity:99,camera:18,motion:13,audio:13,brand:14,finish:14},higgsfield:{identity:16,camera:19,motion:13,audio:12,brand:10,finish:13}});
  assert.equal(score.luxor9,92);
  assert.equal(score.winner,"LUXOR9");
  const partial=scoreProof({luxor9:{identity:20},higgsfield:{identity:1,camera:1,motion:1,audio:1,brand:1,finish:1}});
  assert.equal(partial.winner,null);
});
test("proof durations match 30 seconds both sides",()=>{
  assert.equal(higgsfieldPromptPack().reduce((a,x)=>a+x.duration,0),30);
  assert.equal(planFilmJob({duration:30}).shots.reduce((a,x)=>a+x.duration,0),30);
  assert.equal(createProofPlan({tenantSlug:"luxor9"}).duration,30);
});
