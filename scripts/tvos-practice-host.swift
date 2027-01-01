import Foundation

@main
struct TVPracticeHostProof {
    static func main() throws {
        // Real engine from the same compiled JS resource as the TV and Watch.
        let engine = try JSMinuteEngine()
        precondition(engine.localProgressAllowed)
        let game = TVPracticeSession(engine: engine)
        let epoch = 1_800_000_000_000.0
        let origin = 100_000.0
        try game.start(wallMilliseconds: epoch, uptimeMilliseconds: origin)
        precondition(game.frame?.phase == .prep)
        let initialTaps = game.frame?.tapsLeft
        try game.choose("invalid", uptimeMilliseconds: origin + 5_000)
        precondition(game.frame?.tapsLeft == initialTaps)
        try game.update(uptimeMilliseconds: origin + 10_000)
        guard let frame = game.frame, frame.phase == .play else { fatalError("Missing live round") }
        let visibleActions = frame.choices.filter(\.enabled)
        precondition(!visibleActions.isEmpty)
        try game.choose(visibleActions[0].id, uptimeMilliseconds: .nan)
        precondition(game.frame?.tapsLeft == frame.tapsLeft)
        try game.start(wallMilliseconds: epoch, uptimeMilliseconds: origin + 10_100)
        precondition(game.frame == frame)
        try game.choose(visibleActions[0].id, uptimeMilliseconds: origin + 10_500)
        precondition(game.frame?.tapsLeft == frame.tapsLeft - 1)
        let remaining = game.frame?.timeLeftMs
        try game.update(uptimeMilliseconds: origin + 10_400)
        precondition(game.frame?.timeLeftMs == remaining)
        try game.choose("invalid", uptimeMilliseconds: origin + 11_000)
        precondition(game.frame?.tapsLeft == frame.tapsLeft - 1)
        try game.update(uptimeMilliseconds: origin + 70_000)
        guard let result = game.frame, result.phase == .done, result.result != nil else { fatalError("Missing result") }
        try game.choose(visibleActions[0].id, uptimeMilliseconds: origin + 72_000)
        precondition(game.frame == result)
        game.leave()
        precondition(game.frame == nil)
        try game.start(wallMilliseconds: epoch, uptimeMilliseconds: origin + 80_000)
        precondition(game.frame?.phase == .prep && game.frame?.tapsLeft == 10)
        let blocked = TVPracticeSession(engine: DisabledEngine())
        do {
            try blocked.start(wallMilliseconds: epoch, uptimeMilliseconds: origin)
            fatalError("The canonical gate opened")
        } catch MinuteEngineError.unavailable { precondition(blocked.frame == nil) }
        print("PASS: real bundled practice prep, visible action, monotonic time, invalid/late action, finish, isolated replay and canonical refusal")
    }
}

private final class DisabledEngine: MinuteEngine {
    let localProgressAllowed = false
    let canonicalProgressSupported = true
    func start(_ mode: MinuteMode) throws { fatalError("Must not bypass online admission") }
    func frame(at ms: Double) throws -> MinuteFrame { fatalError("Must not expose an online frame") }
    func tap(_ id: String, at ms: Double) throws { fatalError("Must not admit online actions") }
}
