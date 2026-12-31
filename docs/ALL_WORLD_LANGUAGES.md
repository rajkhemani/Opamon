
# All World Languages v11

## Promise
All world languages enter one registry and one factory workflow.
User selects template and target languages. Brain keeps brand kit, flow, quality gates, pronunciation and CTA meaning locked.

## Honest tier model
Tier A native production: native script, voice route, captions, dubbing route, metadata and QA.
Tier B assisted production: native script where available, provider voice or subtitle-first route, fluent reviewer for commercial release.
Tier C long-tail registry: any ISO 639-3 or BCP 47 tag can be added, subtitled, transliterated and queued. Native or community reviewer required before premium claim.
Tier S sign and accessibility: sign language track, captions, transcript and audio description plan. Deaf reviewer required.

This is the correct way to say all world languages. It does not fake instant native dubbing for every endangered or low-resource language.

## Registry
lib/world-languages.js contains registered languages, locale variants, aliases like Hinglish, Mandarin, Cantonese, Sorani, Gulf Arabic, Shahmukhi, ASL and ISL.
Unknown valid BCP 47 tags are accepted as Tier C custom registry entries.

## Per language outputs
Native script, voice track, WebVTT, SRT, ASS burn-in plan, cover text, caption post, metadata, publish variant.
Website mode outputs localized route, hero video captions, hreflang, metadata and CTA.

## RTL and script rules
Arabic, Urdu, Persian, Hebrew, Pashto and Sorani use RTL layout, joined characters, punctuation and numeral audit.
CJK uses shorter caption lines.
Thai, Lao and Khmer use dictionary line breaking.
Indic scripts use native font stack and conjunct check.

## Provider chain
STT: Whisper route where supported, provider or human transcript fallback.
TTS: ElevenLabs, Azure Speech, Google TTS chain by tier and locale.
Translation: native rewrite first, back translation, brand term lock, cultural check.
Dubbing: consent based voice clone, music stem preserved, lip sync optional after QA.

## APIs
GET /api/languages
POST /api/languages/plan
POST /api/languages/run

## MCP tools
language.list, language.profile, language.plan, language.run, language.qa
Resource: luxor://tenant/{tenantSlug}/languages
Prompt: world_language_video
