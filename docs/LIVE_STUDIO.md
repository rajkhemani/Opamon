
# Live Studio v5

## Live agent chat
UI: LiveStudio component on dashboard.
API: POST /api/agent/chat
Stream: POST /api/agent/stream returns server-sent events from Chief of Staff and subagents.
Production: set AGENT_WORKER_URL and AGENT_WORKER_TOKEN to proxy to DeepAgents worker.

## Connector OAuth per tenant
UI buttons call POST /api/connectors/oauth with tenantSlug and connector.
Demo mode returns signed callback URL.
Live mode env:
COMPOSIO_API_KEY=
COMPOSIO_AUTH_GMAIL=
COMPOSIO_AUTH_GOOGLEDRIVE=
COMPOSIO_AUTH_NOTION=
COMPOSIO_AUTH_SLACK=
COMPOSIO_AUTH_GITHUB=
COMPOSIO_AUTH_HUBSPOT=
COMPOSIO_AUTH_STRIPE=
COMPOSIO_AUTH_YOUTUBE=
COMPOSIO_AUTH_INSTAGRAM=
COMPOSIO_AUTH_LINKEDIN=
COMPOSIO_CONNECT_URL_TEMPLATE=https://your-composio-link-flow.example/start?userId={userId}&authConfigId={authConfigId}&callbackUrl={callbackUrl}&state={state}

Use tenant slug or organization id as Composio user_id. Never trust browser supplied tenant in production; derive from authenticated session.

## Hosted MCP endpoint with tenant auth
Endpoint: POST /api/mcp
Header: Authorization: Bearer demo_luxor9_owner
Production: ALLOW_DEMO_TOKENS=false and MCP_TENANT_TOKENS JSON map, or database mcp_tokens with hashed tokens.

Example tools/list:
{"jsonrpc":"2.0","id":1,"method":"tools/list"}

Example create film job:
{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"studio.create_film_job","arguments":{"brief":"30 second premium brand film","duration":30,"format":"9:16"}}}

Token tenant is forced. Tenant mismatch returns 403.

## One-click film job
POST /api/film-jobs
{"tenantSlug":"luxor9","brief":"Premium brand film","duration":30,"format":"9:16","publishTargets":["instagram","youtube","linkedin"]}

Creates shot plan, Blender presets, QA gate, 4K MoviePy render profile, publish plan.
Set WORKER_SERVER_URL and WORKER_TOKEN to dispatch to always-on worker.
Publish execution remains approval gated.
