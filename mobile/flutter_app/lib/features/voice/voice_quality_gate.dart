class VoiceQualityGate {
  static const firstAudioP50Ms = 450;
  static const firstAudioP95Ms = 800;
  static const bargeInStopMs = 150;
  static const falseInterruptionRate = 0.02;
  static const werHinglish = 0.08;
  static const pronunciationAccuracy = 0.99;
  static const taskSuccessRate = 0.95;
  static const mos = 4.3;

  static bool passes(Map<String, num> metrics) {
    return (metrics['firstAudioP50Ms'] ?? 9999) <= firstAudioP50Ms &&
        (metrics['firstAudioP95Ms'] ?? 9999) <= firstAudioP95Ms &&
        (metrics['bargeInStopMs'] ?? 9999) <= bargeInStopMs &&
        (metrics['falseInterruptionRate'] ?? 1) <= falseInterruptionRate &&
        (metrics['werHinglish'] ?? 1) <= werHinglish &&
        (metrics['pronunciationAccuracy'] ?? 0) >= pronunciationAccuracy &&
        (metrics['taskSuccessRate'] ?? 0) >= taskSuccessRate &&
        (metrics['mos'] ?? 0) >= mos;
  }
}
