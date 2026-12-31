import test from "node:test";
import assert from "node:assert/strict";
import { detectChangeIntent, createBrainProfile, gradeMemoryItem, applyMemoryChange, resolveDailyBrainContext, brainScore } from "../lib/brain-layer.js";
test("change intent avoids substring false positives",()=>{
  assert.equal(detectChangeIntent("unchanged logo use karo").changeIntent,false);
  assert.equal(detectChangeIntent("exchange rate video").changeIntent,false);
  assert.equal(detectChangeIntent("logo change karo").changeIntent,true);
  assert.equal(detectChangeIntent("daily video banao").changeIntent,false);
});
test("locked brain fields become candidates without explicit change",()=>{
  const profile=createBrainProfile({tenantSlug:"luxor9"});
  assert.equal(gradeMemoryItem({field:"brandKit"}).grade,"G2");
  assert.equal(gradeMemoryItem({field:"flow"}).grade,"G3");
  assert.equal(gradeMemoryItem({field:"quality"}).grade,"G5");
  const result=applyMemoryChange(profile,{field:"brandKit",value:{name:"HACK"},source:"external_agent_inferred"});
  assert.equal(result.applied,false);
  assert.equal(result.status,"candidate_needs_user_confirmation");
});
test("explicit change creates new brain version and unsafe field blocked",()=>{
  const profile=createBrainProfile({tenantSlug:"luxor9"});
  const ok=applyMemoryChange(profile,{field:"brandKit.cta",value:"DM PROOF",source:"explicit_user_change",explicitUserChange:true});
  assert.equal(ok.applied,true);
  assert.equal(ok.profile.brandKit.cta,"DM PROOF");
  const bad=applyMemoryChange(profile,{field:"__proto__.polluted",value:true,source:"explicit_user_change",explicitUserChange:true});
  assert.equal(bad.applied,false);
  assert.equal({}.polluted,undefined);
});
test("daily context preserves brain and score is complete",()=>{
  const profile=createBrainProfile({tenantSlug:"luxor9"});
  const ctx=resolveDailyBrainContext(profile,{brief:"today reel"});
  assert.equal(ctx.restartRequired,false);
  assert.equal(ctx.preserved.brandKit.name,profile.brandKit.name);
  assert.equal(brainScore(profile).score,100);
});
