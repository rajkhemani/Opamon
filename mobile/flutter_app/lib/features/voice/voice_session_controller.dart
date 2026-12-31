enum VoiceSessionState { idle, connecting, listening, thinking, speaking, interrupted, toolRunning, approvalRequired, reconnecting, failed }

class VoiceSessionController {
  VoiceSessionState state = VoiceSessionState.idle;
  String transcript = '';
  String? activeTool;
  bool publishRequiresApproval = true;

  void onUserSpeechStart() {
    if (state == VoiceSessionState.speaking) {
      state = VoiceSessionState.interrupted;
    } else {
      state = VoiceSessionState.listening;
    }
  }

  void onAgentSpeechStart() => state = VoiceSessionState.speaking;
  void onToolStart(String tool) {
    activeTool = tool;
    state = VoiceSessionState.toolRunning;
  }
  void onApprovalRequired() => state = VoiceSessionState.approvalRequired;
  void onDisconnect() => state = VoiceSessionState.reconnecting;
}
