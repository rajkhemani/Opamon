# Mobile Voice Board

| Ticket | Status | Blocker | Evidence required | Gate |
| --- | --- | --- | --- | --- |
| M1 Flutter studio shell | SCAFFOLD_ADDED | Flutter SDK build, design system | Android APK/AAB, iOS TestFlight build, screenshots, crash log | Raj device test |
| M2 iOS native audio | SPEC_SCAFFOLD | Apple developer account, device matrix | AVAudioSession logs, echo test, route change test, interruption test | iOS verifier |
| M3 Android native audio | SPEC_SCAFFOLD | Device matrix, Play policy | Foreground service test, Bluetooth test, lock screen test | Android verifier |
| V1 Voice session token API | CONTRACT_IMPLEMENTED | LiveKit env | Authenticated token mint, room join log, expired token rejection | Security verifier |
| V2 Duplex agent worker | SCAFFOLD | LiveKit/Pipecat runtime, STT/TTS keys | Barge-in trace, transcript, tool call, render job created by voice | Voice verifier |
| V3 Voice-to-video flow | BLOCKED_T2_V2 | Worker MP4 | Voice command to MP4, approval card, SHA-256, ffprobe | Raj approval |
| V4 ElevenLabs benchmark | BLOCKED_V2 | ElevenLabs agent access, judges | Same-task benchmark, blind MOS, latency trace, cost ledger | Blind judge |
| M4 Store beta | BLOCKED_M1_V3 | Store accounts, privacy forms | TestFlight, Play internal, crash-free rate, retention | Raj release approval |

Rules:
- Scaffold is not shipped app.
- Voice demo is not duplex proof without barge-in trace.
- Better than ElevenLabs requires V4 evidence.
- No silent publish from voice.
