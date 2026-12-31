
export const AGENTS = [
  { id: "chief_of_staff", name: "Chief of Staff", role: "Only interface to founder, plans, delegates, approval gates" },
  { id: "director", name: "Director Agent", role: "Script, shot list, emotional arc, hook engineering" },
  { id: "camera", name: "Camera Agent", role: "Preset selection, Blender rig, lens and movement continuity" },
  { id: "identity", name: "Identity Agent", role: "Face, wardrobe, voice and character bible lock" },
  { id: "blender", name: "Blender Agent", role: "Control video, depth, layout and previs for every shot" },
  { id: "generation", name: "Generation Agent", role: "Routes Wan, VACE, Phantom, LTX, FramePack, ComfyUI and flagship plates" },
  { id: "audio", name: "Audio Agent", role: "Voice lock, lip sync, music, loudness and pronunciation QA" },
  { id: "qa", name: "QA Agent", role: "100 point score, mistake register, rerender decision" },
  { id: "distribution", name: "Distribution Agent", role: "Captions, scheduling, posting and analytics through connectors" },
  { id: "connector_ops", name: "Connector Ops Agent", role: "Composio discovery, OAuth connection and tool execution" },
  { id: "revenue", name: "Revenue Agent", role: "Tenant plan, license, quota, billing and client approval" }
];

export const CONNECTORS = [
  { category: "Communication", apps: ["Gmail", "Outlook", "Slack", "Discord", "Telegram", "WhatsApp Business"] },
  { category: "Docs and Knowledge", apps: ["Google Drive", "Google Docs", "Google Sheets", "Notion", "Confluence"] },
  { category: "Productivity", apps: ["Google Calendar", "Outlook Calendar", "Linear", "Jira", "Asana", "ClickUp", "Trello"] },
  { category: "Engineering", apps: ["GitHub", "GitLab", "Vercel", "Supabase", "Postgres"] },
  { category: "CRM and Sales", apps: ["HubSpot", "Salesforce", "Zoho CRM", "Pipedrive"] },
  { category: "Commerce and Billing", apps: ["Stripe", "Shopify", "Razorpay", "QuickBooks"] },
  { category: "Social and Video", apps: ["YouTube", "Instagram", "Facebook", "Threads", "X", "LinkedIn", "TikTok"] },
  { category: "Storage and Media", apps: ["Google Drive", "Dropbox", "Box", "Cloudinary", "Mux"] }
];

export const MCP_TOOLS = [
  "studio.plan_film", "studio.create_project", "studio.create_shot", "studio.route_job",
  "blender.control_pass", "comfyui.queue_workflow", "generation.render_shot",
  "audio.lock_voice", "qa.score_shot", "render.final_4k_moviepy",
  "tenant.usage", "license.validate", "connector.search", "connector.execute",
  "distribution.schedule_post", "version.snapshot", "version.rollback"
];

export const VERSIONING = [
  { item: "Studio config", rule: "config/studio.config.json with schemaVersion and semver" },
  { item: "Timeline", rule: "JSON schema, migration folder, deterministic seed per shot" },
  { item: "Presets and prompts", rule: "Git versioned registry, every change reviewed" },
  { item: "Models and workflows", rule: "Registry pins model, workflow hash and license note" },
  { item: "Assets", rule: "Manifest with hash, tenant, project, shot and approval state" },
  { item: "Releases", rule: "CHANGELOG, release channel stable, beta, tenant pinned version" }
];

export const EXTREME_MATRIX = [
  { axis: "Control", generator: "Prompt plus camera preset", luxor9: "Blender control, depth, layout, lens, seed and identity lock per shot" },
  { axis: "Continuity", generator: "Clip by clip drift risk", luxor9: "Character bible, wardrobe lock, voice lock and QA gate across film" },
  { axis: "Agents", generator: "Manual workflow", luxor9: "DeepAgents chief of staff with specialist subagents" },
  { axis: "Connectors", generator: "Download and reupload", luxor9: "Composio MCP to mail, docs, CRM, billing, social and storage" },
  { axis: "Versioning", generator: "History gallery", luxor9: "Git-native project, timeline schema, snapshot and rollback" },
  { axis: "Business", generator: "Credits", luxor9: "Multi-tenant SaaS, licensing, white-label, quota and client approval" },
  { axis: "Finish", generator: "Platform export", luxor9: "4K MoviePy and FFmpeg, logo, subtitles, loudness, multi-format" },
  { axis: "Cost route", generator: "Paid generation only", luxor9: "Free quota route, local ComfyUI, Kaggle, ZeroGPU, paid only when justified" }
];
