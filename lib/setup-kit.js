
export const SETUP_STEPS = [
  { id: "github", step: 1, title: "GitHub repo control", provider: "GitHub", required: true, authUrl: "https://github.com/login", actionUrl: "https://github.com/new", actionLabel: "Create private repo", why: "Version control, rollback, Vercel auto deploy, GitHub Actions finish render.", envKeys: [], verify: "Repo exists and this kit is pushed to main.", scale: "Branch protection, preview deploys, tagged studio versions." },
  { id: "vercel", step: 2, title: "Vercel control plane", provider: "Vercel", required: true, authUrl: "https://vercel.com/login", actionUrl: "https://vercel.com/new", actionLabel: "Import repo to Vercel", why: "Hosts studio, auth, API, MCP endpoint, setup wizard and tenant dashboard.", envKeys: ["NEXT_PUBLIC_APP_URL", "VERCEL_PROJECT_ID"], verify: "Production URL opens and /setup loads.", scale: "Preview per branch, custom domains per tenant, edge cache, rollback." },
  { id: "neon", step: 3, title: "Neon Postgres database", provider: "Neon", required: true, authUrl: "https://console.neon.tech/", actionUrl: "https://console.neon.tech/app/projects", actionLabel: "Create Neon project", why: "Real persistence for users, sessions, tenants, jobs, connectors, proof runs and audit.", envKeys: ["DATABASE_URL", "DATABASE_URL_UNPOOLED"], verify: "Pooled URL has -pooler host. Direct URL used for migration.", scale: "Branch per environment, pooled connections, read replicas later." },
  { id: "secrets", step: 4, title: "Generate owner secrets", provider: "LUXOR9 Setup", required: true, authUrl: "/setup", actionUrl: "/setup", actionLabel: "Generate in wizard", why: "Auth secret, worker token, agent token and MCP tenant token lock the system to you.", envKeys: ["AUTH_SECRET", "WORKER_TOKEN", "AGENT_WORKER_TOKEN", "MCP_TENANT_TOKENS"], verify: "Secrets generated once and saved in password manager.", scale: "Rotate per tenant, revoke MCP tokens, audit every action." },
  { id: "composio", step: 5, title: "Composio connectors", provider: "Composio", required: true, authUrl: "https://platform.composio.dev/", actionUrl: "https://platform.composio.dev?next_page=%2Fauth-configs", actionLabel: "Create auth configs", why: "Per-tenant OAuth for Gmail, Drive, Notion, Slack, GitHub, HubSpot, Stripe, YouTube, Instagram, LinkedIn.", envKeys: ["COMPOSIO_API_KEY", "COMPOSIO_CONNECT_URL_TEMPLATE", "COMPOSIO_AUTH_GMAIL", "COMPOSIO_AUTH_GOOGLEDRIVE", "COMPOSIO_AUTH_NOTION", "COMPOSIO_AUTH_SLACK", "COMPOSIO_AUTH_GITHUB", "COMPOSIO_AUTH_HUBSPOT", "COMPOSIO_AUTH_STRIPE", "COMPOSIO_AUTH_YOUTUBE", "COMPOSIO_AUTH_INSTAGRAM", "COMPOSIO_AUTH_LINKEDIN", "COMPOSIO_AUTH_CANVA", "COMPOSIO_AUTH_TIKTOK", "COMPOSIO_AUTH_FACEBOOK", "COMPOSIO_AUTH_THREADS", "COMPOSIO_AUTH_X", "COMPOSIO_AUTH_PINTEREST", "CRON_SECRET", "HYPERFRAMES_BIN", "BLOODMOTION_BIN", "BLOODSHOT_BIN", "NANO_CODE2VIDEO_REPO"], verify: "One connector OAuth returns to studio and saves connection.", scale: "One auth config per toolkit, connected account per tenant user." },
  { id: "worker", step: 6, title: "Always-on worker plane", provider: "Oracle Cloud / Cloudflare / HF", required: true, authUrl: "https://cloud.oracle.com/", actionUrl: "https://dash.cloudflare.com/", actionLabel: "Open worker cloud", why: "Runs ComfyUI, Blender every shot, model routing, 4K MoviePy finish and DeepAgents worker.", envKeys: ["WORKER_SERVER_URL", "WORKER_TOKEN", "AGENT_WORKER_URL", "AGENT_WORKER_TOKEN"], verify: "Worker health endpoint responds and film job dispatches.", scale: "Queue, GPU pool, tenant priority, cost per approved second." },
  { id: "higgsfield", step: 7, title: "Higgsfield proof API", provider: "Higgsfield", required: false, authUrl: "https://open.higgsfield.ai/", actionUrl: "https://open.higgsfield.ai/api-keys", actionLabel: "Create Higgsfield API key", why: "Competitor side of proof film. Fund balance, create key ID and secret.", envKeys: ["HF_API_KEY_ID", "HF_API_KEY_SECRET", "HF_MODEL_PATH"], verify: "Proof run changes Higgsfield status from awaiting credentials to submitted.", scale: "Benchmark every model release against LUXOR9 scorecard." },
  { id: "stripe", step: 8, title: "Stripe SaaS billing", provider: "Stripe", required: false, authUrl: "https://dashboard.stripe.com/login", actionUrl: "https://dashboard.stripe.com/apikeys", actionLabel: "Open Stripe API keys", why: "Plans, invoices, license payment, tenant upgrade and quota enforcement.", envKeys: ["STRIPE_SECRET_KEY", "STRIPE_WEBHOOK_SECRET"], verify: "Test checkout and webhook update tenant plan.", scale: "Usage billing, white-label license, enterprise self-host license." },
  { id: "domain", step: 9, title: "Domain and tenant routing", provider: "Vercel Domains / Cloudflare", required: false, authUrl: "https://vercel.com/dashboard", actionUrl: "https://dash.cloudflare.com/", actionLabel: "Open DNS control", why: "studio.luxor9.com, agency tenant subdomain, white-label custom domain.", envKeys: ["NEXT_PUBLIC_APP_URL"], verify: "Custom domain SSL active and tenant subdomain resolves.", scale: "Wildcard tenant domains, per-client brand domain." },
  { id: "lockdown", step: 10, title: "Lockdown and launch", provider: "LUXOR9 Control", required: true, authUrl: "/setup", actionUrl: "/api/setup/status", actionLabel: "Run setup status", why: "Turn demo off. Require auth, disable demo tokens, register owner, run proof film.", envKeys: ["REQUIRE_AUTH", "ALLOW_DEMO_TOKENS"], verify: "REQUIRE_AUTH=true, ALLOW_DEMO_TOKENS=false, owner login works, proof run persisted.", scale: "You control tenants, plans, connectors, MCP tokens, workers, versions and publish gates." }
];

export const ENV_SCHEMA = [
  { key: "NEXT_PUBLIC_APP_URL", label: "App URL", required: true, secret: false, placeholder: "https://studio.luxor9.com" },
  { key: "DATABASE_URL", label: "Neon pooled database URL", required: true, secret: true, placeholder: "postgresql://...-pooler.../neondb?sslmode=require" },
  { key: "DATABASE_URL_UNPOOLED", label: "Neon direct database URL", required: true, secret: true, placeholder: "postgresql://.../neondb?sslmode=require" },
  { key: "AUTH_SECRET", label: "Auth secret", required: true, secret: true, placeholder: "generated" },
  { key: "REQUIRE_AUTH", label: "Require auth", required: true, secret: false, placeholder: "true" },
  { key: "ALLOW_DEMO_TOKENS", label: "Allow demo tokens", required: true, secret: false, placeholder: "false" },
  { key: "MCP_TENANT_TOKENS", label: "MCP tenant tokens JSON", required: true, secret: true, placeholder: "{\"luxor_owner_token\":{\"tenantSlug\":\"luxor9\",\"role\":\"owner\",\"scopes\":[\"studio:read\",\"studio:write\",\"connector:read\",\"connector:write\",\"tenant:read\",\"publish:write\"]}}" },
  { key: "COMPOSIO_API_KEY", label: "Composio API key", required: true, secret: true, placeholder: "composio key" },
  { key: "COMPOSIO_CONNECT_URL_TEMPLATE", label: "Composio connect URL template", required: false, secret: false, placeholder: "https://...?userId={userId}&authConfigId={authConfigId}&callbackUrl={callbackUrl}&state={state}" },
  { key: "COMPOSIO_AUTH_GMAIL", label: "Composio Gmail auth config", required: false, secret: false, placeholder: "ac_..." },
  { key: "COMPOSIO_AUTH_GOOGLEDRIVE", label: "Composio Drive auth config", required: false, secret: false, placeholder: "ac_..." },
  { key: "COMPOSIO_AUTH_NOTION", label: "Composio Notion auth config", required: false, secret: false, placeholder: "ac_..." },
  { key: "COMPOSIO_AUTH_SLACK", label: "Composio Slack auth config", required: false, secret: false, placeholder: "ac_..." },
  { key: "COMPOSIO_AUTH_GITHUB", label: "Composio GitHub auth config", required: false, secret: false, placeholder: "ac_..." },
  { key: "COMPOSIO_AUTH_HUBSPOT", label: "Composio HubSpot auth config", required: false, secret: false, placeholder: "ac_..." },
  { key: "COMPOSIO_AUTH_STRIPE", label: "Composio Stripe auth config", required: false, secret: false, placeholder: "ac_..." },
  { key: "COMPOSIO_AUTH_YOUTUBE", label: "Composio YouTube auth config", required: false, secret: false, placeholder: "ac_..." },
  { key: "COMPOSIO_AUTH_INSTAGRAM", label: "Composio Instagram auth config", required: false, secret: false, placeholder: "ac_..." },
  { key: "COMPOSIO_AUTH_LINKEDIN", label: "Composio LinkedIn auth config", required: false, secret: false, placeholder: "ac_..." },
  { key: "WORKER_SERVER_URL", label: "Worker server URL", required: true, secret: false, placeholder: "https://worker.luxor9.com" },
  { key: "WORKER_TOKEN", label: "Worker token", required: true, secret: true, placeholder: "generated" },
  { key: "AGENT_WORKER_URL", label: "DeepAgents worker URL", required: false, secret: false, placeholder: "https://agent.luxor9.com/chat" },
  { key: "AGENT_WORKER_TOKEN", label: "Agent worker token", required: false, secret: true, placeholder: "generated" },
  { key: "HF_API_KEY_ID", label: "Higgsfield key ID", required: false, secret: true, placeholder: "key id" },
  { key: "HF_API_KEY_SECRET", label: "Higgsfield key secret", required: false, secret: true, placeholder: "key secret" },
  { key: "HF_MODEL_PATH", label: "Higgsfield model path", required: false, secret: false, placeholder: "bytedance/seedance-2.0/text-to-video" },
  { key: "STRIPE_SECRET_KEY", label: "Stripe secret key", required: false, secret: true, placeholder: "sk_live_..." },
  { key: "STRIPE_WEBHOOK_SECRET", label: "Stripe webhook secret", required: false, secret: true, placeholder: "whsec_..." },
  { key: "COMPOSIO_AUTH_CANVA", label: "Composio Canva auth config", required: false, secret: false, placeholder: "ac_..." },
  { key: "COMPOSIO_AUTH_TIKTOK", label: "Composio TikTok auth config", required: false, secret: false, placeholder: "ac_..." },
  { key: "COMPOSIO_AUTH_FACEBOOK", label: "Composio Facebook auth config", required: false, secret: false, placeholder: "ac_..." },
  { key: "COMPOSIO_AUTH_THREADS", label: "Composio Threads auth config", required: false, secret: false, placeholder: "ac_..." },
  { key: "COMPOSIO_AUTH_X", label: "Composio X auth config", required: false, secret: false, placeholder: "ac_..." },
  { key: "COMPOSIO_AUTH_PINTEREST", label: "Composio Pinterest auth config", required: false, secret: false, placeholder: "ac_..." },
  { key: "CRON_SECRET", label: "Daily factory cron secret", required: true, secret: true, placeholder: "generated" },
  { key: "FACTORY_TENANTS", label: "Daily factory tenants JSON", required: false, secret: false, placeholder: "[{\"tenantSlug\":\"luxor9\",\"niche\":\"AI creator\",\"planId\":\"brand_studio\",\"durationSec\":60}]" },
  { key: "HYPERFRAMES_BIN", label: "HyperFrames binary or npx command", required: false, secret: false, placeholder: "npx hyperframes" },
  { key: "BLOODMOTION_BIN", label: "bloodmotion binary path", required: false, secret: false, placeholder: "bloodmotion" },
  { key: "BLOODSHOT_BIN", label: "Bloodshot binary path", required: false, secret: false, placeholder: "bloodshot" },
  { key: "NANO_CODE2VIDEO_REPO", label: "NVIDIA nano-code2video repo path", required: false, secret: false, placeholder: "NVlabs/nanolize" },
  { key: "DEFAULT_SOURCE_LANGUAGE", label: "Default source language BCP47", required: false, secret: false, placeholder: "hi-IN" },
  { key: "DEFAULT_TARGET_LANGUAGES", label: "Default target languages", required: false, secret: false, placeholder: "hi-IN,en-IN,ar-AE,ur-PK" },
  { key: "ELEVENLABS_API_KEY", label: "ElevenLabs voice API key", required: false, secret: true, placeholder: "elevenlabs key" },
  { key: "AZURE_SPEECH_KEY", label: "Azure Speech key", required: false, secret: true, placeholder: "azure speech key" },
  { key: "AZURE_SPEECH_REGION", label: "Azure Speech region", required: false, secret: false, placeholder: "centralindia" },
  { key: "GOOGLE_TTS_API_KEY", label: "Google TTS API key", required: false, secret: true, placeholder: "google key" },
  { key: "GOOGLE_TRANSLATE_API_KEY", label: "Google Translate API key", required: false, secret: true, placeholder: "google key" },
  { key: "DEEPL_API_KEY", label: "DeepL API key", required: false, secret: true, placeholder: "deepl key" },
  { key: "WHISPER_MODEL", label: "Whisper STT model", required: false, secret: false, placeholder: "large-v3" },
  { key: "NLLB_MODEL", label: "NLLB translation model", required: false, secret: false, placeholder: "facebook/nllb-200-distilled-600M" },
  { key: "VERCEL_PROJECT_ID", label: "Vercel project ID or name", required: false, secret: false, placeholder: "luxor9-studio" },
  { key: "VERCEL_TEAM_ID", label: "Vercel team ID", required: false, secret: false, placeholder: "team_..." }
];

export function setupProgress(env = {}) {
  const required = ENV_SCHEMA.filter((x) => x.required);
  const done = required.filter((x) => {
    const value = String(env[x.key] || "").trim();
    if (!value) return false;
    if (x.key === "REQUIRE_AUTH") return value === "true";
    if (x.key === "ALLOW_DEMO_TOKENS") return value === "false";
    if (x.key === "NEXT_PUBLIC_APP_URL") return value.startsWith("https://");
    if (x.key === "DATABASE_URL") return /^postgres(ql)?:\/\//.test(value) && (value.includes("-pooler") || /:6543\//.test(value));
    if (x.secret && /SECRET|TOKEN|KEY/.test(x.key)) return value.length >= 32;
    return true;
  }).length;
  return { done, total: required.length, percent: Math.round((done / required.length) * 100), semantic: true };
}
