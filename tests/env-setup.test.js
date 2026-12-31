import test from "node:test";
import assert from "node:assert/strict";
import { validateEnv } from "../lib/env.js";
import { setupProgress } from "../lib/setup-kit.js";
const strong=(c)=>c.repeat(40);
function goodEnv(){
  return {
    NEXT_PUBLIC_APP_URL:"https://studio.luxor9.com",
    DATABASE_URL:"postgresql://user:pass@ep-test-pooler.neon.tech/neondb?sslmode=require",
    DATABASE_SSL:"true",
    AUTH_SECRET:strong("a"), LICENSE_SECRET:strong("b"), CRON_SECRET:strong("c"), WORKER_WEBHOOK_SECRET:strong("d"), HEALTHCHECK_TOKEN:strong("e"),
    REQUIRE_AUTH:"true", ALLOW_DEMO_TOKENS:"false", ALLOW_PUBLIC_REGISTER:"false",
    BOOTSTRAP_OWNER_EMAIL:"owner@luxor9.com",
    MCP_TENANT_TOKENS:JSON.stringify({[strong("f")]:{tenantSlug:"luxor9",role:"owner",scopes:["brain:read"]}}),
    FACTORY_TENANTS:JSON.stringify([{tenantSlug:"luxor9"}])
  };
}
test("t1 env passes with locked production shape",()=>{
  const result=validateEnv(goodEnv(),{profile:"t1"});
  assert.equal(result.ok,true,JSON.stringify(result.errors));
});
test("demo defaults fail t1",()=>{
  const env={...goodEnv(),REQUIRE_AUTH:"false",ALLOW_DEMO_TOKENS:"true"};
  const result=validateEnv(env,{profile:"t1"});
  assert.equal(result.ok,false);
  assert.ok(result.errors.some((x)=>x.key==="REQUIRE_AUTH"));
  assert.ok(result.errors.some((x)=>x.key==="ALLOW_DEMO_TOKENS"));
});
test("partial provider pairs fail",()=>{
  const env={...goodEnv(),HF_API_KEY_ID:"only-one"};
  const result=validateEnv(env,{profile:"t1"});
  assert.equal(result.ok,false);
  assert.ok(result.errors.some((x)=>x.code==="partial_pair"));
});
test("setup progress is semantic not presence only",()=>{
  const bad=setupProgress({NEXT_PUBLIC_APP_URL:"http://localhost:3000",DATABASE_URL:"postgres://x",REQUIRE_AUTH:"false",ALLOW_DEMO_TOKENS:"true",AUTH_SECRET:"x"});
  const good=setupProgress(goodEnv());
  assert.ok(good.done>bad.done);
  assert.equal(good.semantic,true);
});
