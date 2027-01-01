import Foundation

/// Local practice only. The television has no purchase, attempt-bank, reward,
/// account or canonical-online path. It can never contribute to a ranked score.
final class TVPracticeSession {
    private let engine: MinuteEngine
    private var startedAt: Double?
    private var lastTime: Double = 0
    private(set) var frame: MinuteFrame?

    init(engine: MinuteEngine) { self.engine = engine }

    func start(wallMilliseconds: Double, uptimeMilliseconds: Double) throws {
        guard frame == nil, wallMilliseconds.isFinite,
              uptimeMilliseconds.isFinite, uptimeMilliseconds >= 0 else { return }
        // Do not bypass a future canonical gate. The same bundled engine is
        // used on Watch; if local execution is disabled this pilot fails closed.
        guard engine.localProgressAllowed, !engine.canonicalProgressSupported else {
            throw MinuteEngineError.unavailable
        }
        try engine.start(.free(wallMs: wallMilliseconds))
        lastTime = 0
        frame = try engine.frame(at: 0)
        startedAt = uptimeMilliseconds
    }

    func update(uptimeMilliseconds: Double) throws {
        guard let startedAt, frame?.phase != .done, uptimeMilliseconds.isFinite else { return }
        lastTime = max(lastTime, uptimeMilliseconds - startedAt)
        frame = try engine.frame(at: lastTime)
    }

    func choose(_ id: String, uptimeMilliseconds: Double) throws {
        guard uptimeMilliseconds.isFinite, uptimeMilliseconds >= 0 else { return }
        try update(uptimeMilliseconds: uptimeMilliseconds)
        guard let frame, frame.phase == .play,
              frame.choices.contains(where: { $0.id == id && $0.enabled }) else { return }
        try engine.tap(id, at: lastTime)
        self.frame = try engine.frame(at: lastTime)
    }

    func leave() { startedAt = nil; frame = nil; lastTime = 0 }
}
