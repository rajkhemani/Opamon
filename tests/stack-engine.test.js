import test from "node:test";
import assert from "node:assert/strict";
import * as engine from "../lib/engine.js";

test("engine exports STACK_MODULES for /api/stack", () => {
  assert.ok(Array.isArray(engine.STACK_MODULES), "STACK_MODULES must be an array");
  assert.ok(engine.STACK_MODULES.length >= 5, "STACK_MODULES must include core stack modules");
  const ids = new Set(engine.STACK_MODULES.map((m) => m.id));
  for (const required of ["vercel", "worker_server", "comfyui", "blender", "final_render"]) {
    assert.ok(ids.has(required), `missing stack module: ${required}`);
  }
  for (const mod of engine.STACK_MODULES) {
    assert.equal(typeof mod.id, "string");
    assert.equal(typeof mod.name, "string");
    assert.equal(typeof mod.role, "string");
  }
});

test("engine exports RENDER_PROFILES matching finish renderer profiles", () => {
  assert.ok(Array.isArray(engine.RENDER_PROFILES), "RENDER_PROFILES must be an array");
  const byId = new Map(engine.RENDER_PROFILES.map((p) => [p.id, p]));
  assert.deepEqual(
    { width: byId.get("social_1080")?.width, height: byId.get("social_1080")?.height },
    { width: 1080, height: 1920 }
  );
  assert.deepEqual(
    { width: byId.get("brand_4k_vertical")?.width, height: byId.get("brand_4k_vertical")?.height },
    { width: 2160, height: 3840 }
  );
  assert.deepEqual(
    { width: byId.get("brand_4k_landscape")?.width, height: byId.get("brand_4k_landscape")?.height },
    { width: 3840, height: 2160 }
  );
  assert.deepEqual(
    { width: byId.get("cinema_4k")?.width, height: byId.get("cinema_4k")?.height },
    { width: 3840, height: 2160 }
  );
  assert.deepEqual(
    { width: byId.get("scope_4k")?.width, height: byId.get("scope_4k")?.height },
    { width: 3840, height: 1646 }
  );
});

test("app/page.js imports LiveStudio and TENANTS used in JSX", async () => {
  const fs = await import("fs");
  const pageSrc = fs.readFileSync("app/page.js", "utf8");
  assert.match(pageSrc, /import\s+LiveStudio\s+from\s+["']@\/app\/components\/LiveStudio["']/, "app/page.js must import LiveStudio");
  assert.match(pageSrc, /import\s+\{[^}]*\bTENANTS\b[^}]*\}\s+from\s+["']@\/lib\/tenancy["']/, "app/page.js must import TENANTS");
});
