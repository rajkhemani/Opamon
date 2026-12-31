import fs from "fs";
import path from "path";
const outIndex=process.argv.indexOf("--out");
const out=outIndex>=0?process.argv[outIndex+1]:null;
const files=[];
function walk(dir){ for(const name of fs.readdirSync(dir)){ if(name==="node_modules"||name===".next"||name===".git") continue; const p=path.join(dir,name); const st=fs.statSync(p); if(st.isDirectory()) walk(p); else files.push(p); } }
walk(".");
const read=(p)=>fs.existsSync(p)?fs.readFileSync(p,"utf8"):"";
const proof=JSON.parse(read("proof/approval-gates.json")||"{}");
const envExample=read(".env.example");
const checks={
  files:files.length,
  apiRoutes:files.filter((f)=>f.startsWith("app/api/")&&f.endsWith("route.js")).length,
  tests:files.filter((f)=>f.startsWith("tests/")&&f.endsWith(".test.js")).length,
  demoDefaultsOff:/^REQUIRE_AUTH=true$/m.test(envExample)&&/^ALLOW_DEMO_TOKENS=false$/m.test(envExample),
  noDemoTokenLeak:!read("app/api/mcp/route.js").includes("demoToken"),
  noFallbackSecrets:!files.filter((f)=>f.endsWith(".js")).some((f)=>/demo-secret-change-me|dev-license-secret-change-me/.test(read(f))),
  workerJobsRoute:read("workers/server/main.py").includes('@app.post("/jobs")'),
  proofWinner:proof?.proof?.winner ?? null,
  breakClaim:proof?.approvals?.breakHiggsfieldClaim || null
};
checks.ok=checks.tests>0&&checks.demoDefaultsOff&&checks.noDemoTokenLeak&&checks.noFallbackSecrets&&checks.workerJobsRoute&&(checks.proofWinner!==null||checks.breakClaim==="NOT_APPROVED");
const text=JSON.stringify(checks,null,2);
if(out) fs.writeFileSync(out,text+"\n");
console.log(text);
process.exit(checks.ok?0:1);
