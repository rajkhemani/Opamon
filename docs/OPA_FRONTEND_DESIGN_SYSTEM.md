# OPA by Luxor9 OS Frontend Design System

Brand kit applied: Luxor9 black greyish kit.

## Kit lock

- Background: black `#0B0B0C`
- Surface: grey-black `#121214`
- Panel: grey `#17181A`
- Raised panel: grey `#1D1E21`
- Text: grey-white `#ECEDEF`
- Muted text: `rgba(236,237,239,0.64)`
- Line: `rgba(236,237,239,0.16)`
- Accent: no color. White dot, grey line, empty space.
- Wordmark: `Luxor9`, sentence case, top left
- Label: mono, letter-spaced, top right
- Headline: sentence case, large, left aligned
- Motif: concentric oval tunnel, dashed axis, one white dot
- Footer: mono label, number, progress dashes
- Divider: one hairline under header
- Red: VETO or danger signal only, never decoration
- Retired: gold, violet, blue glow, warm ivory, smoked glass, gradient orb, serif display, O monogram

## Product idea

Voice is the interface. Screen is the proof.

The tunnel dot becomes the voice state: idle at left, listening moves, thinking pauses, speaking advances, interrupted stops, approval waits at the gate.

## Screens

1. Voice Home: Luxor9 wordmark, OPA / VOICE STUDIO label, tunnel, one sentence, one action, progress dashes.
2. Duplex Studio: transcript as field notes, tool result as record, barge-in stops dot.
3. Shot Board: S01 to S05 as numbered records, not colorful cards.
4. Language Wall: language rows with QA state and mono codes.
5. Quality Gate: numbers first, claim status honest.
6. Approval Vault: exact draft, cost, targets, approve or stop.
7. Brain Lock: brand, flow, quality, language locks.
8. Agency Board: jobs, clients, revenue, connectors, publish queue.

## Premium rule

Premium is restraint. Black. Grey. Silence. Exact numbers. No decoration without proof.


## UI/UX improvement layer

Version 17 adds a stricter interaction model: voice first, screen proof, approval always human.

- One primary action per screen.
- Primary voice and approval actions sit in the mobile thumb zone.
- State chips show idle, listening, speaking, interrupted, and approval required.
- Transcript and tool results are records, not chat bubbles.
- Approval shows exact draft, cost, targets, rights, and risk before action.
- Errors say what stopped, why, and the voice fix.
- Minimum touch target is 48 px.
- Reduced motion stops dot travel and keeps state text.


## Removal layer v18

Removed from main flow: duplicate navigation, flow chips, brand kit section, connector chip wall on home, placeholder shot icons, soft generic cards, tiny explanatory labels, waiting cards with no decision, claims without proof state.

Replacement: one navigation system, frame records, 2 px record radius, minimum 12 px labels, decision cards, proof state labels.

Final A+ test: stranger speaks one line, sees shots, fixes one shot by voice, understands cost and risk, approves exact draft, receives publish receipt without asking what to tap next.


## Chat interface layer v19

Chat is the operating surface. Desktop uses File Vault rail, chat and voice center, reasoning and tool proof rail. Mobile uses Chat, Files, Tools, Approval bottom nav.

Composer grammar: @ file or folder, # shot or record, / skill, + tool plugin connector.
Reasoning appears as records: Intent, Plan, Evidence, Tool call, Cost, Risk, Approval need, Next action.
Tools, skills, plugins, and connectors live in Tools drawer. Files live in File Vault. Brand Kit stays locked.
