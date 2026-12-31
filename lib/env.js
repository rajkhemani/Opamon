const SECRET_KEYS = ["AUTH_SECRET","LICENSE_SECRET","CRON_SECRET","WORKER_WEBHOOK_SECRET","WORKER_TOKEN","HEALTHCHECK_TOKEN","AGENT_WORKER_TOKEN"];
const PLACEHOLDERS = ["change-me","changeme","demo","example","placeholder","your-","xxxx","secret123"];
function val(env,key){ return String(env?.[key] ?? "").trim(); }
function has(env,key){ return val(env,key).length > 0; }
function isPlaceholder(v){ const s=String(v||"").toLowerCase(); return PLACEHOLDERS.some((p)=>s.includes(p)); }
function strongSecret(env,key,errors,required=true){
  const v=val(env,key);
  if(!v){ if(required) errors.push({key,code:"missing",message:key+" is required"}); return false; }
  if(v.length<32 || isPlaceholder(v)){ errors.push({key,code:"weak_secret",message:key+" must be at least 32 chars and not a placeholder"}); return false; }
  return true;
}
function pair(env,a,b,errors,label){
  const ha=has(env,a), hb=has(env,b);
  if(ha!==hb) errors.push({key:ha?b:a,code:"partial_pair",message:label+" must be configured as a pair"});
  return ha&&hb;
}
function validUrl(v,protocols){ try{ const u=new URL(v); return protocols.includes(u.protocol); }catch{ return false; } }
export function validateEnv(env={}, options={}){
  const profile=options.profile || "t1";
  const scope=options.scope || "vercel";
  const errors=[]; const warnings=[];
  const features={database:false,worker:false,higgsfield:false,billing:false,composio:false,agentWorker:false};
  if(profile==="demo"){
    if(env.NODE_ENV==="production") errors.push({key:"NODE_ENV",code:"demo_in_production",message:"Demo profile is forbidden in production"});
    warnings.push({key:"profile",code:"demo_profile",message:"Demo profile is local only"});
    return {ok:errors.length===0,profile,scope,errors,warnings,features};
  }
  if(profile==="t1" || profile==="proof"){
    const appUrl=val(env,"NEXT_PUBLIC_APP_URL");
    if(!validUrl(appUrl,["https:"]) || appUrl.includes("localhost")) errors.push({key:"NEXT_PUBLIC_APP_URL",code:"invalid_url",message:"NEXT_PUBLIC_APP_URL must be a public https origin"});
    const db=val(env,"DATABASE_URL");
    if(!/^postgres(ql)?:\/\//.test(db)) errors.push({key:"DATABASE_URL",code:"invalid_database_url",message:"DATABASE_URL must be a Postgres URL"});
    else {
      features.database=true;
      const pooled=db.includes("-pooler") || /:6543\//.test(db) || db.includes("pooler.supabase.com");
      if(!pooled) errors.push({key:"DATABASE_URL",code:"not_pooled",message:"DATABASE_URL must be pooled for serverless runtime"});
      if(!(db.includes("sslmode=require") || db.includes("sslmode=verify-full") || val(env,"DATABASE_SSL")==="true")) errors.push({key:"DATABASE_URL",code:"ssl_required",message:"DATABASE_URL must require SSL"});
    }
    if(scope==="vercel" && has(env,"DATABASE_URL_UNPOOLED")){
      const item={key:"DATABASE_URL_UNPOOLED",code:"migration_secret_in_runtime",message:"DATABASE_URL_UNPOOLED belongs in migration scope, not Vercel runtime"};
      if(options.strictScope) errors.push(item); else warnings.push(item);
    }
    for(const key of ["AUTH_SECRET","LICENSE_SECRET","CRON_SECRET","WORKER_WEBHOOK_SECRET","HEALTHCHECK_TOKEN"]) strongSecret(env,key,errors,true);
    if(val(env,"REQUIRE_AUTH")!=="true") errors.push({key:"REQUIRE_AUTH",code:"auth_not_required",message:"REQUIRE_AUTH must be true"});
    if(val(env,"ALLOW_DEMO_TOKENS")!=="false") errors.push({key:"ALLOW_DEMO_TOKENS",code:"demo_tokens_enabled",message:"ALLOW_DEMO_TOKENS must be false"});
    if(val(env,"ALLOW_PUBLIC_REGISTER")==="true") warnings.push({key:"ALLOW_PUBLIC_REGISTER",code:"public_register_open",message:"Public registration is open; close after bootstrap"});
    const bootstrap=val(env,"BOOTSTRAP_OWNER_EMAIL");
    if(!bootstrap.includes("@")) errors.push({key:"BOOTSTRAP_OWNER_EMAIL",code:"missing_bootstrap_owner",message:"BOOTSTRAP_OWNER_EMAIL is required for owner bootstrap"});
    const rawTokens=val(env,"MCP_TENANT_TOKENS");
    if(!rawTokens) errors.push({key:"MCP_TENANT_TOKENS",code:"missing",message:"MCP_TENANT_TOKENS is required"});
    else {
      try{
        const map=JSON.parse(rawTokens); const entries=Object.entries(map);
        if(!entries.length) errors.push({key:"MCP_TENANT_TOKENS",code:"empty",message:"MCP_TENANT_TOKENS must contain at least one token"});
        for(const [token,meta] of entries){
          if(token.length<32 || token.startsWith("demo_") || isPlaceholder(token)) errors.push({key:"MCP_TENANT_TOKENS",code:"weak_token",message:"MCP token keys must be strong and non-demo"});
          if(!meta || !meta.tenantSlug || !Array.isArray(meta.scopes) || !meta.scopes.length) errors.push({key:"MCP_TENANT_TOKENS",code:"invalid_token_meta",message:"Each MCP token needs tenantSlug and scopes"});
        }
      }catch{ errors.push({key:"MCP_TENANT_TOKENS",code:"invalid_json",message:"MCP_TENANT_TOKENS must be valid JSON"}); }
    }
    if(has(env,"FACTORY_TENANTS")){
      try{ const tenants=JSON.parse(val(env,"FACTORY_TENANTS")); if(!Array.isArray(tenants)) throw new Error("not array"); }
      catch{ errors.push({key:"FACTORY_TENANTS",code:"invalid_json",message:"FACTORY_TENANTS must be a JSON array"}); }
    } else warnings.push({key:"FACTORY_TENANTS",code:"cron_default_tenant",message:"FACTORY_TENANTS missing; cron will use default tenant"});
  }
  if(profile==="worker" || has(env,"WORKER_SERVER_URL") || has(env,"WORKER_TOKEN")){
    features.worker=pair(env,"WORKER_SERVER_URL","WORKER_TOKEN",errors,"Worker");
    if(has(env,"WORKER_SERVER_URL") && !validUrl(val(env,"WORKER_SERVER_URL"),["https:"])) errors.push({key:"WORKER_SERVER_URL",code:"invalid_url",message:"WORKER_SERVER_URL must be https"});
    if(has(env,"WORKER_TOKEN")) strongSecret(env,"WORKER_TOKEN",errors,profile==="worker");
    if(profile==="worker" && val(env,"FEATURE_WORKER_DISPATCH")!=="true") errors.push({key:"FEATURE_WORKER_DISPATCH",code:"dispatch_disabled",message:"FEATURE_WORKER_DISPATCH must be true for worker profile"});
  }
  features.agentWorker=pair(env,"AGENT_WORKER_URL","AGENT_WORKER_TOKEN",errors,"Agent worker");
  features.higgsfield=pair(env,"HF_API_KEY_ID","HF_API_KEY_SECRET",errors,"Higgsfield");
  if(profile==="proof" && !features.higgsfield) errors.push({key:"HF_API_KEY_ID",code:"missing_proof_credentials",message:"Higgsfield credentials are required for proof profile"});
  const stripe=pair(env,"STRIPE_SECRET_KEY","STRIPE_WEBHOOK_SECRET",errors,"Stripe");
  const razorpay=pair(env,"RAZORPAY_KEY_ID","RAZORPAY_KEY_SECRET",errors,"Razorpay");
  features.billing=stripe||razorpay;
  if(features.billing && val(env,"BILLING_ENABLED")!=="true") warnings.push({key:"BILLING_ENABLED",code:"billing_keys_without_enable",message:"Billing keys present but BILLING_ENABLED is not true"});
  features.composio=has(env,"COMPOSIO_API_KEY");
  const seen=new Map();
  for(const key of SECRET_KEYS){
    const v=val(env,key); if(!v) continue;
    if(seen.has(v)) errors.push({key,code:"duplicate_secret",message:key+" must be distinct from "+seen.get(v)});
    else seen.set(v,key);
  }
  return {ok:errors.length===0,profile,scope,errors,warnings,features};
}
export function envGateSummary(env={},options={}){
  const result=validateEnv(env,options);
  return {ok:result.ok,profile:result.profile,errorCount:result.errors.length,warningCount:result.warnings.length,errors:result.errors,warnings:result.warnings,features:result.features};
}
