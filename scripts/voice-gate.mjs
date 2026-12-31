import fs from "fs";
import { scoreVoiceBenchmark } from "../lib/voice-quality.js";
const gates=JSON.parse(fs.readFileSync("proof/approval-gates.json","utf8"));
const empty=scoreVoiceBenchmark({});
const checks={
  emptyWinnerNull:empty.winner===null,
  flutterScaffold:fs.existsSync("mobile/flutter_app/pubspec.yaml"),
  iosNativeAudio:fs.existsSync("mobile/ios_native/LuxorAudioSession.swift"),
  androidNativeService:fs.existsSync("mobile/android_native/LuxorVoiceForegroundService.kt"),
  voiceSessionRoute:fs.existsSync("app/api/voice/session/route.js"),
  voiceClaim:gates?.approvals?.voiceQualityVsElevenLabs || null
};
checks.ok=checks.emptyWinnerNull&&checks.flutterScaffold&&checks.iosNativeAudio&&checks.androidNativeService&&checks.voiceSessionRoute&&checks.voiceClaim!=="APPROVED";
console.log(JSON.stringify(checks,null,2));
process.exit(checks.ok?0:1);
