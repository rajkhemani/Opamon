# OPA Chat Interface Spec

Version: 19.0.0
Principle: Speak or type. Reasoning becomes records. Tools act only with proof and approval.

## Layout

Desktop:
- Left rail: File Vault with folders, search, upload, lock state.
- Center: Chat and voice tunnel.
- Right rail: Reasoning records, tool records, cost, risk, approval state.
- Bottom: Composer with Speak primary, Attach, Command, Send, Stop.

Mobile:
- Bottom nav: Chat, Files, Tools, Approval.
- Voice button in thumb zone.
- Reasoning records open as sheet.
- Approval opens as bottom sheet.

## Composer grammar

- @ attaches file or folder.
- # targets shot, job, or record.
- / runs skill.
- + adds tool, plugin, or connector.

Example:
@BrandKit #S03 /fix-shot make entry slower, keep Hindi voice

Voice example:
S03, make entry slower. Keep Hindi voice. Do not change brand lock.

## Real-time voice

States: Idle, Listening, Thinking, Speaking, Interrupted, Fixing, Approval, Sealed, Published, Failed.
Barge-in stop target: 150 ms.
Transcript: field notes with speaker labels.
Prosody changes feel, never permission.

## Reasoning records

Visible reasoning is a record trail:
Intent, Plan, Evidence, Tool call, Cost, Risk, Approval need, Next action.

The interface does not dump hidden chain text. It shows decision proof the user can audit.

## Tools

Categories: Generation, Editing, Publishing, Research, Analytics, Files, Payments.
Every tool call leaves number, input summary, status, cost, proof state, approval state, receipt.
Publishing and payments require approval.

## Skills

Skills run by slash command:
- /brand-lock
- /fix-shot
- /language-qa
- /approval-audit
- /publish-receipt
- /cost-guard
- /research

Each skill record shows command, version, input, output, score, proof state.

## Plugins

Plugin manifest: name, version, author, permissions, tools, skills, connectors, sandbox, signature, pricing.
Plugins run sandboxed and tenant scoped.
Unsigned plugins stay locked.
Publishing plugins require exact draft approval.

## Connectors

Connectors live in Tools drawer and Agency, never as home chip wall.
OAuth is per tenant.
MCP is hosted with tenant auth.
Composio connectors leave tool records.

Connectors: Instagram, LinkedIn, YouTube, TikTok, X, Canva, Google Drive, Notion, Slack, WhatsApp.

## File and folder management

Folders: Brand Kit, Briefs, Shots, Renders, Languages, Approvals, Receipts, Client Assets.
Actions: Upload, Preview, Attach to chat, Version, Lock, Rename, Move, Share, Trash, Restore, Audit.
Preview types: image, video, audio, pdf, doc, sheet, slides, text, code.

Rules:
- Brand Kit folder is locked by Brain Lock.
- Attach file with @ token or drag into chat.
- Every version keeps author, time, reason.
- Trash is reversible until retention expiry.
- Tenant files never mix.

## Final test

Stranger opens chat, speaks one line, attaches Brand Kit with @, targets #S03, runs /fix-shot, sees reasoning records, understands cost and risk, approves exact draft, receives publish receipt without asking what to tap next.
