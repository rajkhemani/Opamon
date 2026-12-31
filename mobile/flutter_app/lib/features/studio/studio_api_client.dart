class VoiceSessionResponse {
  final String transport;
  final String url;
  final String room;
  final String identity;
  final String token;
  const VoiceSessionResponse({required this.transport, required this.url, required this.room, required this.identity, required this.token});
  factory VoiceSessionResponse.fromJson(Map<String, dynamic> json) => VoiceSessionResponse(
        transport: json['transport'] as String,
        url: json['url'] as String,
        room: json['room'] as String,
        identity: json['identity'] as String,
        token: json['token'] as String,
      );
}
