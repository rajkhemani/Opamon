# OPA UI/UX Improvement Spec

Version: 17.0.0
Brand: Luxor9 black greyish

## UX verdict

Old risk: beautiful screen, unclear next action.
New rule: every screen answers three questions in order.

1. What is happening now?
2. What proof do I see?
3. What is my one action?

## Core flow

Speak -> Record -> Shots -> Languages -> Quality -> Approval -> Publish plan

The user can interrupt at any point. Interruption stops the dot, freezes the current record, and asks for the fix by voice.

## Improvements applied

### 1. Voice Home

- Headline stays sentence case and left aligned.
- Tunnel dot shows state, not decoration.
- State chips make listening, speaking, interrupted, and approval visible.
- Primary voice button moves into thumb zone.
- Today job record sits above the button: brief, duration, language, QA state.

### 2. Duplex Studio

- Transcript becomes field notes with speaker labels.
- Tool results become records with number, status, and cost.
- Barge-in state is explicit: stopped, listening for fix.
- No hidden automation. Every tool action leaves a record.

### 3. Shot Board

- S01 to S05 are numbered records.
- Each shot shows duration, preset, seed state, and QA state.
- Voice edit target is clear: say the shot number, then the fix.

### 4. Language Wall

- Language rows use mono codes: HI, HINGLISH, EN-IN, UR, AR-AE, ES-MX.
- Pronunciation QA is separate from translation QA.
- RTL rows mirror layout for Urdu and Arabic.

### 5. Quality Gate

- Numbers first: first audio, barge-in, WER, pronunciation, MOS, task success.
- Claim status stays honest until benchmark proof exists.
- Failed gate shows fix path, not blame.

### 6. Approval Vault

- Exact draft, cost, publish targets, rights state, and risk are visible before approval.
- Primary action: Approve exact draft.
- Secondary action: Stop.
- Danger action: Veto.
- Nothing publishes from a vague yes.

### 7. Brain Lock

- Brand, flow, quality, language, and pronunciation locks are visible.
- Change requires explicit user instruction.
- Locked items show last changed by and reason.

### 8. Agency Board

- Jobs, clients, revenue, connectors, and publish queue stay as records.
- Money and queue state use mono numbers.
- No colorful dashboard noise.

## Accessibility

- Minimum touch target: 48 px.
- Focus ring: 2 px grey-white with offset.
- Muted text is for support only, never critical instruction.
- State is never color alone. Text label and dot position also change.
- Reduced motion stops dot travel and keeps state text.
- Hindi, Hinglish, Urdu, Arabic, and Spanish labels must not break layout.

## Microcopy rules

- Sentence case headlines.
- Mono uppercase labels only.
- Short verbs: Speak, Stop, Fix, Approve, Veto.
- Error copy pattern: stopped item, reason, voice fix.
- No hype words inside product UI.

## Success metrics

- First action understood within 3 seconds.
- Approval decision understood within 10 seconds.
- Barge-in stop visible within 150 ms.
- Task success rate target: 0.95.
- MOS target: 4.3.
