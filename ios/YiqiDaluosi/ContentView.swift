import SwiftUI

struct ContentView: View {
    var body: some View {
        GameWebView()
            .background(Color(red: 32 / 255, green: 38 / 255, blue: 58 / 255))
            .ignoresSafeArea()
    }
}

#Preview {
    ContentView()
}
