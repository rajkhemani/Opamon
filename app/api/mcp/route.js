
import { NextResponse } from "next/server";
import { connectorStateForTenant, planFilmJob } from "@/lib/live-studio";
import { parseBearer, validateTenantToken, hasScope } from "@/lib/tenant-auth";
import { applyMemoryChange, createBrainProfile, resolveDailyBrainContext } from "@/lib/brain-layer";
import { MCP_PROMPTS, MCP_RESOURCES, MCP_TOOLS_V9, pluginManifest } from "@/lib/mcp-plugins";
import { auditContent, growthAudit, planDailyFactory } from "@/lib/creator-factory";
import { getBrainProfile, saveBrainProfile, saveMemoryItem } from "@/lib/db";
import { TEMPLATE_CATALOG, createTemplateJob, routeGeneration } from "@/lib/generation-modes";
import { LANGUAGE_TIERS, LANGUAGE_WAVES, languageQaAudit, languageSupportProfile, languageStats, planLanguagePack, searchLanguages } from "@/lib/world-languages";

function rpc(id, result) { return NextResponse.json({ jsonrpc: "2.0", id: id ?? null, result }); }
function rpcError(id, code, message, status) { return NextResponse.json({ jsonrpc: "2.0", id: id ?? null, error: { code, message } }, { status: status || 200 }); }
async function profileFor(tenantSlug) { return (await getBrainProfile(tenantSlug)) || createBrainProfile({ tenantSlug }); }

export async function GET(request) {
  const auth = validateTenantToken(parseBearer(request));
  if (!auth) return NextResponse.json({ error: "Bearer tenant token required", transport: "streamable_http_json_rpc", manifest: pluginManifest(process.env.NEXT_PUBLIC_APP_URL) }, { status: 401, headers: { "www-authenticate": "Bearer" } });
  return NextResponse.json({ server: "luxor9-brain-factory-mcp", version: "12.0.0", tenantSlug: auth.tenantSlug, role: auth.role, scopes: auth.scopes, tools: MCP_TOOLS_V9, resources: MCP_RESOURCES, prompts: MCP_PROMPTS });
}

export async function POST(request) {
  const auth = validateTenantToken(parseBearer(request));
  const body = await request.json().catch(() => ({}));
  const id = body.id ?? null;
  if (!auth) return rpcError(id, -32001, "Unauthorized: bearer tenant token required", 401);
  const method = body.method || "";
  const params = body.params || {};

  if (method === "initialize") return rpc(id, { protocolVersion: "2025-03-26", serverInfo: { name: "luxor9-brain-factory-mcp", version: "12.0.0" }, capabilities: { tools: {}, resources: {}, prompts: {} }, tenantSlug: auth.tenantSlug });
  if (method === "ping") return rpc(id, { ok: true, tenantSlug: auth.tenantSlug });
  if (method === "tools/list") return rpc(id, { tools: MCP_TOOLS_V9.map((t) => ({ name: t.name, description: t.description, inputSchema: { type: "object", properties: { brief: { type: "string" }, tenantSlug: { type: "string" } } } })) });
  if (method === "resources/list") return rpc(id, { resources: MCP_RESOURCES.map((r) => ({ uri: r.uri.replace("{tenantSlug}", auth.tenantSlug), name: r.name, description: r.description })) });
  if (method === "resources/read") {
    const profile = await profileFor(auth.tenantSlug);
    const uri = params.uri || "";
    let data = profile;
    if (uri.includes("brand-kit")) data = profile.brandKit;
    else if (uri.includes("flow")) data = profile.flow;
    else if (uri.includes("quality")) data = profile.quality;
    else if (uri.includes("languages")) data = profile.language || {};
    else if (uri.includes("connectors")) data = connectorStateForTenant(auth.tenantSlug);
    return rpc(id, { contents: [{ uri, mimeType: "application/json", text: JSON.stringify(data) }] });
  }
  if (method === "prompts/list") return rpc(id, { prompts: MCP_PROMPTS });
  if (method === "prompts/get") {
    const name = params.name || "daily_creator_video";
    const text = name === "world_language_video" ? "Use locked LUXOR9 brain. Native rewrite per language. Do not translate brand terms. Tier C and sign languages need reviewer. Human approval before publish." : name === "commercial_ad" ? "Use locked LUXOR9 brain. Create commercial ad, QA 95, human approval before publish." : name === "change_request" ? "User asked change. Apply only requested delta, create brain version, keep rest locked." : "Use locked LUXOR9 brain. Do not restart brand kit. Create today's video with same flow and quality gates.";
    return rpc(id, { messages: [{ role: "user", content: { type: "text", text } }] });
  }

  if (method === "tools/call") {
    const name = params.name;
    const args = params.arguments || {};
    const tool = MCP_TOOLS_V9.find((t) => t.name === name);
    if (!tool) return rpcError(id, -32602, "Unknown tool: " + name);
    if (!hasScope(auth, tool.scope)) return rpcError(id, -32003, "Missing scope: " + tool.scope, 403);
    if (args.tenantSlug && args.tenantSlug !== auth.tenantSlug) return rpcError(id, -32003, "Tenant mismatch: token is scoped to " + auth.tenantSlug, 403);
    const profile = await profileFor(auth.tenantSlug);
    let data = {};
    if (name === "brain.get_context") data = resolveDailyBrainContext(profile, { ...args, tenantSlug: auth.tenantSlug });
    else if (name === "brain.brand_kit") data = { brandKit: profile.brandKit, contentStyle: profile.contentStyle, flow: profile.flow, quality: profile.quality, version: profile.version };
    else if (name === "brain.propose_memory") { const result = applyMemoryChange(profile, { ...args, source: args.source || "external_agent_inferred" }); await saveMemoryItem(auth.tenantSlug, { ...result.graded, status: result.status }); data = result; }
    else if (name === "brain.apply_explicit_change") { const result = applyMemoryChange(profile, { ...args, source: "explicit_user_change", explicitUserChange: true }); if (result.applied && result.profile) await saveBrainProfile(result.profile); data = result; }
    else if (name === "factory.run_daily" || name === "factory.plan") data = { brainContext: resolveDailyBrainContext(profile, { ...args, tenantSlug: auth.tenantSlug }), factory: planDailyFactory({ ...args, tenantSlug: auth.tenantSlug, platforms: args.platforms || profile.flow.platforms, durationSec: args.durationSec || profile.flow.durationSec, mode: args.mode || profile.flow.mode }) };
    else if (name === "quality.audit") data = auditContent(args);
    else if (name === "growth.audit") data = growthAudit(args);
    else if (name === "connector.list") data = { tenantSlug: auth.tenantSlug, connectors: connectorStateForTenant(auth.tenantSlug) };
    else if (name === "connector.connect") data = { tenantSlug: auth.tenantSlug, connector: args.connector, endpoint: "/api/connectors/oauth", method: "POST", approval: "User completes provider OAuth in browser." };
    else if (name === "distribution.publish_plan") data = { tenantSlug: auth.tenantSlug, targets: args.targets || profile.flow.platforms, requiresApproval: true, rule: "External agent cannot publish without human approval." };
    else if (name === "version.snapshot") data = { tenantSlug: auth.tenantSlug, brainVersion: profile.version, rule: "Snapshot brain, content version, QA report and publish event." };
    else if (name === "studio.plan_film") data = planFilmJob({ ...args, tenantSlug: auth.tenantSlug });
    else if (name === "generation.route") data = routeGeneration(args);
    else if (name === "template.list") data = { templates: TEMPLATE_CATALOG };
    else if (name === "template.run") data = createTemplateJob({ ...args, cta: args.cta || profile.brandKit.cta, offer: args.offer || profile.brandKit.offer });
    else if (name === "html.render_plan") data = createTemplateJob({ ...args, modeId: args.modeId || "html_to_video_hyperframes" });
    else if (name === "language.list") data = { stats: languageStats(), tiers: LANGUAGE_TIERS, waves: LANGUAGE_WAVES, languages: searchLanguages(args.q || "", Number(args.limit || 80)) };
    else if (name === "language.profile") data = languageSupportProfile(args.language || args.tag || "hi-IN");
    else if (name === "language.plan") data = planLanguagePack({ ...args, sourceLanguage: args.sourceLanguage || (profile.language ? profile.language.primary : "hi-IN"), doNotTranslate: profile.language ? profile.language.doNotTranslate : undefined, pronunciationLexicon: profile.language ? profile.language.pronunciationLexicon : undefined });
    else if (name === "language.run") data = { tenantSlug: auth.tenantSlug, status: "awaiting_human_approval", languagePack: planLanguagePack({ ...args, sourceLanguage: args.sourceLanguage || (profile.language ? profile.language.primary : "hi-IN") }) };
    else if (name === "language.qa") data = languageQaAudit(args);
    else if (name === "tenant.usage") data = { tenantSlug: auth.tenantSlug, role: auth.role, scopes: auth.scopes };
    return rpc(id, { content: [{ type: "text", text: JSON.stringify(data) }], structuredContent: data });
  }
  return rpcError(id, -32601, "Method not found: " + method);
}
