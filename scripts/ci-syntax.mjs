import fs from "fs";
import path from "path";
import { spawnSync } from "child_process";
const roots = ["lib", "app/api", "scripts", "tests"];
const files = [];
function walk(dir){ if(!fs.existsSync(dir)) return; for(const name of fs.readdirSync(dir)){ const p=path.join(dir,name); const st=fs.statSync(p); if(st.isDirectory()) walk(p); else files.push(p); } }
roots.forEach(walk);
for(const extra of ["middleware.js","next.config.mjs"]) if(fs.existsSync(extra)) files.push(extra);
let failed=0;
for(const file of files.filter((f)=>/\.(js|mjs)$/.test(f))){
  const r=spawnSync(process.execPath,["--check",file],{encoding:"utf8"});
  if(r.status!==0){ failed++; console.error("JS FAIL",file); console.error(r.stderr); }
}
const jsonFiles=[]; function walkJson(dir){ if(!fs.existsSync(dir)) return; for(const name of fs.readdirSync(dir)){ if(name==="node_modules"||name===".next") continue; const p=path.join(dir,name); const st=fs.statSync(p); if(st.isDirectory()) walkJson(p); else if(p.endsWith(".json")) jsonFiles.push(p); } }
walkJson(".");
for(const file of jsonFiles){ try{ JSON.parse(fs.readFileSync(file,"utf8")); }catch(e){ failed++; console.error("JSON FAIL",file,e.message); } }
const pyFiles=[]; function walkPy(dir){ if(!fs.existsSync(dir)) return; for(const name of fs.readdirSync(dir)){ if(name==="node_modules"||name===".next") continue; const p=path.join(dir,name); const st=fs.statSync(p); if(st.isDirectory()) walkPy(p); else if(p.endsWith(".py")) pyFiles.push(p); } }
walkPy(".");
if(pyFiles.length){ const r=spawnSync("python3",["-m","py_compile",...pyFiles],{encoding:"utf8"}); if(r.status!==0){ failed++; console.error("PY FAIL"); console.error(r.stderr); } }
console.log(JSON.stringify({ok:failed===0,jsFiles:files.filter((f)=>/\.(js|mjs)$/.test(f)).length,jsonFiles:jsonFiles.length,pyFiles:pyFiles.length,failed},null,2));
process.exit(failed?1:0);
