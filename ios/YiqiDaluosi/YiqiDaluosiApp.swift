import AVFoundation
import SwiftUI

@main
struct YiqiDaluosiApp: App {
    init() {
        GameAudioSession.activate()
    }

    var body: some Scene {
        WindowGroup {
            ContentView()
                .ignoresSafeArea()
                .statusBarHidden(true)
                .persistentSystemOverlays(.hidden)
        }
    }
}

enum GameAudioSession {
    static func activate() {
        let session = AVAudioSession.sharedInstance()
        do {
            try session.setCategory(.playback, mode: .default, options: [.mixWithOthers])
            try session.setActive(true)
        } catch {
            NSLog("Audio session setup failed: \(error.localizedDescription)")
        }
    }
}
