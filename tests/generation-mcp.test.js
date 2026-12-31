import test from "node:test";
import assert from "node:assert/strict";
import { routeGeneration, createTemplateJob, GENERATION_MODES, TEMPLATE_CATALOG } from "../lib/generation-modes.js";
import { MCP_TOOLS_V9, pluginManifest } from "../lib/mcp-plugins.js";
test("generation routing keeps approval and language pack",()=>{
  assert.ok(GENERATION_MODES.length>=15);
  assert.ok(TEMPLATE_CATALOG.length>=10);
  const route=routeGeneration({brief:"Hindi Arabic dubbing ad",targetLanguages:["hi-IN","ar-AE"]});
  assert.equal(route.mode.id,"world_language_dubbing");
  assert.ok(route.languagePack.firstBatch>=2);
  const job=createTemplateJob({brief:"creator reel",templateId:"creator_daily_reel"});
  assert.equal(job.approvalRequired,true);
});
test("mcp write tools do not hide behind read scopes",()=>{
  for(const tool of MCP_TOOLS_V9){
    if(/run_daily|apply_explicit|template\.run|language\.run|connector\.connect|publish_plan/.test(tool.name)){
      assert.ok(!tool.scope.endsWith(":read"), tool.name+" must not use read scope");
    }
  }
  const manifest=JSON.stringify(pluginManifest("https://studio.luxor9.com"));
  assert.ok(!manifest.includes("demo_luxor9_owner"));
});
