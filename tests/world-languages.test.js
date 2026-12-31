import test from "node:test";
import assert from "node:assert/strict";
import { WORLD_LANGUAGES, normalizeLanguageTag, getLanguage, searchLanguages, languageStats, planLanguagePack, languageQaAudit } from "../lib/world-languages.js";
test("language registry has unique bcp47 and valid tiers",()=>{
  const stats=languageStats();
  assert.equal(stats.registeredLanguages, WORLD_LANGUAGES.length);
  assert.equal(new Set(WORLD_LANGUAGES.map((x)=>x.bcp47.toLowerCase())).size, WORLD_LANGUAGES.length);
  assert.ok(WORLD_LANGUAGES.every((x)=>["A","B","C","S"].includes(x.tier)));
  assert.ok(WORLD_LANGUAGES.every((x)=>/^[a-z]{2,3}$/.test(x.code)));
});
test("aliases resolve after lowercase compaction",()=>{
  assert.equal(normalizeLanguageTag("Hinglish"),"hi-Latn-IN");
  assert.equal(normalizeLanguageTag("gulf Arabic"),"afb-AE");
  assert.equal(normalizeLanguageTag("Portuguese Brazil"),"pt-BR");
  assert.equal(normalizeLanguageTag("Spanish Mexico"),"es-MX");
  assert.equal(normalizeLanguageTag("English India"),"en-IN");
  assert.equal(normalizeLanguageTag("Punjabi Pakistan"),"pa-Arab-PK");
});
test("rtl and tier profiles are honest",()=>{
  assert.equal(getLanguage("ar-AE").direction,"rtl");
  assert.equal(getLanguage("ur-PK").direction,"rtl");
  assert.equal(getLanguage("hi-IN").tier,"A");
  assert.equal(getLanguage("isl").tier,"S");
});
test("search and batch limits are clamped",()=>{
  assert.equal(searchLanguages("",0).length,0);
  assert.equal(searchLanguages("",-1).length,0);
  assert.ok(searchLanguages("arab",5).length<=5);
  const plan=planLanguagePack({targets:["all"],batchSize:999});
  assert.equal(plan.firstBatch,24);
  assert.ok(plan.remainingQueued>0);
});
test("language QA missing checks are incomplete and scores clamp",()=>{
  const missing=languageQaAudit({language:"hi-IN",checks:{}});
  assert.equal(missing.incomplete,true);
  assert.equal(missing.score,null);
  assert.equal(missing.pass,false);
  const full=languageQaAudit({language:"hi-IN",checks:{nativeMeaning:200,script:200,pronunciation:200,captionTiming:200,layoutDirection:200,brandLock:200,cta:200,culturalSafety:200}});
  assert.equal(full.score,100);
  assert.equal(full.pass,true);
});
