import 'package:flutter_test/flutter_test.dart';
import 'package:luxor9_studio/features/voice/voice_quality_gate.dart';

void main() {
  test('voice quality gate rejects slow barge-in', () {
    expect(VoiceQualityGate.passes({
      'firstAudioP50Ms': 400,
      'firstAudioP95Ms': 700,
      'bargeInStopMs': 300,
      'falseInterruptionRate': 0.01,
      'werHinglish': 0.05,
      'pronunciationAccuracy': 0.995,
      'taskSuccessRate': 0.97,
      'mos': 4.5,
    }), isFalse);
  });
}
