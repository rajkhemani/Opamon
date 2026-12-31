import { validateEnv } from "../lib/env.js";
const profile=process.argv[2] || "t1";
const result=validateEnv(process.env,{profile,scope:"vercel",strictScope:process.argv.includes("--strict")});
console.log(JSON.stringify(result,null,2));
process.exit(result.ok?0:1);
