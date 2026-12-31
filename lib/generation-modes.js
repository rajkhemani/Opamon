import { detectLanguagesFromBrief, languageSupportProfile, normalizeLanguageTag, planLanguagePack } from "./world-languages.js";
export const RESEARCH_FINDINGS = [
  { id: "hyperframes", name: "HyperFrames by HeyGen", date: "2026", finding: "HTML CSS JavaScript composition with data-start and data-duration, seekable GSAP timeline, headless Chrome frame capture, FFmpeg MP4", status: "stable_open_source", use: "HTML video generation, website to video, product demo, logo reveal, ad templates" },
  { id: "blood", name: "Blood language by Anomaly", date: "2026-12-22", finding: "New systems programming language public release. Not a video model by itself.", status: "pre_alpha_language", use: "Experimental code film route, watchlist, template adapter" },
  { id: "bloodshot", name: "Bloodshot", date: "2026-12-25", finding: "Code-first film studio written in Blood. 3D modelling, path tracing, simulation, 2D motion, compositing, editing, sound in one codebase. Early 0.1.0, no backward compatibility before 1.0.", status: "experimental", use: "Premium code film template, deterministic frame check, binary film experiment" },
  { id: "bloodmotion", name: "bloodmotion", date: "2026-12-26", finding: "Apache-2.0 HTML to video renderer written in Blood. Renders HTML CSS SVG canvas WebGL GSAP to MP4 WebM MOV GIF without Chrome or Puppeteer.", status: "experimental_fast", use: "Browserless HTML video worker, fallback to HyperFrames" },
  { id: "nvidia_nano_code2video", name: "NVIDIA nano-code2video", date: "2026-12-24", finding: "NVlabs nanolize harness. Coding agents build editable 3D Blender scenes from written brief, camera, lighting, sound, Slurm render. Research preview, heavy cluster and GPU cost.", status: "research_preview_premium", use: "Premium editable 3D film route, not daily low price default" },
  { id: "code_video_languages", name: "Code video languages", date: "2026-12", finding: "HyperFrames HTML, Remotion React, Motion Canvas TypeScript, Revideo TypeScript, Manim Python, MoviePy Python, Blender Python.", status: "stable_mixed_license", use: "Template engine by language and use case" },
  { id: "multilingual", name: "Multilingual video", date: "2026", finding: "All world languages route: ISO 639 and BCP 47 registry, Tier A native production, Tier B assisted, Tier C long-tail, Tier S sign and accessibility. Script, voice, captions and metadata native first.", status: "global_route", use: "Every template, website, dubbing, subtitles, RTL, sign language and long-tail language queue" }
];

export const GENERATION_MODES = [
  { id: "text_to_image", name: "Text to Image", category: "image", input: "prompt, brand kit, reference", output: "keyframe, cover, product shot", language: "prompt", engine: "Flux, Imagen, Midjourney route, SDXL worker", status: "stable", bestFor: "Keyframe, thumbnail, ad plate, website hero", worker: "image_worker", command: "image.generate --prompt brief --brand-kit locked", qualityGate: "identity and brand lock" },
  { id: "image_to_video", name: "Image to Video", category: "video_model", input: "image, motion prompt, camera preset", output: "video shot", language: "prompt", engine: "Kling, Wan, Seedance, Veo, Runway route", status: "stable", bestFor: "Creator face, product shot, real estate room, ad hero", worker: "video_model_worker", command: "video.image_to_video --image keyframe.png --motion camera_orbit", qualityGate: "identity, motion, camera" },
  { id: "text_to_video", name: "Text to Video", category: "video_model", input: "scene brief", output: "video shot", language: "prompt", engine: "Wan, Kling, Seedance, Veo, Runway route", status: "stable", bestFor: "B-roll, concept scene, product world", worker: "video_model_worker", command: "video.text_to_video --brief scene", qualityGate: "hook, visual, compliance" },
  { id: "html_to_video_hyperframes", name: "HTML to Video HyperFrames", category: "code_video", input: "HTML CSS JS GSAP composition", output: "deterministic MP4", language: "HTML/CSS/JS", engine: "HyperFrames", status: "stable_open_source", bestFor: "Website video, SaaS demo, logo reveal, pricing, UI animation, ad template", worker: "hyperframes_worker", command: "npx hyperframes render composition.html --output final.mp4", qualityGate: "frame accuracy, typography, brand" },
  { id: "html_to_video_bloodmotion", name: "HTML to Video bloodmotion", category: "code_video", input: "HTML CSS SVG canvas WebGL GSAP", output: "MP4 WebM MOV GIF", language: "HTML/CSS/JS via Blood renderer", engine: "bloodmotion", status: "experimental_fast", bestFor: "Browserless fast HTML render, fallback route", worker: "bloodmotion_worker", command: "bloodmotion render composition.html --out final.mp4", qualityGate: "compare against HyperFrames frame check" },
  { id: "bloodshot_code_film", name: "Bloodshot Code Film", category: "code_film", input: "Blood code film program", output: "film binary, H264, HEVC, ProRes, EXR", language: "Blood", engine: "Bloodshot", status: "experimental", bestFor: "3D, simulation, type, edit, sound as one program", worker: "bloodshot_worker", command: "bloodshot build film.blood --export final.mp4", qualityGate: "deterministic per frame check" },
  { id: "nvidia_nano_code2video", name: "NVIDIA nano-code2video", category: "code_3d_film", input: "written scene brief", output: "editable Blender 3D film", language: "Python Blender code by agents", engine: "NVlabs nanolize nano-code2video", status: "research_preview_premium", bestFor: "Premium editable 3D scene, camera, lighting, sound", worker: "nano_code2video_worker", command: "nano-code2video run --brief scene.md --renderer blender", qualityGate: "cost ledger, manual correction, QA 97" },
  { id: "remotion_react", name: "Remotion React Video", category: "code_video", input: "React components and data", output: "MP4 batch templates", language: "React TypeScript", engine: "Remotion", status: "stable_license_check", bestFor: "Data driven batch video, SaaS template, charts", worker: "remotion_worker", command: "npx remotion render src/index.ts Template final.mp4", qualityGate: "license check for company size" },
  { id: "motion_canvas_ts", name: "Motion Canvas", category: "code_video", input: "TypeScript generator scenes", output: "explainer animation", language: "TypeScript", engine: "Motion Canvas", status: "stable_mit", bestFor: "Vector explainer synced to voice", worker: "motion_canvas_worker", command: "npm run render -- --scene explainer", qualityGate: "voice sync" },
  { id: "revideo_ts", name: "Revideo", category: "code_video", input: "TypeScript scenes", output: "headless MP4", language: "TypeScript", engine: "Revideo", status: "stable_mit", bestFor: "Headless 2D motion graphics API", worker: "revideo_worker", command: "revideo render scene.ts final.mp4", qualityGate: "frame check" },
  { id: "manim_python", name: "Manim Python", category: "code_video", input: "Python scene", output: "math diagram explainer", language: "Python", engine: "Manim Community", status: "stable_mit", bestFor: "Math, algorithm, finance chart, doctor diagram", worker: "manim_worker", command: "manim render -qm explainer.py Explainer", qualityGate: "accuracy of diagram" },
  { id: "blender_python", name: "Blender Python Camera", category: "code_3d", input: "Blender scene and camera preset", output: "3D camera control pass", language: "Python", engine: "Blender", status: "stable", bestFor: "Orbit, dolly, product 3D, real estate walkthrough", worker: "blender_worker", command: "blender -b --python workers/blender/camera_rig.py", qualityGate: "camera path approved" },
  { id: "website_to_video", name: "Website to Video", category: "template", input: "website URL or HTML template", output: "landing page video, product demo", language: "HTML/CSS/JS", engine: "HyperFrames or bloodmotion", status: "stable", bestFor: "SaaS launch, website hero, pricing, feature tour", worker: "hyperframes_worker", command: "luxor website-to-video --url site --template saas_launch", qualityGate: "UI readability" },
  { id: "template_to_website", name: "Template to Website", category: "website", input: "template, brand kit, offer", output: "landing page, creator page, clinic page, real estate page", language: "HTML React Next.js", engine: "LUXOR9 template factory", status: "stable", bestFor: "Website creation with video hero", worker: "website_worker", command: "luxor template website --template ai_saas_landing", qualityGate: "conversion, mobile, speed" },
  { id: "multilingual_video", name: "Multilingual Video", category: "language", input: "brief and target language", output: "native script voice captions video", language: "Hindi Hinglish Marathi Tamil Telugu Bengali Urdu English", engine: "Brain language lock plus voice and caption route", status: "growth_route", bestFor: "Indian creator, local business, doctor, real estate", worker: "language_worker", command: "luxor language-video --lang hi --captions native", qualityGate: "pronunciation and script accuracy" },
  { id: "world_language_dubbing", name: "World Language Dubbing", category: "language", input: "source video, transcript, target languages", output: "dubbed variants, voice tracks, captions, metadata", language: "all registered BCP 47 languages", engine: "Whisper STT, native rewrite, ElevenLabs Azure Google TTS chain, lip sync route", status: "tiered_global", bestFor: "One video to many markets, Arabic Urdu RTL, Spanish Portuguese, Indian languages", worker: "language_worker", command: "luxor language dub --source hi-IN --targets ar-AE,es-MX,pt-BR", qualityGate: "native meaning, pronunciation, caption timing, RTL" },
  { id: "website_i18n", name: "Website i18n All Languages", category: "website", input: "website template, brand kit, target locales", output: "localized routes, hero video captions, hreflang, metadata", language: "all registered BCP 47 locales", engine: "LUXOR9 template factory plus language pack", status: "tiered_global", bestFor: "Global SaaS, clinic, real estate, creator website in every market", worker: "website_worker", command: "luxor website i18n --template ai_saas_landing --locales all", qualityGate: "script, RTL flip, SEO metadata, CTA" },
  { id: "sign_language_accessibility", name: "Sign Language and Accessibility", category: "accessibility", input: "script, captions, signer or avatar approval", output: "sign language track, captions, transcript, audio description plan", language: "ASL BSL ISL and registered sign languages", engine: "Signer video or approved avatar plus caption factory", status: "review_required", bestFor: "Accessible creator, doctor, education and public service video", worker: "accessibility_worker", command: "luxor language sign --target ins-IN --captions vtt", qualityGate: "Deaf reviewer, caption accuracy, consent" }
];

export const TEMPLATE_CATALOG = [
  { id: "creator_daily_reel", name: "Creator Daily Reel", category: "creator", mode: "image_to_video", language: "Hindi Hinglish", format: "9:16", durationSec: 30, outputs: ["video", "cover", "caption"], plan: "creator_lite", quality: 90 },
  { id: "commercial_ad_hero", name: "Commercial Ad Hero", category: "ad", mode: "text_to_video", language: "Hindi English", format: "9:16", durationSec: 60, outputs: ["video", "cover", "ad variants"], plan: "creator_pro", quality: 95 },
  { id: "html_logo_reveal", name: "HTML Logo Reveal", category: "brand", mode: "html_to_video_hyperframes", language: "HTML CSS GSAP", format: "16:9", durationSec: 6, outputs: ["video", "website hero"], plan: "creator_lite", quality: 95 },
  { id: "saas_product_demo", name: "SaaS Product Demo", category: "website", mode: "website_to_video", language: "HTML React", format: "16:9", durationSec: 60, outputs: ["video", "landing page"], plan: "brand_studio", quality: 95 },
  { id: "ai_saas_landing", name: "AI SaaS Landing Website", category: "website", mode: "template_to_website", language: "Next.js HTML", format: "web", durationSec: 0, outputs: ["website", "hero video", "pricing section"], plan: "brand_studio", quality: 95 },
  { id: "real_estate_tour", name: "Real Estate Tour", category: "real_estate", mode: "image_to_video", language: "Hindi English", format: "9:16", durationSec: 60, outputs: ["video", "website", "WhatsApp CTA"], plan: "brand_studio", quality: 95 },
  { id: "doctor_clinic_trust", name: "Doctor Clinic Trust", category: "doctor", mode: "multilingual_video", language: "Hindi Marathi English", format: "9:16", durationSec: 45, outputs: ["video", "clinic page", "appointment CTA"], plan: "creator_pro", quality: 95 },
  { id: "restaurant_offer", name: "Restaurant Offer Reel", category: "local_business", mode: "text_to_image", language: "Hindi Hinglish", format: "9:16", durationSec: 30, outputs: ["video", "menu cover", "offer post"], plan: "creator_lite", quality: 90 },
  { id: "podcast_clip", name: "Podcast Clip Factory", category: "creator", mode: "html_to_video_hyperframes", language: "HTML captions", format: "9:16", durationSec: 45, outputs: ["video", "captions", "cover"], plan: "creator_pro", quality: 90 },
  { id: "manim_explainer", name: "Manim Explainer", category: "education", mode: "manim_python", language: "Python", format: "16:9", durationSec: 90, outputs: ["video", "diagram"], plan: "brand_studio", quality: 95 },
  { id: "motion_canvas_explainer", name: "Motion Canvas Explainer", category: "education", mode: "motion_canvas_ts", language: "TypeScript", format: "16:9", durationSec: 90, outputs: ["video", "voice sync"], plan: "brand_studio", quality: 95 },
  { id: "remotion_data_batch", name: "Remotion Data Batch", category: "batch", mode: "remotion_react", language: "React TypeScript", format: "9:16", durationSec: 30, outputs: ["100 videos", "data variants"], plan: "brand_studio", quality: 90 },
  { id: "bloodshot_code_film", name: "Bloodshot Code Film", category: "premium", mode: "bloodshot_code_film", language: "Blood", format: "16:9", durationSec: 120, outputs: ["film", "binary", "frame check"], plan: "premium_film", quality: 97 },
  { id: "nvidia_3d_scene", name: "NVIDIA Editable 3D Scene", category: "premium", mode: "nvidia_nano_code2video", language: "Python Blender", format: "16:9", durationSec: 120, outputs: ["editable 3D film", "Blender scene", "cost ledger"], plan: "premium_film", quality: 97 },
  { id: "website_pricing_video", name: "Website Pricing Video", category: "website", mode: "html_to_video_bloodmotion", language: "HTML CSS", format: "16:9", durationSec: 30, outputs: ["video", "pricing page"], plan: "creator_pro", quality: 95 }
];

TEMPLATE_CATALOG.push(
  { id: "world_language_dubbing", name: "World Language Dubbing Pack", category: "language", mode: "world_language_dubbing", language: "all world languages", format: "9:16", durationSec: 60, outputs: ["dubbed variants", "captions", "metadata"], plan: "brand_studio", quality: 95 },
  { id: "global_website_i18n", name: "Global Website i18n", category: "website", mode: "website_i18n", language: "all world languages", format: "web", durationSec: 0, outputs: ["localized website", "hero video", "hreflang"], plan: "brand_studio", quality: 95 },
  { id: "rtl_market_ad", name: "RTL Market Ad", category: "language", mode: "multilingual_video", language: "Arabic Urdu Persian Hebrew Pashto Sorani", format: "9:16", durationSec: 45, outputs: ["RTL video", "captions", "cover"], plan: "creator_pro", quality: 95 },
  { id: "indian_language_factory", name: "Indian Language Factory", category: "language", mode: "multilingual_video", language: "Hindi Hinglish Marathi Bengali Tamil Telugu Kannada Malayalam Gujarati Punjabi Odia Assamese Urdu", format: "9:16", durationSec: 60, outputs: ["regional variants", "captions", "metadata"], plan: "creator_pro", quality: 95 },
  { id: "sign_language_caption", name: "Sign Language Caption Pack", category: "accessibility", mode: "sign_language_accessibility", language: "ISL ASL BSL registered sign languages", format: "9:16", durationSec: 60, outputs: ["sign track", "captions", "transcript"], plan: "brand_studio", quality: 95 }
);
TEMPLATE_CATALOG.forEach((template) => { template.supportedLanguages = "all_registered_bcp47_plus_custom_iso6393"; template.languageTiers = ["A native", "B assisted", "C long-tail", "S sign"]; });

export function getMode(modeId) { return GENERATION_MODES.find((m) => m.id === modeId) || GENERATION_MODES[2]; }
export function getTemplate(templateId) { return TEMPLATE_CATALOG.find((t) => t.id === templateId) || TEMPLATE_CATALOG[0]; }

export function routeGeneration(input) {
  const brief = String(input.brief || "").toLowerCase();
  const detectedLanguages = detectLanguagesFromBrief(input.brief || "");
  let modeId = input.modeId || null;
  if (!modeId) {
    if ((brief.includes("dub") || brief.includes("dubbing") || brief.includes("localize") || brief.includes("all world language") || brief.includes("all languages")) && !brief.includes("website")) modeId = "world_language_dubbing";
    else if ((brief.includes("website") || brief.includes("landing") || brief.includes("saas")) && (detectedLanguages.all || input.targetLanguages)) modeId = "website_i18n";
    else if (brief.includes("website") || brief.includes("landing") || brief.includes("saas")) modeId = brief.includes("create website") || brief.includes("website banao") ? "template_to_website" : "website_to_video";
    else if (brief.includes("html") || brief.includes("logo reveal") || brief.includes("ui animation")) modeId = "html_to_video_hyperframes";
    else if (brief.includes("bloodshot") || brief.includes("blood film")) modeId = "bloodshot_code_film";
    else if (brief.includes("bloodmotion")) modeId = "html_to_video_bloodmotion";
    else if (brief.includes("nvidia") || brief.includes("nano") || brief.includes("editable 3d")) modeId = "nvidia_nano_code2video";
    else if (brief.includes("manim") || brief.includes("math") || brief.includes("diagram")) modeId = "manim_python";
    else if (brief.includes("react") || brief.includes("remotion") || brief.includes("batch")) modeId = "remotion_react";
    else if (input.imageUrl || input.hasImage) modeId = "image_to_video";
    else if (input.output === "image" || brief.includes("image") || brief.includes("thumbnail")) modeId = "text_to_image";
    else modeId = "text_to_video";
  }
  const mode = getMode(modeId);
  const template = input.templateId ? getTemplate(input.templateId) : TEMPLATE_CATALOG.find((t) => t.mode === mode.id) || TEMPLATE_CATALOG[0];
  const languagePack = planLanguagePack({ ...input, brief: input.brief, language: input.language, targetLanguages: input.targetLanguages || input.languages || (detectedLanguages.targets.length ? detectedLanguages.targets : null) });
  const fallback = mode.id === "html_to_video_bloodmotion" ? ["html_to_video_hyperframes", "remotion_react"] : mode.id === "bloodshot_code_film" ? ["blender_python", "html_to_video_hyperframes"] : mode.id === "nvidia_nano_code2video" ? ["blender_python", "image_to_video"] : ["text_to_video", "html_to_video_hyperframes"];
  return {
    brief: input.brief || "Daily creator video",
    mode,
    template,
    language: input.language || template.language,
    languagePack,
    brainRule: "Use locked brain brand kit, flow and quality gates. Template fills variables only, does not restart brand.",
    workerPlan: [
      { step: "load_brain", detail: "Brand kit, style, flow, quality, language locks" },
      { step: "language_pack", detail: languagePack.totalRequested + " target languages, first batch " + languagePack.firstBatch + ", mode " + languagePack.mode },
      { step: "fill_template", detail: template.name },
      { step: "generate", detail: mode.command },
      { step: "quality_gate", detail: mode.qualityGate + ", threshold " + template.quality },
      { step: "version", detail: "Save source code, composition, assets, render hash" },
      { step: "approval", detail: "Human approval before publish or website deploy" }
    ],
    fallbackModes: fallback.map(getMode),
    experimentalWarning: mode.status.includes("experimental") || mode.status.includes("research") ? "Experimental route. Keep fallback ready and do not promise daily low price output from this engine alone." : null
  };
}

function esc(s) { return String(s || "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;"); }

export function htmlComposition(input) {
  const title = esc(input.title || "LUXOR9");
  const subtitle = esc(input.subtitle || "Wi-Fi off. Mind on.");
  const cta = esc(input.cta || "DM LUXOR9");
  const duration = Number(input.durationSec || 6);
  const langProfile = languageSupportProfile(input.languageTag || input.language || "hi-IN");
  return "<!doctype html><html lang=\"" + esc(langProfile.bcp47) + "\" dir=\"" + esc(langProfile.direction) + "\"><head><meta charset=\"utf-8\"><style>body{margin:0;background:#050505;color:white;font-family:" + langProfile.fontStack + "}.stage{width:1080px;height:1920px;display:grid;place-items:center}.card{text-align:center}h1{font-size:120px;letter-spacing:-4px}p{font-size:44px;opacity:.8}.cta{font-size:36px;border:1px solid white;padding:18px 34px;border-radius:999px}</style></head><body><main class=\"stage\"><section class=\"card\" data-start=\"0\" data-duration=\"" + duration + "\" data-track-index=\"1\"><h1>" + title + "</h1><p>" + subtitle + "</p><div class=\"cta\" data-start=\"2\" data-duration=\"" + Math.max(duration - 2, 1) + "\">" + cta + "</div></section></main><script>window.__luxorTimeline={paused:true,seekable:true,engine:\"hyperframes_or_bloodmotion\"}</script></body></html>";
}

export function createTemplateJob(input) {
  const route = routeGeneration(input);
  const variables = {
    title: input.title || "LUXOR9",
    subtitle: input.subtitle || input.brief || "Daily creator factory",
    cta: input.cta || "DM LUXOR9",
    offer: input.offer || "AI creator and commercial ad factory",
    language: input.language || route.language,
    languagePack: route.languagePack
  };
  return {
    route,
    variables,
    outputs: route.template.outputs,
    websiteSections: route.template.outputs.includes("website") || route.template.outputs.includes("landing page") ? ["hero with video", "problem", "solution", "features", "proof", "pricing", "FAQ", "CTA"] : [],
    videoScenes: [
      { id: "hook", start: 0, duration: 2, text: variables.subtitle },
      { id: "proof", start: 2, duration: 4, text: variables.offer },
      { id: "cta", start: 6, duration: 3, text: variables.cta }
    ],
    htmlComposition: htmlComposition({ ...variables, languageTag: route.languagePack.packs[0] ? route.languagePack.packs[0].tag : "hi-IN", durationSec: route.template.durationSec || 6 }),
    sourceFiles: ["composition.html", "variables.json", "brain-context.json", "language-pack.json", "captions.vtt", "captions.srt", "metadata.json", "qa-report.json", "version.json"],
    approvalRequired: true
  };
}
