
export const MEMORY_GRADES = [
  { grade: "G0", name: "Working memory", stores: "Today brief, active edit, current approval", writePolicy: "Auto write session only", changePolicy: "Expires after run", lock: "none" },
  { grade: "G1", name: "Episodic memory", stores: "Past videos, edits, approvals, rejections, post IDs", writePolicy: "Auto write after event", changePolicy: "Append only, never rewrite history", lock: "history" },
  { grade: "G2", name: "Semantic brand memory", stores: "Brand kit, logo, colors, fonts, voice, face, wardrobe, offer, CTA", writePolicy: "First setup or explicit user change only", changePolicy: "Locked. Inferred change becomes candidate, not applied", lock: "brand_lock" },
  { grade: "G3", name: "Procedural flow memory", stores: "Daily flow, schedule, platforms, edit style, caption style, approval mode", writePolicy: "Approved flow saved once", changePolicy: "Same flow daily. Change only when user says change", lock: "flow_lock" },
  { grade: "G4", name: "Strategic learning memory", stores: "Winning hooks, losing patterns, competitor gaps, growth evidence", writePolicy: "Auto learn with audited evidence", changePolicy: "Can update learning, cannot change brand kit or flow", lock: "evidence" },
  { grade: "G5", name: "Constitution memory", stores: "Quality gates, human approval, publish block, pricing, premium duration, tenant isolation", writePolicy: "Owner policy only", changePolicy: "Never auto change by agent or external MCP client", lock: "constitution" }
];

export const LOCKED_FIELDS = ["brandKit", "contentStyle", "flow", "quality", "approvalMode", "platforms", "durationSec", "planId", "language"];
const CHANGE_PATTERNS = [/\bchange\b/, /\bupdate\b/, /\breplace\b/, /new logo/, /new brand/, /\bbadal\b/, /\bbadlo\b/, /change karo/, /update karo/, /\bnaya\b/, /mat use/, /band karo/, /\bremove\b/, /\bswitch\b/, /from now/, /aaj se/, /ab se/];

export function detectChangeIntent(text) {
  const t = String(text || "").toLowerCase();
  const hits = CHANGE_PATTERNS.filter((rx) => rx.test(t)).map((rx) => rx.source);
  return { changeIntent: hits.length > 0, hits, rule: hits.length ? "User asked change. Create memory version and apply only requested delta." : "No change command. Preserve brand kit, flow and quality architecture exactly." };
}

export function createBrainProfile(input) {
  const tenantSlug = input.tenantSlug || "luxor9";
  return {
    tenantSlug,
    version: input.version || "brain_v1",
    status: "locked_after_first_setup",
    brandKit: {
      name: input.brandName || "LUXOR9",
      logo: input.logo || "logo_locked",
      colors: input.colors || ["black", "white", "violet"],
      fonts: input.fonts || ["premium sans"],
      voice: input.voice || "Hindi voiceover, English subtitles, confident founder tone",
      faceWardrobe: input.faceWardrobe || "same creator identity and wardrobe lock",
      offer: input.offer || "AI creator and commercial ad factory",
      cta: input.cta || "DM LUXOR9",
      doNot: input.doNot || ["no AI slop", "no random brand change", "no publish without approval"]
    },
    contentStyle: {
      hook: input.hook || "Pain point hook in first 2 seconds",
      script: input.script || "Hook, proof, value, CTA",
      edit: input.edit || "Premium minimalist, crystal clear, fast cuts, captions locked",
      caption: input.caption || "Short caption, 5 hashtags, CTA first comment",
      cover: input.cover || "Canva cover from locked brand template",
      music: input.music || "Ducked background music, voice first",
      pronunciation: input.pronunciation || "LUXOR9 full pronunciation, Takat not Taakat"
    },
    flow: {
      scheduleIST: input.scheduleIST || ["07:00 research", "09:00 production", "18:00 publish window", "22:00 growth audit"],
      platforms: input.platforms || ["instagram", "linkedin", "canva", "youtube"],
      approvalMode: input.approvalMode || "human_required",
      durationSec: Number(input.durationSec || 60),
      mode: input.mode || "commercial"
    },
    quality: {
      socialThreshold: 90,
      commercialThreshold: 95,
      premiumThreshold: 97,
      gates: ["hook", "retention", "identity_brand", "visual", "audio_caption", "platform_fit", "compliance", "cta"],
      architecture: "Same quality gate architecture every day. Agent cannot lower threshold."
    },
    language: {
      primary: input.primaryLanguage || "hi-IN",
      secondary: input.secondaryLanguages || ["en-IN", "hi-Latn-IN"],
      targetMarkets: input.targetMarkets || ["hi-IN", "en-IN", "ar-AE", "ur-PK"],
      allWorldLanguages: true,
      registry: "ISO 639 and BCP 47 registry with Tier A native, Tier B assisted, Tier C long-tail, Tier S sign and accessibility",
      nativeFirst: true,
      scriptPreference: input.scriptPreference || "Native script first, Roman transliteration only when market asks",
      captionLanguages: input.captionLanguages || ["hi-IN", "en-IN"],
      voiceLanguages: input.voiceLanguages || ["hi-IN", "en-IN"],
      doNotTranslate: input.doNotTranslate || ["LUXOR9", "Luxor9.ai", "Luxor9.com"],
      pronunciationLexicon: input.pronunciationLexicon || { LUXOR9: "Luxor Nine", Takat: "Takat" },
      rtlPolicy: "Arabic, Urdu, Persian, Hebrew, Pashto and Sorani use RTL layout, joined script, numeral and punctuation audit",
      longTailPolicy: "Tier C and sign languages require native, community or Deaf reviewer before premium publish",
      rule: "Language variant never restarts brand kit, flow or quality gates."
    },
    learning: {
      winningHooks: input.winningHooks || [],
      losingPatterns: input.losingPatterns || [],
      competitors: input.competitors || []
    },
    memoryPolicy: {
      restartRequired: false,
      preserveUntilUserChange: true,
      inferredBrandChange: "candidate_only",
      externalAgentChange: "explicit_user_change_required",
      publish: "human_approval_required"
    }
  };
}

export function gradeMemoryItem(item) {
  const field = String(item.field || "");
  const type = item.type || field || "note";
  const text = String(item.text || item.key || field || "").toLowerCase();
  let grade = "G1";
  if (["brand_kit", "brandKit", "contentStyle", "logo", "color", "font", "voice", "face", "wardrobe", "offer", "cta", "language", "pronunciation", "caption_language", "voice_language", "script"].includes(type) || text.includes("brand kit") || text.includes("logo")) grade = "G2";
  else if (["flow", "schedule", "edit_style", "caption_style", "platform", "platforms"].includes(type) || text.includes("daily flow")) grade = "G3";
  else if (["growth", "competitor", "winning_hook", "losing_pattern"].includes(type) || text.includes("growth")) grade = "G4";
  else if (["quality_gate", "quality", "approvalMode", "pricing", "planId", "publish_rule", "premium_duration", "durationSec"].includes(type) || text.includes("quality gate")) grade = "G5";
  else if (type === "session") grade = "G0";
  const meta = MEMORY_GRADES.find((g) => g.grade === grade);
  return { ...item, grade, gradeName: meta.name, lock: meta.lock, writePolicy: meta.writePolicy, changePolicy: meta.changePolicy };
}

export function applyMemoryChange(profile, change) {
  const graded = gradeMemoryItem(change);
  const explicit = change.source === "explicit_user_change" || change.explicitUserChange === true;
  const approved = change.source === "approved_feedback";
  const learning = graded.grade === "G4" && change.evidence;
  if (graded.grade === "G5" && !explicit) {
    return { applied: false, status: "blocked_constitution", graded, reason: "Quality, publish, pricing and premium rules cannot auto change." };
  }
  if ((graded.grade === "G2" || graded.grade === "G3") && !explicit && !approved) {
    return { applied: false, status: "candidate_needs_user_confirmation", graded, reason: "Brand kit and flow are locked. User must explicitly say change." };
  }
  if (!explicit && !approved && !learning && graded.grade !== "G0" && graded.grade !== "G1") {
    return { applied: false, status: "candidate_only", graded, reason: "Inferred memory is not applied to locked brain." };
  }
  const next = JSON.parse(JSON.stringify(profile));
  const field = change.field || "learning";
  if (change.value !== undefined) {
    const parts = String(field).split("."); if (parts.some((part) => ["__proto__", "prototype", "constructor"].includes(part))) return { applied: false, status: "blocked_unsafe_field", graded, reason: "Unsafe memory field path blocked." };
    let obj = next;
    for (let i = 0; i < parts.length - 1; i++) { if (!obj[parts[i]]) obj[parts[i]] = {}; obj = obj[parts[i]]; }
    obj[parts[parts.length - 1]] = change.value;
  }
  const oldVersion = next.version || "brain_v1";
  const num = Number(String(oldVersion).replace("brain_v", "")) || 1;
  next.version = "brain_v" + (num + 1);
  return { applied: true, status: "applied_new_brain_version", graded, previousVersion: oldVersion, profile: next, diff: field + " changed by " + (change.source || "system") };
}

export function resolveDailyBrainContext(profile, request) {
  const p = profile || createBrainProfile({ tenantSlug: request.tenantSlug || "luxor9" });
  const intent = detectChangeIntent(request.brief || request.text || "");
  return {
    tenantSlug: p.tenantSlug,
    brainVersion: p.version,
    restartRequired: false,
    changeIntent: intent,
    preserved: {
      brandKit: p.brandKit,
      contentStyle: p.contentStyle,
      flow: p.flow,
      quality: p.quality,
      language: p.language || null
    },
    deltaOnly: {
      brief: request.brief || "Daily factory video",
      niche: request.niche || null,
      goal: request.goal || null,
      requestedDurationSec: request.durationSec || p.flow.durationSec,
      platforms: request.platforms || p.flow.platforms,
      targetLanguages: request.targetLanguages || request.languages || null,
      sourceLanguage: request.sourceLanguage || (p.language ? p.language.primary : "hi-IN"),
      languageMode: request.languageMode || null
    },
    agentInstruction: intent.changeIntent
      ? "User asked change. Apply only requested delta, create brain version, keep rest locked."
      : "Do not restart brand kit. Do not change flow. Do not lower quality gates. Use locked brain and create today's delta only.",
    qualityArchitecture: p.quality,
    learning: p.learning
  };
}

export function brainScore(profile) {
  const p = profile || createBrainProfile({});
  const checks = {
    brandKit: Boolean(p.brandKit && p.brandKit.name && p.brandKit.logo && p.brandKit.voice),
    contentStyle: Boolean(p.contentStyle && p.contentStyle.hook && p.contentStyle.edit),
    flow: Boolean(p.flow && p.flow.scheduleIST && p.flow.platforms),
    quality: Boolean(p.quality && p.quality.commercialThreshold === 95),
    approval: Boolean(p.flow && p.flow.approvalMode),
    language: Boolean(p.language && p.language.allWorldLanguages && p.language.pronunciationLexicon),
    learning: Boolean(p.learning)
  };
  const done = Object.values(checks).filter(Boolean).length;
  return { score: Math.round((done / Object.keys(checks).length) * 100), checks, restartRequired: false };
}
