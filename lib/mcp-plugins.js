
export const MCP_SCOPES = ["brain:read", "brain:write_explicit", "factory:read", "factory:write", "connector:read", "connector:write", "quality:read", "growth:read", "publish:write", "tenant:read", "studio:read", "studio:write", "language:read", "language:write"];

export const MCP_TOOLS_V9 = [
  { name: "brain.get_context", description: "Get locked creator brain context for today without restarting brand kit", scope: "brain:read" },
  { name: "brain.brand_kit", description: "Read locked brand kit, content style, flow and quality architecture", scope: "brain:read" },
  { name: "brain.propose_memory", description: "Propose memory item. Locked brand or flow becomes candidate unless explicit user change", scope: "brain:read" },
  { name: "brain.apply_explicit_change", description: "Apply explicit user change to brain and create new brain version", scope: "brain:write_explicit" },
  { name: "factory.run_daily", description: "Run creator commercial factory using locked brain context", scope: "factory:write" },
  { name: "factory.plan", description: "Plan daily factory, schedule, platforms, duration and pricing gate", scope: "factory:read" },
  { name: "quality.audit", description: "Benchmark quality audit out of 100 with threshold by mode", scope: "quality:read" },
  { name: "growth.audit", description: "Audited growth score from platform metrics", scope: "growth:read" },
  { name: "connector.list", description: "List Instagram LinkedIn Canva and all connectors", scope: "connector:read" },
  { name: "connector.connect", description: "Start connector OAuth for tenant", scope: "connector:write" },
  { name: "distribution.publish_plan", description: "Prepare publish plan. Human approval still required", scope: "publish:write" },
  { name: "version.snapshot", description: "Request content and brain version snapshot", scope: "studio:write" },
  { name: "studio.plan_film", description: "Plan film job for authenticated tenant", scope: "studio:read" },
  { name: "generation.route", description: "Route text image video HTML Blood NVIDIA React Python website generation", scope: "factory:read" },
  { name: "template.list", description: "List creator ad website doctor real estate SaaS templates", scope: "factory:read" },
  { name: "template.run", description: "Run template with locked brain variables", scope: "factory:write" },
  { name: "html.render_plan", description: "Create HyperFrames or bloodmotion HTML composition plan", scope: "factory:read" },
  { name: "language.list", description: "List and search all registered world languages, tiers, scripts and locale variants", scope: "language:read" },
  { name: "language.profile", description: "Get native script, RTL, voice, caption, dubbing and QA profile for any BCP47 language", scope: "language:read" },
  { name: "language.plan", description: "Plan all world language pack with waves, batches, fallback and reviewer gates", scope: "language:read" },
  { name: "language.run", description: "Create localization job using locked brain language profile", scope: "language:write" },
  { name: "language.qa", description: "Audit language quality score and blockers", scope: "language:read" },
  { name: "tenant.usage", description: "Tenant usage, role and scopes", scope: "tenant:read" }
];

export const MCP_RESOURCES = [
  { uri: "luxor://tenant/{tenantSlug}/brain", name: "Creator brain", description: "Graded memory, locked brand kit, flow, quality architecture" },
  { uri: "luxor://tenant/{tenantSlug}/brand-kit", name: "Brand kit", description: "Logo, colors, fonts, voice, face, offer, CTA" },
  { uri: "luxor://tenant/{tenantSlug}/flow", name: "Daily flow", description: "Schedule, platforms, approval mode, duration" },
  { uri: "luxor://tenant/{tenantSlug}/quality-gates", name: "Quality gates", description: "90 social, 95 commercial, 97 premium" },
  { uri: "luxor://tenant/{tenantSlug}/growth", name: "Audited growth", description: "Growth evidence and learning" },
  { uri: "luxor://tenant/{tenantSlug}/languages", name: "World languages", description: "Primary language, target markets, pronunciation lexicon, RTL and long-tail policy" },
  { uri: "luxor://tenant/{tenantSlug}/connectors", name: "Connectors", description: "Instagram, LinkedIn, Canva and social accounts" }
];

export const MCP_PROMPTS = [
  { name: "daily_creator_video", description: "Create today's video using locked brain. Do not restart brand kit." },
  { name: "commercial_ad", description: "Create commercial grade ad with QA 95 and human approval." },
  { name: "brand_kit_setup", description: "First time brand kit setup. After lock, change only on explicit command." },
  { name: "change_request", description: "Apply only requested change and create brain version." }
];

export const EXTERNAL_AGENTS = [
  { id: "chatgpt", name: "ChatGPT", method: "Plugins, Add custom MCP server, paste URL, OAuth or bearer token", benefit: "User chats in ChatGPT, LUXOR9 factory runs with locked brain" },
  { id: "claude", name: "Claude", method: "Customize, Connectors, Add custom connector, paste MCP URL", benefit: "Claude can read brand kit and propose content without restarting" },
  { id: "cursor", name: "Cursor", method: "Add mcpServers luxor9 url and Authorization header in mcp.json", benefit: "Builder agent can create factory jobs and version snapshots" },
  { id: "windsurf", name: "Windsurf", method: "MCP registry or mcp_config.json serverUrl", benefit: "Coding agent connects to studio brain" },
  { id: "vscode", name: "VS Code", method: "MCP server config with http url and headers", benefit: "Developer workflow plugin" },
  { id: "codex", name: "Codex", method: "MCP config url with bearer token", benefit: "Code agent can audit quality and create versions" },
  { id: "n8n", name: "n8n", method: "MCP Client node or HTTP JSON-RPC to /api/mcp", benefit: "Automation workflows trigger daily factory" },
  { id: "langchain_deepagents", name: "LangChain DeepAgents", method: "MCP adapter tool server url", benefit: "DeepAgents use LUXOR9 as governed studio tool" },
  { id: "composio", name: "Composio", method: "Connector layer for Instagram LinkedIn Canva and apps", benefit: "Social and design apps connected per tenant" }
];

export function clientConfig(clientId, appUrl, tokenPlaceholder) {
  const url = (appUrl || "https://studio.luxor9.com").replace(/\/$/, "") + "/api/mcp";
  const token = tokenPlaceholder || "Bearer YOUR_TENANT_TOKEN";
  if (clientId === "cursor" || clientId === "vscode") return { mcpServers: { luxor9: { url, headers: { Authorization: token } } } };
  if (clientId === "windsurf") return { mcpServers: { luxor9: { serverUrl: url, headers: { Authorization: token } } } };
  if (clientId === "n8n") return { node: "MCP Client", serverUrl: url, authentication: "Bearer", header: "Authorization: " + token };
  if (clientId === "langchain_deepagents") return { mcpServers: { luxor9: { transport: "streamable_http", url, headers: { Authorization: token } } } };
  return { name: "LUXOR9 Brain Factory", serverUrl: url, authentication: "OAuth or Bearer tenant token", scopes: MCP_SCOPES };
}

export function pluginManifest(appUrl) {
  const base = (appUrl || "https://studio.luxor9.com").replace(/\/$/, "");
  return {
    name: "LUXOR9 Brain Factory",
    version: "9.0.0",
    mcpServerUrl: base + "/api/mcp",
    transport: "streamable_http_json_rpc",
    auth: "Bearer tenant token or OAuth",
    tools: MCP_TOOLS_V9,
    resources: MCP_RESOURCES,
    prompts: MCP_PROMPTS,
    externalAgents: EXTERNAL_AGENTS,
    safety: {
      lockedMemory: "Brand kit and flow change only on explicit user command",
      publish: "Human approval required",
      tenantIsolation: "Token scoped to one tenant",
      quality: "External agent cannot lower quality gates"
    }
  };
}
