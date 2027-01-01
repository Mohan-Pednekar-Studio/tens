import SwiftUI
import Combine

@main
struct TensTVApp: App {
    var body: some Scene {
        WindowGroup {
            TVPracticeView()
#if os(visionOS)
                .frame(minWidth: 680, minHeight: 600)
#endif
        }
#if os(visionOS)
        .defaultSize(width: 960, height: 760)
        .windowResizability(.contentMinSize)
#endif
    }
}

@MainActor
private final class TVPracticeModel: ObservableObject {
    @Published private(set) var frame: MinuteFrame?
    @Published private(set) var problem: String?
    private var session: TVPracticeSession?

    private var uptimeMilliseconds: Double { ProcessInfo.processInfo.systemUptime * 1_000 }

    func start() {
        guard frame == nil else { return }
        problem = nil
        do {
            let candidate = TVPracticeSession(engine: try JSMinuteEngine())
            try candidate.start(wallMilliseconds: Date().timeIntervalSince1970 * 1_000,
                                uptimeMilliseconds: uptimeMilliseconds)
            session = candidate
            frame = candidate.frame
        } catch { fail() }
    }

    func tick() {
        guard let session else { return }
        do {
            try session.update(uptimeMilliseconds: uptimeMilliseconds)
            if frame != session.frame { frame = session.frame }
        } catch { fail() }
    }

    func choose(_ id: String) {
        guard let session else { return }
        do {
            try session.choose(id, uptimeMilliseconds: uptimeMilliseconds)
            frame = session.frame
        } catch { fail() }
    }

    func leave() { session?.leave(); session = nil; frame = nil; problem = nil }

    private func fail() {
        leave()
        problem = "Practice is unavailable. Please try again."
    }
}

/// All player actions are standard native focusable / gaze-selectable buttons; no web view, touch
/// emulation, account transfer, or invisible accessibility test affordances.
private struct TVPracticeView: View {
#if os(visionOS)
    private let outerPadding: CGFloat = 28
    private let headerSize: CGFloat = 42
    private let mainSpacing: CGFloat = 16
#else
    private let outerPadding: CGFloat = 64
    private let headerSize: CGFloat = 58
    private let mainSpacing: CGFloat = 32
#endif
    @StateObject private var model = TVPracticeModel()
    @Environment(\.scenePhase) private var scenePhase
    private let timer = Timer.publish(every: 0.125, on: .main, in: .common).autoconnect()

    var body: some View {
        ZStack {
            Color(red: 0.03, green: 0.06, blue: 0.09).ignoresSafeArea()
            VStack(alignment: .leading, spacing: mainSpacing) {
                HStack {
                    Text("TENS").font(.system(size: headerSize, weight: .black, design: .monospaced))
                    Spacer()
                    Text("MIN IT / PRACTICE").font(.headline).foregroundStyle(.secondary)
                }
                if let frame = model.frame {
                    TVRoundView(frame: frame, choose: model.choose, leave: model.leave)
                } else {
                    Spacer()
                    Text("Every tap counts.").font(.largeTitle.bold())
                    Text("60 seconds · 10 taps · Today's scenario").font(.title3)
                    Text("Offline practice only. Progress and scores do not transfer.").font(.body).foregroundStyle(.secondary)
                    if let problem = model.problem { Text(problem).foregroundStyle(.orange) }
                    Button("Play practice", action: model.start)
                        .buttonStyle(.borderedProminent)
                    Spacer()
                }
            }
            .padding(outerPadding)
        }
        .preferredColorScheme(.dark)
        .onReceive(timer) { _ in model.tick() }
        // Leave a local round when the scene is suspended. There is no credit
        // or recovery claim, so backgrounding cannot accidentally advance one.
        .onChange(of: scenePhase) { _, phase in
            if phase == .background { model.leave() }
        }
    }
}

private struct TVRoundView: View {
#if os(visionOS)
    private let timerSize: CGFloat = 48
    private let choiceWidth: CGFloat = 240
    private let roundSpacing: CGFloat = 12
#else
    private let timerSize: CGFloat = 72
    private let choiceWidth: CGFloat = 330
    private let roundSpacing: CGFloat = 24
#endif
    let frame: MinuteFrame
    let choose: (String) -> Void
    let leave: () -> Void

    private var tiers: some View {
        HStack(alignment: .top, spacing: 20) {
            ForEach(frame.tiers) { tier in
                VStack(alignment: .leading, spacing: 6) {
                    Text(tier.symbol).font(.caption).foregroundStyle(.secondary)
                    Text(tier.owned).font(.title3.monospacedDigit())
                    ProgressView(value: max(0, min(100, tier.progress)), total: 100)
                    Text("Level \(tier.levels)").font(.caption2)
                }
                .frame(maxWidth: .infinity, alignment: .leading)
                .accessibilityElement(children: .combine)
            }
            VStack(alignment: .leading, spacing: 6) {
                Text("Accelerate").font(.caption).foregroundStyle(.secondary)
                Text(frame.accelerateLevel, format: .number.precision(.fractionLength(0...2)))
                    .font(.title3.monospacedDigit())
            }
        }
    }

    var body: some View {
        VStack(alignment: .leading, spacing: roundSpacing) {
            HStack(alignment: .top) {
                VStack(alignment: .leading) {
                    Text(frame.seedName).font(.headline).foregroundStyle(.cyan)
                    Text(frame.goal).font(.title2.bold())
                }
                Spacer()
                VStack(alignment: .trailing) {
                    Text(frame.phase == .prep ? "\(frame.prepSeconds)" : frame.clock)
                        .font(.system(size: timerSize, weight: .heavy, design: .monospaced))
                        .monospacedDigit()
                    Text("\(frame.tapsLeft) / \(frame.taps) taps").font(.headline)
                }
            }
            HStack {
                Text(frame.scoreText).font(.title.bold())
                Spacer()
                Text(frame.balanceText).font(.title3.monospacedDigit())
            }
            if frame.phase != .done {
#if os(visionOS)
                ScrollView(.horizontal) { tiers.frame(minWidth: 580) }
                    .scrollIndicators(.visible)
#else
                tiers
#endif
            }
            switch frame.phase {
            case .prep:
                Text("Get ready").font(.largeTitle.bold())
                Text("Review your goal. The clock starts automatically.").foregroundStyle(.secondary)
                Spacer()
            case .play:
                ScrollView {
                    LazyVGrid(columns: [GridItem(.adaptive(minimum: choiceWidth), spacing: 24)], spacing: 24) {
                        ForEach(frame.choices) { choice in
                            Button {
                                choose(choice.id)
                            } label: {
                                VStack(alignment: .leading) {
                                    Text(choice.label).font(.headline)
                                    Text(choice.price).font(.caption).foregroundStyle(.secondary)
                                }
                                .frame(maxWidth: .infinity, alignment: .leading)
                                .padding(10)
                            }
                            .disabled(!choice.enabled)
                            .accessibilityLabel("\(choice.label), \(choice.price)")
                        }
                    }
                    .padding(24)
                }
            case .done:
                Text("Time’s up").font(.largeTitle.bold())
                Text("Practice score: \(frame.result?.scoreText ?? frame.scoreText)").font(.title)
                Text("No account or reward changes.").foregroundStyle(.secondary)
                Spacer()
            }
            Button(frame.phase == .done ? "Done" : "Leave practice", action: leave)
                .buttonStyle(.bordered)
        }
    }
}
