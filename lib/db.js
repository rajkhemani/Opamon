
import crypto from "crypto";

let pool = null;
export function hasDb() { return Boolean(process.env.DATABASE_URL); }

async function getPool() {
  if (!hasDb()) return null;
  if (!pool) {
    const pg = await import("pg");
    pool = new pg.Pool({ connectionString: process.env.DATABASE_URL, max: 2, connectionTimeoutMillis: 5000, idleTimeoutMillis: 10000, ssl: process.env.DATABASE_SSL === "false" ? false : { rejectUnauthorized: false } });
  }
  return pool;
}

export async function query(text, params) {
  const p = await getPool();
  if (!p) throw new Error("DATABASE_URL not configured");
  return p.query(text, params || []);
}

function mem() {
  if (!globalThis.__luxorMemory) {
    globalThis.__luxorMemory = { organizations: [], users: [], memberships: [], sessions: [], filmJobs: [], connectorConnections: [], agentMessages: [], proofRuns: [], auditLogs: [] };
  }
  return globalThis.__luxorMemory;
}
function id(prefix) { return prefix + "_" + crypto.randomUUID().slice(0, 12); }

export async function ensureOrganization(slug, name) {
  slug = String(slug || "luxor9").toLowerCase().replace(/[^a-z0-9-]/g, "-");
  name = name || slug;
  if (hasDb()) {
    const found = await query("select * from organizations where slug=$1", [slug]);
    if (found.rows[0]) return found.rows[0];
    const created = await query("insert into organizations (slug,name,plan,status,license_type) values ($1,$2,'studio','active','saas') returning *", [slug, name]);
    return created.rows[0];
  }
  const m = mem();
  let org = m.organizations.find((o) => o.slug === slug);
  if (!org) { org = { id: id("org"), slug, name, plan: "studio", status: "active" }; m.organizations.push(org); }
  return org;
}

export async function getOrganizationBySlug(slug) {
  slug = String(slug || "luxor9").toLowerCase().replace(/[^a-z0-9-]/g, "-");
  if (hasDb()) {
    const r = await query("select * from organizations where slug=$1", [slug]);
    return r.rows[0] || null;
  }
  return mem().organizations.find((o) => o.slug === slug) || null;
}

export async function hasOrganizationOwner(slug) {
  const org = await getOrganizationBySlug(slug);
  if (!org) return false;
  if (hasDb()) {
    const r = await query("select 1 from memberships where organization_id=$1 and role='owner' limit 1", [org.id]);
    return Boolean(r.rows[0]);
  }
  return mem().memberships.some((m) => m.organization_id === org.id && m.role === "owner");
}

export async function findUserByEmail(email) {
  email = String(email || "").toLowerCase();
  if (hasDb()) {
    const r = await query("select * from users where lower(email)=lower($1)", [email]);
    return r.rows[0] || null;
  }
  return mem().users.find((u) => u.email === email) || null;
}

export async function createUserWithOrg(input) {
  const org = await ensureOrganization(input.tenantSlug, input.tenantName);
  const email = String(input.email).toLowerCase();
  if (hasDb()) {
    const u = await query("insert into users (email,name,password_hash,auth_provider) values ($1,$2,$3,'password') returning *", [email, input.name || email, input.passwordHash]);
    await query("insert into memberships (organization_id,user_id,role) values ($1,$2,'owner') on conflict do nothing", [org.id, u.rows[0].id]);
    return { user: u.rows[0], organization: org, role: "owner" };
  }
  const m = mem();
  const user = { id: id("user"), email, name: input.name || email, password_hash: input.passwordHash };
  m.users.push(user);
  m.memberships.push({ organization_id: org.id, user_id: user.id, role: "owner" });
  return { user, organization: org, role: "owner" };
}

export async function getMembership(userId) {
  if (hasDb()) {
    const r = await query("select m.role, o.* from memberships m join organizations o on o.id=m.organization_id where m.user_id=$1 order by m.role='owner' desc limit 1", [userId]);
    if (!r.rows[0]) return null;
    const row = r.rows[0];
    return { role: row.role, organization: { id: row.id, slug: row.slug, name: row.name, plan: row.plan, status: row.status } };
  }
  const m = mem();
  const membership = m.memberships.find((x) => x.user_id === userId);
  if (!membership) return null;
  return { role: membership.role, organization: m.organizations.find((o) => o.id === membership.organization_id) };
}

export async function createSessionRecord(input) {
  const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24 * 7).toISOString();
  if (hasDb()) {
    await query("insert into sessions (user_id,organization_id,token_hash,expires_at) values ($1,$2,$3,$4)", [input.userId, input.organizationId, input.tokenHash, expiresAt]);
  } else {
    mem().sessions.push({ id: id("sess"), user_id: input.userId, organization_id: input.organizationId, token_hash: input.tokenHash, expires_at: expiresAt });
  }
  return { expiresAt };
}

export async function getSessionByTokenHash(tokenHash) {
  if (hasDb()) {
    const r = await query("select s.*, u.email, u.name, o.slug as tenant_slug, o.name as tenant_name, m.role from sessions s join users u on u.id=s.user_id join organizations o on o.id=s.organization_id left join memberships m on m.organization_id=o.id and m.user_id=u.id where s.token_hash=$1 and s.expires_at>now() limit 1", [tokenHash]);
    const row = r.rows[0];
    if (!row) return null;
    return { user: { id: row.user_id, email: row.email, name: row.name }, organization: { id: row.organization_id, slug: row.tenant_slug, name: row.tenant_name }, role: row.role || "viewer" };
  }
  const m = mem();
  const s = m.sessions.find((x) => x.token_hash === tokenHash && new Date(x.expires_at) > new Date());
  if (!s) return null;
  const user = m.users.find((u) => u.id === s.user_id);
  const org = m.organizations.find((o) => o.id === s.organization_id);
  const membership = m.memberships.find((x) => x.user_id === s.user_id && x.organization_id === s.organization_id);
  return { user: { id: user.id, email: user.email, name: user.name }, organization: org, role: membership ? membership.role : "viewer" };
}

export async function deleteSession(tokenHash) {
  if (hasDb()) await query("delete from sessions where token_hash=$1", [tokenHash]);
  else { const m = mem(); m.sessions = m.sessions.filter((s) => s.token_hash !== tokenHash); }
}

export async function saveFilmJob(job, organizationId) {
  if (hasDb()) {
    const org = organizationId ? { id: organizationId } : await ensureOrganization(job.tenantSlug, job.tenantSlug);
    await query("insert into film_jobs (id,organization_id,tenant_slug,brief,status,plan) values ($1,$2,$3,$4,$5,$6) on conflict (id) do update set status=excluded.status, plan=excluded.plan, updated_at=now()", [job.id, org.id, job.tenantSlug, job.brief, job.status, JSON.stringify(job)]);
    await query("insert into film_job_events (film_job_id,stage,status,detail) values ($1,'brief','queued',$2)", [job.id, JSON.stringify({ source: "one_click" })]);
  } else {
    mem().filmJobs.unshift({ ...job, organization_id: organizationId || null });
  }
  return job;
}

export async function getFilmJob(jobId, tenantSlug) {
  if (hasDb()) {
    const r = tenantSlug ? await query("select * from film_jobs where id=$1 and tenant_slug=$2", [jobId, tenantSlug]) : await query("select * from film_jobs where id=$1", [jobId]);
    return r.rows[0] ? { id: r.rows[0].id, tenantSlug: r.rows[0].tenant_slug, status: r.rows[0].status, plan: r.rows[0].plan, createdAt: r.rows[0].created_at } : null;
  }
  return mem().filmJobs.find((j) => j.id === jobId && (!tenantSlug || j.tenantSlug === tenantSlug)) || null;
}

export async function listFilmJobs(tenantSlug) {
  if (hasDb()) {
    const r = await query("select id,tenant_slug,status,brief,created_at from film_jobs where tenant_slug=$1 order by created_at desc limit 20", [tenantSlug]);
    return r.rows;
  }
  return mem().filmJobs.filter((j) => j.tenantSlug === tenantSlug).slice(0, 20);
}

export async function saveConnectorConnection(input) {
  if (hasDb()) {
    const org = await ensureOrganization(input.tenantSlug, input.tenantSlug);
    await query("insert into connector_connections (organization_id,connector_slug,connected_account_id,status) values ($1,$2,$3,$4) on conflict (organization_id,connector_slug) do update set connected_account_id=excluded.connected_account_id,status=excluded.status,updated_at=now()", [org.id, input.connector, input.connectedAccountId || null, input.status || "connected"]);
  } else {
    const m = mem();
    m.connectorConnections = m.connectorConnections.filter((c) => !(c.tenantSlug === input.tenantSlug && c.connector === input.connector));
    m.connectorConnections.push({ ...input, status: input.status || "connected" });
  }
}

export async function listConnectorConnections(tenantSlug) {
  if (hasDb()) {
    const r = await query("select c.connector_slug,c.status,c.connected_account_id from connector_connections c join organizations o on o.id=c.organization_id where o.slug=$1", [tenantSlug]);
    return r.rows.map((r) => ({ connector: r.connector_slug, status: r.status, connectedAccountId: r.connected_account_id }));
  }
  return mem().connectorConnections.filter((c) => c.tenantSlug === tenantSlug);
}

export async function saveAgentMessage(input) {
  if (hasDb()) {
    const org = await ensureOrganization(input.tenantSlug, input.tenantSlug);
    await query("insert into agent_messages (organization_id,agent_name,role,content) values ($1,$2,$3,$4)", [org.id, input.agentName || "Chief of Staff", input.role || "assistant", input.content]);
  } else mem().agentMessages.push({ id: id("msg"), ...input, createdAt: new Date().toISOString() });
}

export async function saveProofRun(run) {
  if (hasDb()) {
    const org = await ensureOrganization(run.tenantSlug, run.tenantSlug);
    await query("insert into proof_runs (id,organization_id,tenant_slug,status,brief,luxor9_job_id,higgsfield_status,payload) values ($1,$2,$3,$4,$5,$6,$7,$8) on conflict (id) do update set status=excluded.status,higgsfield_status=excluded.higgsfield_status,payload=excluded.payload,updated_at=now()", [run.id, org.id, run.tenantSlug, run.status, run.brief, run.luxor9.jobId, run.higgsfield.status, JSON.stringify(run)]);
  } else {
    const m = mem();
    m.proofRuns = m.proofRuns.filter((r) => r.id !== run.id);
    m.proofRuns.unshift(run);
  }
  return run;
}

export async function getProofRun(runId, tenantSlug) {
  if (hasDb()) {
    const r = await query("select payload from proof_runs where id=$1 and tenant_slug=$2", [runId, tenantSlug]);
    return r.rows[0] ? r.rows[0].payload : null;
  }
  return mem().proofRuns.find((r) => r.id === runId && r.tenantSlug === tenantSlug) || null;
}

export async function audit(tenantSlug, action, payload) {
  try {
    if (hasDb()) {
      const org = await ensureOrganization(tenantSlug, tenantSlug);
      await query("insert into audit_logs (organization_id,action,payload) values ($1,$2,$3)", [org.id, action, JSON.stringify(payload || {})]);
    } else mem().auditLogs.push({ tenantSlug, action, payload, createdAt: new Date().toISOString() });
  } catch (e) {}
}

export function persistenceMode() { return hasDb() ? "postgres" : "memory_demo"; }


export async function saveFactoryRun(run) {
  if (hasDb()) {
    const org = await ensureOrganization(run.tenantSlug, run.tenantSlug);
    await query("insert into automation_runs (id,organization_id,tenant_slug,phase,status,payload) values ($1,$2,$3,$4,$5,$6) on conflict (id) do update set status=excluded.status,payload=excluded.payload,updated_at=now()", [run.id, org.id, run.tenantSlug, run.phase || "factory", run.status, JSON.stringify(run)]);
  } else {
    if (!globalThis.__luxorMemory) globalThis.__luxorMemory = { organizations: [], users: [], memberships: [], sessions: [], filmJobs: [], connectorConnections: [], agentMessages: [], proofRuns: [], auditLogs: [], factoryRuns: [] };
    if (!globalThis.__luxorMemory.factoryRuns) globalThis.__luxorMemory.factoryRuns = [];
    globalThis.__luxorMemory.factoryRuns.unshift(run);
  }
  return run;
}

export async function saveGrowthSnapshot(input) {
  if (hasDb()) {
    const org = await ensureOrganization(input.tenantSlug || "luxor9", input.tenantSlug || "luxor9");
    await query("insert into growth_snapshots (organization_id,tenant_slug,platform,post_id,score,payload) values ($1,$2,$3,$4,$5,$6)", [org.id, input.tenantSlug || "luxor9", input.platform, input.postId, input.score, JSON.stringify(input)]);
  }
  return input;
}


function memoryStore() {
  if (!globalThis.__luxorMemory) globalThis.__luxorMemory = { organizations: [], users: [], memberships: [], sessions: [], filmJobs: [], connectorConnections: [], agentMessages: [], proofRuns: [], auditLogs: [], factoryRuns: [], brainProfiles: {}, memoryItems: [], mcpInstalls: [] };
  if (!globalThis.__luxorMemory.brainProfiles) globalThis.__luxorMemory.brainProfiles = {};
  if (!globalThis.__luxorMemory.memoryItems) globalThis.__luxorMemory.memoryItems = [];
  if (!globalThis.__luxorMemory.mcpInstalls) globalThis.__luxorMemory.mcpInstalls = [];
  return globalThis.__luxorMemory;
}

export async function saveBrainProfile(profile) {
  if (hasDb()) {
    const org = await ensureOrganization(profile.tenantSlug, profile.tenantSlug);
    await query("insert into brain_profiles (tenant_slug,organization_id,version,status,profile) values ($1,$2,$3,$4,$5) on conflict (tenant_slug) do update set version=excluded.version,status=excluded.status,profile=excluded.profile,updated_at=now()", [profile.tenantSlug, org.id, profile.version, profile.status, JSON.stringify(profile)]);
    await query("insert into memory_versions (tenant_slug,version,profile) values ($1,$2,$3)", [profile.tenantSlug, profile.version, JSON.stringify(profile)]);
  } else {
    memoryStore().brainProfiles[profile.tenantSlug] = profile;
  }
  return profile;
}

export async function getBrainProfile(tenantSlug) {
  if (hasDb()) {
    const rows = await query("select profile from brain_profiles where tenant_slug=$1", [tenantSlug]);
    return rows.rows[0] ? rows.rows[0].profile : null;
  }
  return memoryStore().brainProfiles[tenantSlug] || null;
}

export async function saveMemoryItem(tenantSlug, item) {
  if (hasDb()) {
    await query("insert into memory_items (tenant_slug,grade,type,field,status,payload) values ($1,$2,$3,$4,$5,$6)", [tenantSlug, item.grade || null, item.type || null, item.field || null, item.status || "stored", JSON.stringify(item)]);
  } else {
    memoryStore().memoryItems.unshift({ tenantSlug, ...item, createdAt: new Date().toISOString() });
  }
  return item;
}

export async function saveMcpInstall(install) {
  if (hasDb()) {
    await query("insert into mcp_plugin_installs (tenant_slug,client_id,client_name,scopes,status,payload) values ($1,$2,$3,$4,$5,$6)", [install.tenantSlug, install.clientId, install.clientName, JSON.stringify(install.scopes || []), install.status, JSON.stringify(install)]);
  } else {
    memoryStore().mcpInstalls.unshift(install);
  }
  return install;
}


export async function saveGenerationJob(job) {
  if (hasDb()) {
    const org = await ensureOrganization(job.tenantSlug, job.tenantSlug);
    await query("insert into generation_jobs (id,organization_id,tenant_slug,mode_id,template_id,status,payload) values ($1,$2,$3,$4,$5,$6,$7) on conflict (id) do update set status=excluded.status,payload=excluded.payload,updated_at=now()", [job.id, org.id, job.tenantSlug, job.route.mode.id, job.route.template.id, job.status, JSON.stringify(job)]);
  } else {
    if (!globalThis.__luxorMemory) globalThis.__luxorMemory = {};
    if (!globalThis.__luxorMemory.generationJobs) globalThis.__luxorMemory.generationJobs = [];
    globalThis.__luxorMemory.generationJobs.unshift(job);
  }
  return job;
}


export async function saveLanguageJob(job) {
  if (hasDb()) {
    const org = await ensureOrganization(job.tenantSlug, job.tenantSlug);
    await query("insert into localization_jobs (id,organization_id,tenant_slug,source_language,mode,status,payload) values ($1,$2,$3,$4,$5,$6,$7) on conflict (id) do update set status=excluded.status,payload=excluded.payload,updated_at=now()", [job.id, org.id, job.tenantSlug, job.languagePack.source.tag, job.languagePack.mode, job.status, JSON.stringify(job)]);
  } else {
    const store = memoryStore();
    if (!store.languageJobs) store.languageJobs = [];
    store.languageJobs.unshift(job);
  }
  return job;
}
