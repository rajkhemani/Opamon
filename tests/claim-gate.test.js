import test from "node:test";
import assert from "node:assert/strict";
import fs from "fs";
test("claim gate stays closed while proof winner is null",()=>{
  const gates=JSON.parse(fs.readFileSync("proof/approval-gates.json","utf8"));
  if(gates.proof.winner===null){
    assert.equal(gates.approvals.breakHiggsfieldClaim,"NOT_APPROVED");
    assert.equal(gates.approvals.publicMarketingClaim,"NOT_APPROVED");
  }
});
test("known false-green leaks are removed",()=>{
  assert.ok(!fs.readFileSync("app/api/mcp/route.js","utf8").includes("demoToken"));
  assert.ok(!fs.readFileSync("lib/tenant-auth.js","utf8").includes('ALLOW_DEMO_TOKENS !== "false"'));
  assert.ok(!fs.readFileSync("app/api/health/route.js","utf8").includes('mode:'));
  assert.ok(fs.readFileSync("workers/server/main.py","utf8").includes('@app.post("/jobs")'));
});
