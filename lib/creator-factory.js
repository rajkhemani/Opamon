
export const SOCIAL_CONNECTORS = [
  { slug: "instagram", name: "Instagram", authEnv: "COMPOSIO_AUTH_INSTAGRAM", use: "Reels publish, stories, comments, insights", publish: true, analytics: true },
  { slug: "linkedin", name: "LinkedIn", authEnv: "COMPOSIO_AUTH_LINKEDIN", use: "B2B video, founder authority, leads, page posts", publish: true, analytics: true },
  { slug: "canva", name: "Canva", authEnv: "COMPOSIO_AUTH_CANVA", use: "Cover, thumbnail, carousel, brand template, ad resize", publish: false, analytics: false, design: true },
  { slug: "youtube", name: "YouTube", authEnv: "COMPOSIO_AUTH_YOUTUBE", use: "Shorts, long video up to 5 min premium, analytics", publish: true, analytics: true },
  { slug: "tiktok", name: "TikTok", authEnv: "COMPOSIO_AUTH_TIKTOK", use: "Short video, trend sounds, creator analytics", publish: true, analytics: true },
  { slug: "facebook", name: "Facebook", authEnv: "COMPOSIO_AUTH_FACEBOOK", use: "Page reels, community, ads asset delivery", publish: true, analytics: true },
  { slug: "threads", name: "Threads", authEnv: "COMPOSIO_AUTH_THREADS", use: "Text hook, clip thread, conversation", publish: true, analytics: true },
  { slug: "x", name: "X", authEnv: "COMPOSIO_AUTH_X", use: "Clip post, launch thread, market signal", publish: true, analytics: true },
  { slug: "pinterest", name: "Pinterest", authEnv: "COMPOSIO_AUTH_PINTEREST", use: "Idea pins, cover traffic, evergreen discovery", publish: true, analytics: true },
  { slug: "googledrive", name: "Google Drive", authEnv: "COMPOSIO_AUTH_GOOGLEDRIVE", use: "Assets, final delivery, client approval files", publish: false, analytics: false },
  { slug: "notion", name: "Notion", authEnv: "COMPOSIO_AUTH_NOTION", use: "Content calendar, brand bible, client portal", publish: false, analytics: false }
];

export const FACTORY_PLANS = [
  { id: "creator_lite", name: "Creator Lite", priceInr: 499, priceUsd: 7, maxDurationSec: 30, videosPerDay: 1, platforms: 2, approval: "human_required", commercialAds: true, positioning: "Daily reel factory for starting creators" },
  { id: "creator_pro", name: "Creator Pro", priceInr: 999, priceUsd: 15, maxDurationSec: 60, videosPerDay: 2, platforms: 4, approval: "human_or_trusted_auto", commercialAds: true, positioning: "Creator growth plus commercial ad variants" },
  { id: "brand_studio", name: "Brand Studio", priceInr: 1999, priceUsd: 29, maxDurationSec: 120, videosPerDay: 4, platforms: 7, approval: "team_approval", commercialAds: true, positioning: "Agency and brand daily content factory" },
  { id: "premium_film", name: "Premium Film", priceInr: 4999, priceUsd: 79, maxDurationSec: 300, videosPerDay: 8, platforms: 10, approval: "director_approval", commercialAds: true, positioning: "5 minute premium film, ad campaign, launch story" }
];

export const FACTORY_PIPELINE = [
  { id: "research", name: "Market research", agent: "Research Agent", output: "Trend, pain, search demand, audience language", gate: "Source logged" },
  { id: "competitor", name: "Competitor audit", agent: "Competitor Agent", output: "Top hooks, gaps, pricing, creative pattern", gate: "Benchmark score" },
  { id: "idea", name: "Idea factory", agent: "Idea Agent", output: "7 angles ranked by hook and conversion", gate: "Angle selected" },
  { id: "script", name: "Script and hook", agent: "Script Agent", output: "Hook, story, CTA, caption, hashtags", gate: "Hook score 90 plus" },
  { id: "storyboard", name: "Storyboard and Canva cover", agent: "Design Agent", output: "Shots, cover, thumbnail, carousel variant", gate: "Brand lock" },
  { id: "generation", name: "Video generation", agent: "AI Studio Agent", output: "Shots generated with identity and camera control", gate: "Identity lock" },
  { id: "edit", name: "Edit, voice, captions", agent: "Finish Agent", output: "Voice, music ducking, subtitles, logo, loudness", gate: "Audio clean" },
  { id: "quality", name: "Benchmark quality audit", agent: "QA Agent", output: "100 point score with fixes", gate: "Social 90, commercial 95, premium 97" },
  { id: "version", name: "Version control", agent: "Version Agent", output: "v1, v2, approved snapshot, rollback point", gate: "Hash and diff saved" },
  { id: "approval", name: "Human in loop approval", agent: "Chief of Staff", output: "Approve, reject, request change in one tap", gate: "Human decision logged" },
  { id: "publish", name: "Publish factory", agent: "Distribution Agent", output: "Instagram, LinkedIn, YouTube, TikTok, X, Threads post", gate: "Connector account verified" },
  { id: "growth", name: "Audited growth loop", agent: "Growth Agent", output: "Views, retention, saves, shares, leads, next idea", gate: "Platform post ID and timestamp" }
];

export const QUALITY_GATES = [
  { id: "hook", name: "Hook strength", max: 15 },
  { id: "retention", name: "Retention structure", max: 15 },
  { id: "identity_brand", name: "Identity and brand lock", max: 15 },
  { id: "visual", name: "Visual commercial grade", max: 15 },
  { id: "audio_caption", name: "Voice, music, captions", max: 10 },
  { id: "platform_fit", name: "Platform fit", max: 10 },
  { id: "compliance", name: "Compliance and claims", max: 10 },
  { id: "cta", name: "CTA and conversion", max: 10 }
];

export function getPlan(planId) {
  return FACTORY_PLANS.find((p) => p.id === planId) || FACTORY_PLANS[1];
}

export function auditContent(input) {
  const mode = input.mode || "social";
  const threshold = mode === "premium" ? 97 : mode === "commercial" ? 95 : 90;
  const scores = input.scores || { hook: 14, retention: 14, identity_brand: 14, visual: 14, audio_caption: 9, platform_fit: 9, compliance: 10, cta: 9 };
  const detail = QUALITY_GATES.map((g) => {
    const score = Math.min(Number(scores[g.id] || 0), g.max);
    return { ...g, score, pass: score >= Math.ceil(g.max * 0.85), fix: score >= Math.ceil(g.max * 0.85) ? "Locked" : "Improve " + g.name.toLowerCase() + " before publish" };
  });
  const total = detail.reduce((s, x) => s + x.score, 0);
  return { mode, threshold, total, pass: total >= threshold && detail.every((x) => x.pass), detail, verdict: total >= threshold ? "Ready for human approval" : "Auto-fix loop required before publish" };
}

export function versionCheck(input) {
  const required = ["brief", "research", "script", "storyboard", "voice", "captions", "cover", "finalVideo", "qaReport"];
  const assets = input.assets || {};
  const present = required.filter((k) => assets[k]);
  return {
    version: input.version || "v1",
    complete: present.length === required.length,
    present,
    missing: required.filter((k) => !assets[k]),
    snapshot: { hash: input.hash || "pending_render_hash", rollback: "previous_approved_version", diff: input.diff || "Initial factory version" }
  };
}

export function planDailyFactory(input) {
  const plan = getPlan(input.planId);
  const requestedDuration = Number(input.durationSec || 30);
  const durationSec = Math.min(requestedDuration, plan.maxDurationSec);
  const platforms = (input.platforms && input.platforms.length ? input.platforms : ["instagram", "linkedin", "canva"]).slice(0, plan.platforms);
  const niche = input.niche || "AI creator brand";
  const goal = input.goal || "growth and leads";
  const brief = input.brief || ("Daily " + durationSec + " second video for " + niche + " to drive " + goal);
  const mode = durationSec >= 300 ? "premium" : input.mode || "commercial";
  const audit = auditContent({ mode, scores: input.scores });
  const angles = [
    "Pain point hook: problem audience feels daily",
    "Competitor gap: what market is doing wrong",
    "Proof story: before, struggle, result",
    "Tutorial: 3 step value in one video",
    "Offer ad: product benefit with CTA",
    "Founder authority: opinion with evidence",
    "Trend remix: current format with brand angle"
  ];
  return {
    tenantSlug: input.tenantSlug || "luxor9",
    singleLineBrief: brief,
    niche, goal, plan, requestedDuration, durationSec,
    durationLocked: requestedDuration > plan.maxDurationSec,
    upgradeNote: requestedDuration > plan.maxDurationSec ? "Upgrade required for " + requestedDuration + "s. Current plan allows " + plan.maxDurationSec + "s." : "Duration allowed in plan",
    platforms,
    connectors: SOCIAL_CONNECTORS.filter((c) => platforms.includes(c.slug)),
    approvalMode: input.approvalMode || plan.approval,
    humanInLoop: true,
    autoPublishRule: "Publish only after quality gate pass and human approval, unless trusted auto mode is enabled by owner.",
    scheduleIST: [
      { time: "07:00", phase: "research", cronUtc: "30 1 * * *", task: "Market and competitor research" },
      { time: "09:00", phase: "production", cronUtc: "30 3 * * *", task: "Idea, script, generation, edit, QA, version" },
      { time: "18:00", phase: "publish", cronUtc: "30 12 * * *", task: "Approved content publish window" },
      { time: "22:00", phase: "growth", cronUtc: "30 16 * * *", task: "Audited growth snapshot and tomorrow learning" }
    ],
    pipeline: FACTORY_PIPELINE,
    sevenDayAngles: angles.map((angle, i) => ({ day: i + 1, angle, format: durationSec >= 120 ? "story film" : "reel or ad", cta: goal })),
    audit,
    version: versionCheck({ version: "v1", assets: { brief: true, research: true, script: true, storyboard: true, voice: true, captions: true, cover: true, qaReport: true } }),
    growthAudit: {
      metrics: ["views", "watch_time", "retention_3s", "completion_rate", "saves", "shares", "comments", "profile_visits", "follows", "leads", "sales"],
      auditRule: "Every metric must carry platform, post ID, timestamp and source connector.",
      learning: "Winning hook pattern becomes tomorrow research input. Losing pattern is blocked."
    },
    pricingPosition: "Field tools sell credits. LUXOR9 sells daily finished outcome: research, video, QA, version, approval, publish and growth audit in one factory."
  };
}

export function growthAudit(input) {
  const views = Number(input.views || 0);
  const likes = Number(input.likes || 0);
  const comments = Number(input.comments || 0);
  const shares = Number(input.shares || 0);
  const saves = Number(input.saves || 0);
  const follows = Number(input.follows || 0);
  const leads = Number(input.leads || 0);
  const pct = (n) => views ? Number(((n / views) * 100).toFixed(2)) : 0;
  const engagementRate = pct(likes + comments + shares + saves);
  const saveRate = pct(saves);
  const shareRate = pct(shares);
  const followRate = pct(follows);
  const leadRate = pct(leads);
  const score = Math.min(100, Math.round(engagementRate * 4 + saveRate * 8 + shareRate * 10 + followRate * 12 + leadRate * 20));
  return {
    platform: input.platform || "instagram",
    postId: input.postId || "pending_platform_post_id",
    auditedAt: new Date().toISOString(),
    source: input.source || "connector_insights",
    views, engagementRate, saveRate, shareRate, followRate, leadRate, score,
    verdict: score >= 70 ? "Scale this angle" : score >= 40 ? "Improve hook and CTA" : "Kill angle, research new pain point",
    nextActions: score >= 70 ? ["Make part 2", "Turn into commercial ad variant", "Pin comment CTA"] : ["Rewrite first 2 seconds", "Add proof frame", "Change cover and caption"]
  };
}
