import fs from "fs";
import { spawnSync } from "child_process";
import { validateEnv } from "../lib/env.js";
const env=validateEnv(process.env,{profile:"t1",scope:"vercel"});
const manifest={date:new Date().toISOString(),ticket:"T1",env:{ok:env.ok,errors:env.errors,warnings:env.warnings,features:env.features},smoke:null,claim:"C1 live control plane only if env and smoke pass. Higgsfield break claim remains NOT_APPROVED."};
if(process.env.NEXT_PUBLIC_APP_URL){
  const smoke=spawnSync(process.execPath,["scripts/smoke.mjs",process.env.NEXT_PUBLIC_APP_URL],{encoding:"utf8",env:{...process.env,SMOKE_REQUIRE_READY:"true"}});
  manifest.smoke={ok:smoke.status===0,stdout:smoke.stdout,stderr:smoke.stderr};
}
manifest.ok=env.ok && Boolean(manifest.smoke?.ok);
if(process.argv.includes("--write")){
  fs.mkdirSync("proof/evidence/T1",{recursive:true});
  fs.writeFileSync("proof/evidence/T1/latest-manifest.json",JSON.stringify(manifest,null,2)+"\n");
}
console.log(JSON.stringify(manifest,null,2));
process.exit(manifest.ok?0:1);
