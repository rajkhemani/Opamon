import AVFoundation

final class LuxorAudioSession {
    func configureForDuplexVoice() throws {
        let session = AVAudioSession.sharedInstance()
        try session.setCategory(.playAndRecord, mode: .voiceChat, options: [.defaultToSpeaker, .allowBluetoothHFP, .allowBluetoothA2DP])
        try session.setPreferredIOBufferDuration(0.01)
        try session.setActive(true, options: [.notifyOthersOnDeactivation])
    }

    func deactivate() throws {
        try AVAudioSession.sharedInstance().setActive(false, options: [.notifyOthersOnDeactivation])
    }
}
