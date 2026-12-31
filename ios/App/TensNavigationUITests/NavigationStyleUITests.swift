import XCTest

/// This exercises Capacitor's real WKWebView and UIKit tab controller, not
/// the browser mock. The simulator has a fresh profile and starts normally.
final class NavigationStyleUITests: XCTestCase {
    @MainActor
    func testNativeNavigationByDefaultAndUtilityRoundTrip() {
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
        let firstSystems = nativeTab("open systems", app: app)
        XCTAssertTrue(firstSystems.waitForExistence(timeout: 30), "Fresh compact iOS must use native navigation without a Settings choice")
        XCTAssertTrue(firstSystems.isHittable)

        // Settings has no selected game group. Its visible fallback is the
        // safe way to navigate back to a real native game group.
        tap(settings, in: web)
        assertPageTitle("Settings", in: web)
        waitForUtilityNavigation(app: app, web: web)
        XCTAssertFalse(web.buttons["Navigation style settings"].exists)
        XCTAssertEqual(app.state, .runningForeground)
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
        waitForUtilityNavigation(app: app, web: web)

        tap(web.buttons["open settings"], in: web)
        assertPageTitle("Settings", in: web)
        waitForUtilityNavigation(app: app, web: web)
        XCTAssertFalse(web.buttons["Navigation style settings"].exists)
        tap(web.buttons["open systems"], in: web)
        assertPageTitle("Byte Foundry", in: web)
        XCTAssertTrue(nativeTab("open systems", app: app).waitForExistence(timeout: 15))
        XCTAssertTrue(web.buttons["ping to generate a bit"].exists, "Navigation must preserve early progress")

        // Relaunch normally. Native navigation is still automatic.
        app.terminate()
        app.launch()
        XCTAssertTrue(web.waitForExistence(timeout: 45))
        let restored = nativeTab("open systems", app: app)
        XCTAssertTrue(restored.waitForExistence(timeout: 30))
        XCTAssertTrue(restored.isHittable)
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
    private func waitForUtilityNavigation(app: XCUIApplication, web: XCUIElement) {
        let fallback = web.buttons["open systems"]
        XCTAssertTrue(fallback.waitForExistence(timeout: 15))
        XCTAssertTrue(fallback.isHittable)
        XCTAssertTrue(app.tabBars.firstMatch.waitForNonExistence(timeout: 10), "Utility routes have no native selected game group")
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
