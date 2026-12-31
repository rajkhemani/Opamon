# Voice Quality Gates vs ElevenLabs

Claim rule: better than ElevenLabs only after same-device, same-network, same-script benchmark passes blind review.

## Benchmark set

- 30 tasks: create reel, change hook, change language, approve render, reject shot, ask cost, switch CTA, correct pronunciation.
- Languages: Hindi, Hinglish, English India, Urdu, Arabic UAE, Spanish Mexico.
- Environments: quiet room, fan noise, street noise, Bluetooth earbuds, speakerphone.
- Devices: mid Android, flagship Android, iPhone.
- Networks: Wi-Fi, 5G, weak 4G.

## Gates

| Metric | Gate | Direction |
| --- | ---: | --- |
| First audio p50 | <=450 ms | lower |
| First audio p95 | <=800 ms | lower |
| Barge-in stop | <=150 ms | lower |
| False interruption rate | <=2 percent | lower |
| Hinglish WER | <=8 percent | lower |
| Pronunciation accuracy LUXOR9/Takat/brand terms | >=99 percent | higher |
| Task success rate | >=95 percent | higher |
| MOS blind listening | >=4.3 / 5 | higher |
| Loudness error | <=1 LU | lower |

## Evidence required

- Raw audio for both systems where license permits.
- Transcript, timestamps, latency trace, tool calls, task outcome.
- Blind judge scorecard with judge identity hidden from builder.
- Cost per minute and cost per successful task.
- Failure table: interruptions, mishears, wrong tool, hallucinated success.

If any metric missing, winner is null. If LUXOR9 fails any gate, better-than-ElevenLabs claim remains NOT_APPROVED even if some metrics win.
