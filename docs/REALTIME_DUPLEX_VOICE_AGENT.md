# Real-Time Duplex Voice Agent

## Transport decision

WebRTC audio, data channel events. WebSocket-only audio is rejected for premium duplex because jitter, echo, and interruption handling become fragile on mobile networks.

Primary stack:
- Flutter client: livekit_client
- Room/signaling: LiveKit Cloud or self-hosted LiveKit
- Agent worker: Python voice agent using LiveKit Agents or Pipecat pipeline
- VAD/turn: Silero VAD plus semantic turn detector
- STT: streaming provider chain with Hindi/Hinglish benchmark
- LLM: Chief of Staff tool-calling brain, locked brand/flow/quality
- TTS: streaming provider chain, pronunciation lexicon, emotion controls
- Tools: create film job, change shot, language pack, QA score, approval request, publish plan

## Duplex behavior

- User can interrupt agent mid-sentence.
- Agent stops speaking fast, cancels TTS, cancels or truncates LLM generation, listens.
- Agent can ask clarification while render continues.
- Agent never publishes without explicit approval.
- Agent reads back only critical deltas: hook, language, duration, CTA, cost, approval.
- Tool events appear as cards while voice continues.

## Latency budget

| Stage | Target |
| --- | ---: |
| Mic capture + WebRTC uplink | 40-90 ms |
| VAD endpoint decision | 120-250 ms |
| Streaming STT final segment | 80-180 ms |
| LLM first token / tool decision | 120-300 ms |
| TTS first audio | 80-200 ms |
| Downlink + playback | 40-90 ms |
| First audio p50 gate | <=450 ms |
| First audio p95 gate | <=800 ms |
| Barge-in stop gate | <=150 ms |

## Session contract

Mobile calls POST /api/voice/session. Server authenticates user, checks tenant, mints short-lived LiveKit token, returns room, identity, agent dispatch metadata. Secrets never ship in app.

## Failure behavior

- Provider timeout: short spoken fallback, retry once, then text card.
- STT low confidence: ask one clarification, show transcript alternatives.
- Tool failure: no fake success. State blocked reason and next action.
- Render failure: voice summary plus retry card with cost impact.
