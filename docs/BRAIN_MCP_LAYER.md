
# Graded Brain + MCP Plugin Layer v9

## Creator problem solved
First time creator sets brand kit, voice, edit style, flow, platforms, approval and quality gates.
Next day agent does not restart. It loads locked brain context and creates only today's delta.
Change happens only when user explicitly says change, update, badal, replace, from now.

## Memory grades
G0 Working: today brief and active edit.
G1 Episodic: past videos, approvals, rejections, post IDs.
G2 Semantic brand: brand kit, logo, colors, fonts, voice, face, wardrobe, offer, CTA. Locked.
G3 Procedural flow: daily schedule, platforms, edit style, caption style, approval. Locked.
G4 Strategic learning: winning hooks, losing patterns, competitor gaps, growth evidence.
G5 Constitution: quality gates, human approval, publish block, pricing, premium duration. Never auto change.

## Change rule
Inferred brand change = candidate only.
External AI agent suggestion = candidate only.
Explicit user change = new brain version with diff and audit.
Growth learning can update G4 with evidence, cannot change brand kit or flow.

## MCP plugin layer
MCP server URL: /api/mcp
Transport: streamable HTTP JSON-RPC
Auth: Bearer tenant token or OAuth
Primitives: tools, resources, prompts

Tools: brain.get_context, brain.brand_kit, brain.propose_memory, brain.apply_explicit_change, factory.run_daily, quality.audit, growth.audit, connector.list, connector.connect, distribution.publish_plan, version.snapshot

Resources: luxor://tenant/{tenantSlug}/brain, brand-kit, flow, quality-gates, growth, connectors
Prompts: daily_creator_video, commercial_ad, brand_kit_setup, change_request

Connect: ChatGPT, Claude, Cursor, Windsurf, VS Code, Codex, n8n, LangChain DeepAgents, Composio.
Safety: tenant scoped token, scopes, locked memory, human publish approval, quality gates cannot be lowered.
