# Flutter + iOS + Android Architecture

## Decision

Flutter-first, native-where-needed.

- Flutter: 90 percent product surface, studio UI, voice session UI, approvals, jobs, billing, languages, connectors, settings.
- Swift iOS: AVAudioSession voiceChat, echo cancellation, route changes, interruptions, Live Activities, Dynamic Island, App Intents, Share Extension, CallKit only if a true call-like mode is approved.
- Kotlin Android: foreground service microphone type, AudioManager communication mode, WorkManager resumable uploads, notification actions, widgets.

## App modules

- Auth: secure storage, biometric unlock, tenant switcher.
- Voice Studio: duplex orb, transcript, tool cards, approval cards, render progress.
- Create: brief, template, language pack, face/brand lock, duration, platform targets.
- Jobs: queued, rendering, QA failed, approval required, published, retry.
- Brain: brand kit, flow, quality locks, language locks, explicit change only.
- Connectors: OAuth status, publish approval, no silent publish.
- Billing: plan, credits, cost ledger, invoices.
- Offline: drafts, queued voice notes, resumable media upload, conflict-safe sync.

## No-disturbance rules

- Cold start to voice ready target: under 2 seconds after login.
- One tap starts duplex session. Push-to-talk remains available for noisy places.
- Session survives screen lock only when user explicitly enables background voice; otherwise render continues server-side and app notifies.
- Network drop: auto-reconnect room, preserve transcript and tool state, never duplicate render job.
- Low-data mode: audio first, preview frames compressed, uploads resumable, render server-side.
- Approval is one card: Approve, Edit by voice, Reject. No hidden publish.
- Hindi, Hinglish, English, Urdu, Arabic voice commands from day one in benchmark set.

## Release gates

- Android internal track, iOS TestFlight, crash-free sessions above 99.5 percent in beta.
- App Store review risk controlled: microphone purpose string, background modes justified, no VoIP push unless real call behavior exists.
- Play review risk controlled: foreground service type declared, microphone permission rationale, data safety form matches telemetry.
