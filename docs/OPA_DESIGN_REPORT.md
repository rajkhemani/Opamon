# OPA Design Report

Name: OPA by Luxor9 OS
Version: 19.0.0
Brand kit: Luxor9 black greyish kit applied
Layer: Chat interface with realtime voice, reasoning records, tools, skills, plugins, connectors, file vault

Layout:
- Desktop: File Vault rail, chat and voice center, reasoning and tool proof rail
- Mobile: Chat, Files, Tools, Approval bottom nav
- Composer: Speak primary, Attach, Command, Send, Stop

Composer grammar:
- @ file or folder
- # shot, job, or record
- / skill
- + tool, plugin, or connector

Reasoning records:
Intent, Plan, Evidence, Tool call, Cost, Risk, Approval need, Next action

Registries:
- Tools: Generation, Editing, Publishing, Research, Analytics, Files, Payments
- Skills: /brand-lock, /fix-shot, /language-qa, /approval-audit, /publish-receipt, /cost-guard, /research
- Plugins: sandboxed, signed, tenant scoped
- Connectors: Instagram, LinkedIn, YouTube, TikTok, X, Canva, Google Drive, Notion, Slack, WhatsApp
- Files: Brand Kit, Briefs, Shots, Renders, Languages, Approvals, Receipts, Client Assets

Removal rules still active:
- No duplicate navigation
- No flow chips
- No brand kit section in main flow
- No connector chip wall on home
- No placeholder shot icons
- No soft generic cards
- No tiny explanatory labels
- No waiting cards with no decision
- No claims without proof state

Still required:
- Live realtime voice session
- Connector OAuth per tenant
- Plugin sandbox runtime
- File storage bucket and virus scan
- Stranger chat test on Android and iPhone
