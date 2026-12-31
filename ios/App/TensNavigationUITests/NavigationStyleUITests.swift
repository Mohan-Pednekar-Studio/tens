import XCTest

/// This exercises Capacitor's real WKWebView and UIKit tab controller, not
/// the browser mock. The simulator has a fresh profile and starts normally.
final class NavigationStyleUITests: XCTestCase {
    @MainActor
    func testClassicAndLiquidGlassRoundTripFromSettings() {
        continueAfterFailure = false
        let app = XCUIApplication()
        app.launch()
        let web = app.webViews.firstMatch
        XCTAssertTrue(web.waitForExistence(timeout: 45))

        // Fresh-player onboarding: earn the first bit via ordinary controls.
        tap(web.buttons["Start"], in: web, timeout: 45)
        let ping = web.buttons["ping to generate a bit"]
        tap(ping, in: web)
        let settings = web.buttons["open settings"]
        XCTAssertTrue(settings.waitForExistence(timeout: 30))
        XCTAssertTrue(app.tabBars.buttons.count == 0, "Classic must not expose native navigation")

        // First opt-in from the utility route was the reported crash.
        openStyle(in: app, web: web)
        tap(styleControl("Liquid Glass", in: web), in: web)
        XCTAssertTrue(web.staticTexts.matching(identifier: "Liquid Glass appears on game pages.").firstMatch.waitForExistence(timeout: 10))
        XCTAssertEqual(app.state, .runningForeground)
        XCTAssertTrue(app.tabBars.buttons.count == 0, "Settings has no native selected group")
        tap(web.buttons["open progress"], in: web)
        let progress = nativeTab("open progress", app: app)
        let systems = nativeTab("open systems", app: app)
        XCTAssertTrue(progress.waitForExistence(timeout: 15), "Real UIKit tab must appear")
        XCTAssertTrue(progress.isHittable)
        XCTAssertTrue(progress.isSelected, "Real UIKit selection must follow the visible game route")
        XCTAssertTrue(systems.isHittable)
        assertPageTitle("Achievements", in: web)

        // Arena is a genuine separate native destination after the free Ping.
        // This existing simulator workflow uses a native build with Min It
        // enabled. Verify an actual native tap, not a bridge-generated event.
        let arena = nativeTab("open arena", app: app)
        XCTAssertTrue(arena.waitForExistence(timeout: 15))
        XCTAssertTrue(arena.isHittable)
        arena.tap()
        assertPageTitle("Min It", in: web)
        XCTAssertTrue(arena.isSelected)
        progress.tap()
        assertPageTitle("Achievements", in: web)
        // UIKit's identified-tab delegate must still report reselects;
        // three real taps cycle the existing Progress pages exactly once.
        progress.tap()
        assertPageTitle("Milestones", in: web)
        progress.tap()
        assertPageTitle("Game Statistics", in: web)
        progress.tap()
        assertPageTitle("Achievements", in: web)

        // Native taps navigate to actual web content. The native bar is not
        // just present in the view hierarchy; its controls are actionable.
        systems.tap()
        assertPageTitle("Byte Foundry", in: web)
        XCTAssertTrue(systems.isSelected)
        progress.tap()
        assertPageTitle("Achievements", in: web)
        tap(web.buttons["open manual"], in: web)
        assertPageTitle("Manual", in: web)
        waitForClassic(app: app, web: web)

        // Reopen Settings via the actual utility, switch back, then re-enter
        // gameplay. The visible game nav remains available without native UI.
        openStyle(in: app, web: web)
        tap(styleControl("Classic", in: web), in: web)
        tap(web.buttons["open systems"], in: web)
        assertPageTitle("Byte Foundry", in: web)
        waitForClassic(app: app, web: web)
        XCTAssertTrue(web.buttons["ping to generate a bit"].exists, "Game should remain in the existing early progress")

        // Opt in again, relaunch normally, and verify the persisted preference
        // opens the real native game bar without a crash. Return to Classic.
        openStyle(in: app, web: web)
        tap(styleControl("Liquid Glass", in: web), in: web)
        XCTAssertTrue(web.staticTexts.matching(identifier: "Liquid Glass appears on game pages.").firstMatch.waitForExistence(timeout: 10))
        tap(web.buttons["open systems"], in: web)
        XCTAssertTrue(nativeTab("open systems", app: app).waitForExistence(timeout: 15))
        app.terminate()
        app.launch()
        XCTAssertTrue(web.waitForExistence(timeout: 45))
        XCTAssertTrue(nativeTab("open systems", app: app).waitForExistence(timeout: 30))
        openStyle(in: app, web: web)
        XCTAssertTrue(web.staticTexts.matching(identifier: "Liquid Glass appears on game pages.").firstMatch.waitForExistence(timeout: 10))
        tap(styleControl("Classic", in: web), in: web)
        tap(web.buttons["open systems"], in: web)
        waitForClassic(app: app, web: web)
        XCTAssertEqual(app.state, .runningForeground)
    }

    @MainActor
    private func nativeTab(_ label: String, app: XCUIApplication) -> XCUIElement {
        app.tabBars.buttons.matching(NSPredicate(format: "label BEGINSWITH[c] %@", label)).firstMatch
    }

    /// WKWebView exposes the visible themed heading with its CSS-transformed
    /// case (for example SETTINGS). Match the exact title, not its typography.
    @MainActor
    private func assertPageTitle(_ title: String, in web: XCUIElement) {
        let heading = web.staticTexts.matching(NSPredicate(format: "label ==[c] %@", title)).firstMatch
        XCTAssertTrue(heading.waitForExistence(timeout: 15), "Expected page title: \(title)")
    }

    @MainActor
    private func waitForClassic(app: XCUIApplication, web: XCUIElement) {
        let classic = web.buttons["open systems"]
        XCTAssertTrue(classic.waitForExistence(timeout: 15))
        XCTAssertTrue(classic.isHittable)
        XCTAssertTrue(app.tabBars.firstMatch.waitForNonExistence(timeout: 10), "No native tab bar is visible on Classic or utility routes")
    }

    /// WKWebView can expose an HTML button with aria-pressed as a native Switch
    /// (observed after returning to Settings on iOS 27.2), or as a Button.
    /// Match only the two real interactive roles and exact visible label.
    @MainActor
    private func styleControl(_ label: String, in web: XCUIElement) -> XCUIElement {
        web.descendants(matching: .any).matching(NSPredicate(
            format: "label == %@ AND (elementType == %d OR elementType == %d)",
            label, Int(XCUIElement.ElementType.button.rawValue), Int(XCUIElement.ElementType.switch.rawValue)
        )).firstMatch
    }

    @MainActor
    private func openStyle(in app: XCUIApplication, web: XCUIElement) {
        tap(web.buttons["open settings"], in: web)
        assertPageTitle("Settings", in: web)
        waitForClassic(app: app, web: web)
        // Settings is scrollable; reach the disclosure through visible swipes.
        let row = web.buttons["Navigation style settings"]
        if !styleControl("Classic", in: web).exists { tap(row, in: web) }
        XCTAssertTrue(styleControl("Classic", in: web).waitForExistence(timeout: 10))
        XCTAssertTrue(styleControl("Liquid Glass", in: web).isEnabled, "Supported simulator must offer real Liquid Glass")
    }

    @MainActor
    private func tap(_ element: XCUIElement, in web: XCUIElement, timeout: TimeInterval = 20) {
        XCTAssertTrue(element.waitForExistence(timeout: timeout), "Missing visible control: \(element)")
        for _ in 0..<8 where !element.isHittable {
            web.swipeUp()
        }
        XCTAssertTrue(element.isHittable, "Control must be reachable: \(element)")
        XCTAssertTrue(element.isEnabled)
        element.tap()
    }
}
