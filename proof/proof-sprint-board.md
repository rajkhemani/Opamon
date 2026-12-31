# Proof Sprint Board

| Ticket | Status | Blocker | Evidence required | Gate |
| --- | --- | --- | --- | --- |
| T1 Live deploy + database | READY_FOR_CREDENTIALS | Vercel, Neon/Postgres, production env | URL, SHA, migration log, ready health, auth smoke, redeploy persistence | Raj approves production lockdown |
| T2 Worker completes MP4 | CONTRACT_FIXED_RENDER_BLOCKED | Live worker host, render pipeline, storage | Job ID, MP4, SHA-256, ffprobe, callback persisted | Independent verifier |
| T3 Providers | BLOCKED_T2 | Provider keys and outputs | Request IDs, outputs, latency, cost, failures | Verifier confirms real provider output |
| T4 Competitor proof | BLOCKED_T2_T3_HF | Funded Higgsfield credentials | Both MP4s, 5 shots, retries, time, cost, blind scorecard | Blind judge plus Raj |
| T5 Cost retry audit | READY_TO_INSTRUMENT | Final data after T4 | Cost ledger, retry table, human time, shadow GPU price | Verifier recalculates |
| T6 Language proof | READY_PREP_BLOCKED_RENDER | T2 T3 reviewers | Hindi Arabic Urdu Spanish packs, ISL partial or reviewer signoff | Native reviewers, Deaf reviewer for ISL |
| T7 Test foundation | IMPLEMENTED_LOCAL | CI run on GitHub | node:test suite, syntax gate, package audit, proof gate | CI required check |
| M1 Flutter studio shell | SCAFFOLD_ADDED | Flutter SDK, signing | APK/AAB, TestFlight, device screenshots | Raj device test |
| V1 Voice session token | CONTRACT_IMPLEMENTED | LiveKit env | Authenticated room join, expired token rejection | Security verifier |
| V2 Duplex voice agent | SCAFFOLD | LiveKit/Pipecat, STT/TTS keys | Barge-in trace, tool call, render job by voice | Voice verifier |
| V4 ElevenLabs benchmark | BLOCKED_V2 | ElevenLabs access, judges | Blind MOS, latency, WER, task success, cost | Blind judge |
| T8 User proof | BLOCKED_T4_T5_T6_BILLING | Signed billing, real users | Payments, tenants, approved videos, repeat usage | Raj plus verifier |

Rules:
- Builder cannot approve own ticket.
- Screenshot alone is not evidence.
- Secrets never appear in evidence.
- Video evidence needs MP4, SHA-256, ffprobe JSON.
- queued_demo, awaiting_credentials, winner null, missing cost, or missing retries keeps claim blocked.
