const base=(process.argv[2] || process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000").replace(/\/$/,"");
const checks=[];
async function hit(path,options={}){
  try{
    const r=await fetch(base+path,{...options,headers:{...(options.headers||{})}});
    const text=await r.text();
    let body=null; try{ body=JSON.parse(text); }catch{}
    checks.push({path,status:r.status,ok:r.status<500,body});
    return {r,body};
  }catch(e){ checks.push({path,status:0,ok:false,error:String(e.message||e)}); return {}; }
}
await hit("/api/health/live");
await hit("/api/health/ready",{headers:process.env.HEALTHCHECK_TOKEN?{"x-health-token":process.env.HEALTHCHECK_TOKEN}:{}});
await hit("/api/auth/me");
await hit("/api/proof/run");
const live=checks.find((x)=>x.path==="/api/health/live");
const ready=checks.find((x)=>x.path==="/api/health/ready");
const ok=live?.status===200 && (process.env.SMOKE_REQUIRE_READY==="true" ? ready?.status===200 : ready?.status!==0);
console.log(JSON.stringify({base,ok,checks},null,2));
process.exit(ok?0:1);
