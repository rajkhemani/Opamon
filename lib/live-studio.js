
export const CONNECTOR_BUTTONS = [
  { slug: "gmail", name: "Gmail", category: "Communication", authEnv: "COMPOSIO_AUTH_GMAIL", purpose: "Client mail, approvals, delivery" },
  { slug: "googledrive", name: "Google Drive", category: "Storage", authEnv: "COMPOSIO_AUTH_GOOGLEDRIVE", purpose: "Briefs, assets, final delivery" },
  { slug: "googlesheets", name: "Google Sheets", category: "Docs", authEnv: "COMPOSIO_AUTH_GOOGLESHEETS", purpose: "Shot list, QA sheet, leads" },
  { slug: "notion", name: "Notion", category: "Knowledge", authEnv: "COMPOSIO_AUTH_NOTION", purpose: "Brand bible, SOP, client portal" },
  { slug: "slack", name: "Slack", category: "Communication", authEnv: "COMPOSIO_AUTH_SLACK", purpose: "Approval alerts, render status" },
  { slug: "github", name: "GitHub", category: "Engineering", authEnv: "COMPOSIO_AUTH_GITHUB", purpose: "Version control, workflows, releases" },
  { slug: "linear", name: "Linear", category: "Productivity", authEnv: "COMPOSIO_AUTH_LINEAR", purpose: "Tasks, bugs, production pipeline" },
  { slug: "hubspot", name: "HubSpot", category: "CRM", authEnv: "COMPOSIO_AUTH_HUBSPOT", purpose: "Leads, deals, client follow-up" },
  { slug: "stripe", name: "Stripe", category: "Billing", authEnv: "COMPOSIO_AUTH_STRIPE", purpose: "Plans, invoices, license payment" },
  { slug: "youtube", name: "YouTube", category: "Publish", authEnv: "COMPOSIO_AUTH_YOUTUBE", purpose: "Upload, schedule, analytics" },
  { slug: "instagram", name: "Instagram", category: "Publish", authEnv: "COMPOSIO_AUTH_INSTAGRAM", purpose: "Reels publish and insights" },
  { slug: "linkedin", name: "LinkedIn", category: "Publish", authEnv: "COMPOSIO_AUTH_LINKEDIN", purpose: "B2B distribution and leads" },
  { slug: "canva", name: "Canva", category: "Design", authEnv: "COMPOSIO_AUTH_CANVA", purpose: "Cover, thumbnail, carousel, brand template, ad resize" },
  { slug: "tiktok", name: "TikTok", category: "Publish", authEnv: "COMPOSIO_AUTH_TIKTOK", purpose: "Short video, trend sounds, creator analytics" },
  { slug: "facebook", name: "Facebook", category: "Publish", authEnv: "COMPOSIO_AUTH_FACEBOOK", purpose: "Page reels, community, ads delivery" },
  { slug: "threads", name: "Threads", category: "Publish", authEnv: "COMPOSIO_AUTH_THREADS", purpose: "Clip thread and conversation" },
  { slug: "x", name: "X", category: "Publish", authEnv: "COMPOSIO_AUTH_X", purpose: "Clip post and launch thread" },
  { slug: "pinterest", name: "Pinterest", category: "Publish", authEnv: "COMPOSIO_AUTH_PINTEREST", purpose: "Idea pins and evergreen traffic" }
];

export const FILM_PIPELINE = [
  { id: "brief", name: "Brief locked", agent: "Chief of Staff", gate: "Tenant and quota check" },
  { id: "script", name: "Script and hook", agent: "Director", gate: "Hook approved" },
  { id: "keyframes", name: "Keyframes and identity", agent: "Identity", gate: "Face and wardrobe approved" },
  { id: "blender", name: "Blender control every shot", agent: "Camera-Blender", gate: "Camera path approved" },
  { id: "generation", name: "Model routing and generation", agent: "Generation", gate: "Cost per approved second" },
  { id: "audio", name: "Voice, music, lip sync", agent: "Audio", gate: "Pronunciation approved" },
  { id: "qa", name: "QA 100 point gate", agent: "QA", gate: "95 plus for paid brand" },
  { id: "finish", name: "4K MoviePy finish", agent: "Render", gate: "Logo, subtitles, loudness" },
  { id: "publish", name: "Publish through connectors", agent: "Distribution", gate: "Human publish approval" },
  { id: "learn", name: "Analytics and version snapshot", agent: "Revenue", gate: "Snapshot committed" }
];

export function connectorStateForTenant(tenantSlug) {
  const seed = String(tenantSlug || "luxor9");
  return CONNECTOR_BUTTONS.map((c, i) => ({
    ...c,
    tenantSlug: seed,
    status: "not_connected",
    connectedAccountId: null
  }));
}

export function planFilmJob(input) {
  const tenantSlug = input.tenantSlug || "luxor9";
  const brief = input.brief || "30 second premium brand film";
  const duration = Number(input.duration || 30);
  const format = input.format || "9:16";
  const targets = input.publishTargets && input.publishTargets.length ? input.publishTargets : ["instagram", "youtube", "linkedin"];
  const weights = [0.15, 0.2, 0.25, 0.25, 0.15];
  const durations = weights.map((w) => Math.max(1, Math.floor(duration * w)));
  let remainder = Math.round(duration) - durations.reduce((a, b) => a + b, 0);
  const order = [2, 3, 1, 0, 4];
  let oi = 0;
  while (remainder > 0) { durations[order[oi % order.length]] += 1; remainder -= 1; oi += 1; }
  while (remainder < 0) { const idx = order[oi % order.length]; if (durations[idx] > 1) { durations[idx] -= 1; remainder += 1; } oi += 1; }
  const shots = [
    { id: "S01", title: "Hook crash zoom", duration: durations[0], preset: "crash_zoom", seed: 9001, agent: "Director" },
    { id: "S02", title: "Problem orbit", duration: durations[1], preset: "orbit_360", seed: 9002, agent: "Camera-Blender" },
    { id: "S03", title: "Reveal dolly push", duration: durations[2], preset: "dolly_push", seed: 9003, agent: "Generation" },
    { id: "S04", title: "Proof tracking shot", duration: durations[3], preset: "tracking_side", seed: 9004, agent: "Identity" },
    { id: "S05", title: "CTA logo lockup", duration: durations[4], preset: "hero_lockup", seed: 9005, agent: "QA" }
  ];
  return {
    tenantSlug, brief, duration, format, publishTargets: targets,
    status: "queued", approvalRequired: ["keyframes", "publish"],
    qaThreshold: 95, renderProfile: format === "9:16" ? "brand_4k_vertical" : "brand_4k_landscape",
    finalRenderer: "moviepy", blenderEveryShot: true,
    pipeline: FILM_PIPELINE, shots,
    workerPayload: { tenantSlug, brief, duration, format, shots, renderProfile: format === "9:16" ? "brand_4k_vertical" : "brand_4k_landscape", finalRenderer: "moviepy" },
    publishPlan: targets.map((t) => ({ target: t, action: "schedule_post", requiresApproval: true, connector: t }))
  };
}

export function agentReply(input) {
  const message = String(input.message || "").toLowerCase();
  const tenantSlug = input.tenantSlug || "luxor9";
  let intent = "film";
  if (message.includes("connect") || message.includes("oauth") || message.includes("gmail") || message.includes("slack")) intent = "connector";
  else if (message.includes("publish") || message.includes("post") || message.includes("instagram") || message.includes("youtube")) intent = "publish";
  else if (message.includes("qa") || message.includes("score") || message.includes("mistake")) intent = "qa";
  else if (message.includes("price") || message.includes("plan") || message.includes("license") || message.includes("billing")) intent = "revenue";
  else if (message.includes("render") || message.includes("4k") || message.includes("moviepy")) intent = "render";

  const map = {
    film: { agents: ["Director", "Camera-Blender", "Identity", "Generation", "QA"], reply: "Chief of Staff: Brief received for " + tenantSlug + ". Director will lock hook and shot list, Blender control on every shot, identity gate before generation, QA 95 plus before publish.", actions: ["create_film_job", "approve_keyframes"] },
    connector: { agents: ["Connector Ops", "Revenue"], reply: "Chief of Staff: Connector Ops will open per-tenant OAuth. Connection is scoped to " + tenantSlug + " only. Write and publish actions still need approval.", actions: ["open_connector_oauth", "audit_log"] },
    publish: { agents: ["Distribution", "QA", "Connector Ops"], reply: "Chief of Staff: Distribution prepared publish plan. QA gate first, human publish approval second, connector execution third. No silent posting.", actions: ["qa_gate", "approve_publish", "schedule_post"] },
    qa: { agents: ["QA", "Identity", "Audio"], reply: "Chief of Staff: QA will score identity, camera, motion, audio, brand and finish out of 100. Below 90 rerender. Below 95 no paid brand publish.", actions: ["score_shots", "mistake_register"] },
    revenue: { agents: ["Revenue"], reply: "Chief of Staff: Revenue checks tenant plan, license, quota and payment state before expensive render. Expensive job blocked if quota fails.", actions: ["check_plan", "check_license", "check_quota"] },
    render: { agents: ["Generation", "Render", "QA"], reply: "Chief of Staff: Render route locked. Blender control, model routing, 4K MoviePy finish, subtitles, logo and loudness in final pass.", actions: ["queue_worker", "render_4k_moviepy"] }
  };
  return { tenantSlug, intent, ...map[intent], approvalRequired: intent === "publish" || intent === "film" };
}

export const HOSTED_MCP_TOOLS = [
  { name: "studio.plan_film", description: "Plan film job for authenticated tenant", scope: "studio:read" },
  { name: "studio.create_film_job", description: "Create one-click film job from brief", scope: "studio:write" },
  { name: "connector.list", description: "List connector buttons and status for tenant", scope: "connector:read" },
  { name: "connector.connect", description: "Start per-tenant connector OAuth", scope: "connector:write" },
  { name: "qa.score_shot", description: "Score shot out of 100", scope: "studio:read" },
  { name: "tenant.usage", description: "Tenant usage and quota summary", scope: "tenant:read" },
  { name: "distribution.publish_plan", description: "Prepare publish plan, approval required", scope: "publish:write" },
  { name: "version.snapshot", description: "Request version snapshot", scope: "studio:write" }
];
