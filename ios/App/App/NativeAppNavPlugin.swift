import Capacitor
import UIKit
import WebKit

private struct NavigationSnapshot: Decodable {
    struct Item: Decodable {
        let id: String
        let label: String
        let accessibilityLabel: String
        let active: Bool
        let attention: String
        let attentionWeight: Int?
        let canCycle: Bool?
        let prominent: Bool?

        var symbol: String {
            switch id {
            case "foundry": return "flame"
            case "boosters": return "bolt"
            case "compute": return "desktopcomputer"
            case "perks": return "wrench"
            case "challenges": return "flag.checkered"
            case "achievements": return "star"
            case "milestones": return "flag"
            case "stats": return "chart.bar"
            case "darkweb": return "eye.slash"
            case "info": return "book"
            case "dev": return "testtube.2"
            case "game": return "building.2"
            case "arena": return "sportscourt"
            case "progress": return "medal"
            case "minute": return "sportscourt"
            case "settings": return "gearshape"
            default: return "square"
            }
        }

        var showsCycle: Bool { active && canCycle == true }
    }

    struct Accessory: Decodable {
        let id: String
        let label: String
        let detail: String
        let symbol: String
        let progress: Double
    }

    let accessory: Accessory?
    let dark: Bool
    let darkWeb: Bool?
    let items: [Item]
    let accent: String?

    // Only opaque sRGB theme tokens are supported. Old web bundles and
    // invalid input keep the system tint; the Dark Web stays violet.
    var selectedTintRGB: UInt32? {
        if darkWeb == true { return 0xC9AAFF }
        guard let accent, accent.first == "#", accent.utf8.count == 7,
              accent.dropFirst().utf8.allSatisfy({
                  (48...57).contains($0) || (65...70).contains($0) || (97...102).contains($0)
              }) else { return nil }
        return UInt32(accent.dropFirst(), radix: 16)
    }
}

/// Only the system tab bar takes touches. The game continues to own the WebView,
/// including the area behind the floating bar and the space around its edges.
private final class TabBarOverlay: UIView {
    weak var bar: UITabBar?
    weak var accessoryView: UIView?

    override func hitTest(_ point: CGPoint, with event: UIEvent?) -> UIView? {
        guard !isHidden else { return nil }
        if let accessoryView, !accessoryView.isHidden, accessoryView.window != nil,
           accessoryView.bounds.contains(convert(point, to: accessoryView)) {
            return accessoryView.hitTest(convert(point, to: accessoryView), with: event)
        }
        guard let bar, bar.bounds.insetBy(dx: -4, dy: -4).contains(convert(point, to: bar)) else { return nil }
        return super.hitTest(point, with: event)
    }
}

/// UIKit owns the tab bar. On iOS 26+ it places this accessory in glass;
/// earlier systems use the same native button directly above the standard bar.
private final class GameAccessoryButton: UIButton {
    private let glyph = UIImageView()
    private let nameLabel = UILabel()
    private let detailLabel = UILabel()
    private let progressBar = UIProgressView(progressViewStyle: .default)
    private var currentID: String?
    var onSelect: ((String) -> Void)?

    override init(frame: CGRect) {
        super.init(frame: frame)
        glyph.contentMode = .scaleAspectFit
        nameLabel.font = UIFontMetrics(forTextStyle: .subheadline).scaledFont(for: .systemFont(ofSize: 15, weight: .semibold), maximumPointSize: 20)
        nameLabel.adjustsFontForContentSizeCategory = true
        nameLabel.lineBreakMode = .byTruncatingTail
        detailLabel.font = .monospacedDigitSystemFont(ofSize: 12, weight: .medium)
        detailLabel.textColor = .secondaryLabel
        detailLabel.setContentCompressionResistancePriority(.required, for: .horizontal)
        let row = UIStackView(arrangedSubviews: [glyph, nameLabel, detailLabel])
        row.alignment = .center
        row.spacing = 8
        let stack = UIStackView(arrangedSubviews: [row, progressBar])
        stack.isUserInteractionEnabled = false
        stack.axis = .vertical
        stack.spacing = 3
        stack.translatesAutoresizingMaskIntoConstraints = false
        addSubview(stack)
        NSLayoutConstraint.activate([
            glyph.widthAnchor.constraint(equalToConstant: 20),
            glyph.heightAnchor.constraint(equalToConstant: 20),
            stack.leadingAnchor.constraint(equalTo: leadingAnchor, constant: 14),
            stack.trailingAnchor.constraint(equalTo: trailingAnchor, constant: -14),
            stack.centerYAnchor.constraint(equalTo: centerYAnchor),
            progressBar.heightAnchor.constraint(equalToConstant: 3)
        ])
        isAccessibilityElement = true
        accessibilityTraits = .button
        addTarget(self, action: #selector(activate), for: .touchUpInside)
    }

    required init?(coder: NSCoder) { return nil }

    override var intrinsicContentSize: CGSize {
        CGSize(width: UIView.noIntrinsicMetric, height: 44)
    }

    func apply(_ state: NavigationSnapshot.Accessory, tint: UIColor) {
        currentID = state.id
        accessibilityLabel = state.label
        accessibilityValue = state.detail
        accessibilityHint = "Open related gameplay"
        glyph.image = UIImage(systemName: state.symbol) ?? UIImage(systemName: "circle")
        glyph.tintColor = tint
        nameLabel.text = state.label
        nameLabel.textColor = .label
        detailLabel.text = state.detail
        progressBar.progressTintColor = tint
        progressBar.setProgress(Float(min(1, max(0, state.progress))), animated: false)
    }

    @objc private func activate() {
        guard let currentID else { return }
        onSelect?("accessory:" + currentID)
    }
}

private class GameTabBarController: UITabBarController, UITabBarControllerDelegate {
    var onSelect: ((String) -> Void)?
    var onLayout: (() -> Void)?

    override func viewDidLayoutSubviews() {
        super.viewDidLayoutSubviews()
        onLayout?()
    }
    private(set) var accessoryButton: GameAccessoryButton?
    fileprivate var tabIDs: [String] = []
    fileprivate var applyingSnapshot = false
    fileprivate struct IconState: Equatable {
        let symbol: String
        let weight: Int
        let important: Bool
        let dark: Bool
        let tintRGB: UInt32?
        // Part of the key so a change to Increase Contrast redraws dotted glyphs on the next snapshot.
        let highContrast: Bool
    }

    fileprivate var appliedIcons: [String: IconState] = [:]

    // UIKit badges have a system-set size. Draw the bounded dot alongside an
    // SF Symbol instead, without replacing the system tab bar or its controls.
    private func icon(_ state: IconState, tint: UIColor) -> UIImage? {
        let configuration = UIImage.SymbolConfiguration(pointSize: 20, weight: .regular)
        guard let symbol = UIImage(systemName: state.symbol, withConfiguration: configuration) ??
            UIImage(systemName: "square", withConfiguration: configuration) else { return nil }
        let diameter = CGFloat(state.important ? min(12, 8 + 2 * state.weight) : 2 + 2 * state.weight)
        let glyph = symbol.withTintColor(tint, renderingMode: .alwaysOriginal)
        let canvas = CGSize(width: 28, height: 25)
        let traits = UITraitCollection(userInterfaceStyle: state.dark ? .dark : .light)
        let dot = (state.important ? UIColor.systemOrange : UIColor.systemGreen).resolvedColor(with: traits)
        let rendered = UIGraphicsImageRenderer(size: canvas).image { _ in
            glyph.draw(at: CGPoint(x: 12.0 - glyph.size.width / 2, y: (canvas.height - glyph.size.height) / 2))
            let rect = CGRect(x: 22.0 - diameter / 2, y: 6.0 - diameter / 2, width: diameter, height: diameter)
            // Knock a small clear gap out of the glyph, so the dot stays
            // distinct even next to a wide symbol on translucent glass.
            UIColor.clear.setFill()
            UIBezierPath(ovalIn: rect.insetBy(dx: -1, dy: -1)).fill(with: .clear, alpha: 1)
            dot.setFill()
            UIBezierPath(ovalIn: rect).fill()
        }
        return rendered.withRenderingMode(.alwaysOriginal)
    }

    // One colour for every unselected glyph. A dotted tab is a pre-rendered image, so it can't take
    // the bar's own tint; pinning the bar to this colour and drawing dotted glyphs in it keeps a tab
    // with a dot exactly as bright as its neighbours (secondaryLabel's 60% alpha made them look dull).
    private var unselectedTint: UIColor {
        if #available(iOS 26.0, *) { return .label }
        return .systemGray
    }

    func apply(_ snapshot: NavigationSnapshot) -> Bool {
        // UIKit must receive a real selected controller belonging to its array.
        // In particular, Settings/Manual has no selected game group. Never
        // try to clear a populated UITabBarController by assigning nil.
        guard snapshot.items.filter(\.active).count == 1,
              let activeIndex = snapshot.items.firstIndex(where: \.active) else { return false }
        applyingSnapshot = true
        defer { applyingSnapshot = false }
        overrideUserInterfaceStyle = snapshot.dark ? .dark : .light
        let tintRGB = snapshot.selectedTintRGB
        tabBar.tintColor = tintRGB.map { rgb in
            UIColor(red: CGFloat((rgb >> 16) & 0xff) / 255,
                    green: CGFloat((rgb >> 8) & 0xff) / 255,
                    blue: CGFloat(rgb & 0xff) / 255, alpha: 1)
        } ?? .systemBlue
        tabBar.unselectedItemTintColor = unselectedTint
        guard applyTabSelection(snapshot, tintRGB: tintRGB, activeIndex: activeIndex) else { return false }
        if let state = snapshot.accessory {
            let button = accessoryButton ?? GameAccessoryButton(frame: .zero)
            button.onSelect = { [weak self] id in self?.onSelect?(id) }
            button.apply(state, tint: tabBar.tintColor)
            button.overrideUserInterfaceStyle = snapshot.dark ? .dark : .light
            if accessoryButton == nil {
                accessoryButton = button
                if #available(iOS 26.0, *) {
                    bottomAccessory = UITabAccessory(contentView: button)
                } else {
                    // Real UIKit control, not a simulated glass surface.
                    button.backgroundColor = .secondarySystemBackground
                    button.layer.cornerRadius = 12
                }
            }
        } else if accessoryButton != nil {
            if #available(iOS 26.0, *) { bottomAccessory = nil }
            accessoryButton = nil
        }
        return true
    }

    fileprivate func iconState(for item: NavigationSnapshot.Item, snapshot: NavigationSnapshot, tintRGB: UInt32?) -> IconState {
        let weight = item.attention.isEmpty ? 0 : min(4, max(1, item.attentionWeight ?? 1))
        return IconState(symbol: item.symbol, weight: weight,
                         important: item.attention == "high",
                         dark: snapshot.dark, tintRGB: tintRGB,
                         highContrast: traitCollection.accessibilityContrast == .high)
    }

    fileprivate func tabImages(for state: IconState, snapshot: NavigationSnapshot) -> (normal: UIImage?, selected: UIImage?) {
        guard state.weight > 0 else {
            return (UIImage(systemName: state.symbol) ?? UIImage(systemName: "square"), nil)
        }
        let traits = traitCollection.modifyingTraits { $0.userInterfaceStyle = snapshot.dark ? .dark : .light }
        let normal = unselectedTint.resolvedColor(with: traits)
        let selected = tabBar.tintColor.resolvedColor(with: traits)
        return (icon(state, tint: normal), icon(state, tint: selected))
    }

    fileprivate func tabAccessibilityLabel(for item: NavigationSnapshot.Item, state: IconState) -> String {
        let hint: String
        if state.weight == 0 { hint = "" }
        else if state.weight == 1 { hint = state.important ? "Important action available" : "Action available" }
        else { hint = state.important ? "Multiple actions, including an important action" : "Multiple actions available" }
        return hint.isEmpty ? item.accessibilityLabel : "\(item.accessibilityLabel), \(hint)"
    }

    fileprivate func applyTabSelection(_ snapshot: NavigationSnapshot, tintRGB: UInt32?, activeIndex: Int) -> Bool {
        let ids = snapshot.items.map(\.id)
        if tabIDs != ids {
            // Keep surviving tab controllers when an unlocked section appears.
            let existing = Dictionary(uniqueKeysWithValues: zip(tabIDs, viewControllers ?? []))
            tabIDs = ids
            let controllers = snapshot.items.map { item in
                if let previous = existing[item.id] { return previous }
                let controller = UIViewController()
                controller.view.backgroundColor = .clear
                controller.tabBarItem = UITabBarItem(
                    title: item.label,
                    image: nil,
                    selectedImage: nil
                )
                return controller
            }
            setViewControllers(controllers, animated: false)
            customizableViewControllers = []
            appliedIcons = appliedIcons.filter { ids.contains($0.key) }
        }
        for (controller, item) in zip(viewControllers ?? [], snapshot.items) {
            let tab = controller.tabBarItem
            let state = iconState(for: item, snapshot: snapshot, tintRGB: tintRGB)
            if appliedIcons[item.id] != state {
                let images = tabImages(for: state, snapshot: snapshot)
                tab?.image = images.normal
                tab?.selectedImage = images.selected
                appliedIcons[item.id] = state
            }
            if tab?.title != item.label { tab?.title = item.label }
            tab?.accessibilityHint = item.showsCycle ? "Activate again to switch views" : nil
            let label = tabAccessibilityLabel(for: item, state: state)
            if tab?.accessibilityLabel != label { tab?.accessibilityLabel = label }
        }
        // Select only a real member after the current controller array is installed.
        guard let controllers = viewControllers, controllers.indices.contains(activeIndex) else { return false }
        let selection = controllers[activeIndex]
        if selectedViewController !== selection { selectedViewController = selection }
        return true
    }

    func tabBarController(_ tabBarController: UITabBarController, didSelect viewController: UIViewController) {
        guard !applyingSnapshot, let index = viewControllers?.firstIndex(of: viewController),
              tabIDs.indices.contains(index) else { return }
        // UIKit reports a re-tap of the current item too; React cycles its subtabs.
        onSelect?(tabIDs[index])
    }
}

// On iOS 27 the system's prominent-tab API works with stable UITab
// identifiers, not the old positional UITabBarItem controller array.
// Keep the same game-owned IDs and existing selection event bridge.
#if compiler(>=6.4)
@available(iOS 27.0, *)
private final class IdentifiedGameTabBarController: GameTabBarController {
    override fileprivate func applyTabSelection(_ snapshot: NavigationSnapshot, tintRGB: UInt32?, activeIndex: Int) -> Bool {
        let ids = snapshot.items.map(\.id)
        // Only competitive Arena is prominent, not solo Sprints' historical page ID.
        let prominentID = snapshot.items.first(where: { $0.id == "arena" && $0.prominent == true })?.id
        if tabIDs != ids {
            if let oldProminent = prominentTabIdentifier, !ids.contains(oldProminent) {
                setProminentTabIdentifier(nil, animated: false)
            }
            let existing = Dictionary(uniqueKeysWithValues: tabs.map { ($0.identifier, $0) })
            tabIDs = ids
            tabs = snapshot.items.map { item in
                if let previous = existing[item.id] { return previous }
                let tab = UITab(title: item.label, image: UIImage(systemName: item.symbol), identifier: item.id) { _ in
                    let controller = UIViewController()
                    controller.view.backgroundColor = .clear
                    return controller
                }
                tab.allowsHiding = false
                tab.accessibilityIdentifier = item.id
                return tab
            }
            appliedIcons = appliedIcons.filter { ids.contains($0.key) }
        }
        for item in snapshot.items {
            guard let tab = tab(forIdentifier: item.id) else { return false }
            let state = iconState(for: item, snapshot: snapshot, tintRGB: tintRGB)
            if appliedIcons[item.id] != state {
                let images = tabImages(for: state, snapshot: snapshot)
                tab.image = images.normal
                tab.selectedImage = images.selected
                appliedIcons[item.id] = state
            }
            if tab.title != item.label { tab.title = item.label }
            let label = tabAccessibilityLabel(for: item, state: state)
            tab.accessibilityLabel = label
            tab.accessibilityHint = item.showsCycle ? "Activate again to switch views" : nil
            // Preserve labels for any backing UITabBarItem exposed by UIKit.
            tab.viewController?.tabBarItem?.accessibilityLabel = label
            tab.viewController?.tabBarItem?.accessibilityHint = tab.accessibilityHint
        }
        if prominentTabIdentifier != prominentID {
            setProminentTabIdentifier(prominentID, animated: false)
        }
        guard let selection = tab(forIdentifier: snapshot.items[activeIndex].id) else { return false }
        if selectedTab !== selection { selectedTab = selection }
        // UITab labels are also copied to the actual public tab-bar items.
        // Match by unique game title rather than position because the system
        // owns prominent placement (and can rearrange the visible controls).
        for item in snapshot.items {
            guard let barItem = tabBar.items?.first(where: { $0.title == item.label }) else { continue }
            let state = iconState(for: item, snapshot: snapshot, tintRGB: tintRGB)
            barItem.accessibilityLabel = tabAccessibilityLabel(for: item, state: state)
            barItem.accessibilityHint = item.showsCycle ? "Activate again to switch views" : nil
            barItem.accessibilityIdentifier = item.id
        }
        return true
    }

    @objc(tabBarController:shouldSelectTab:)
    func tabBarController(_ tabBarController: UITabBarController, shouldSelectTab candidate: UITab) -> Bool {
        if applyingSnapshot { return true }
        guard tabIDs.contains(candidate.identifier),
              tab(forIdentifier: candidate.identifier) === candidate else { return false }
        if selectedTab === candidate {
            // React owns the page cycle within this group. A repeat tap
            // doesn't change the native selection; don't emit a second
            // event from UIKit's didSelect callback for this repeat.
            onSelect?(candidate.identifier)
            return false
        }
        return true
    }

    @objc(tabBarController:didSelectTab:previousTab:)
    func tabBarController(_ tabBarController: UITabBarController, didSelectTab selectedTab: UITab, previousTab: UITab?) {
        guard !applyingSnapshot, tabIDs.contains(selectedTab.identifier),
              tab(forIdentifier: selectedTab.identifier) === selectedTab else { return }
        onSelect?(selectedTab.identifier)
    }
    // The legacy positional callback can coexist with the modern delegate;
    // only the identified delegate forwards native user selection on this OS.
    override func tabBarController(_ tabBarController: UITabBarController, didSelect viewController: UIViewController) {}
}
#endif

/// The native glass and dots are decorative. They never claim input, reserve
/// space in the web layout, or become an extra VoiceOver navigation control.
private final class NativePageIndicator: UIView {
    private let glass = UIVisualEffectView(effect: nil)
    private let dots = UIPageControl()
    private var timeout: DispatchWorkItem?
    private var generation = 0
    private var centerConstraint: NSLayoutConstraint?
    private var bottomConstraint: NSLayoutConstraint?

    init(in parent: UIView) {
        super.init(frame: .zero)
        isHidden = true
        isUserInteractionEnabled = false
        accessibilityElementsHidden = true
        translatesAutoresizingMaskIntoConstraints = false
        glass.translatesAutoresizingMaskIntoConstraints = false
        dots.translatesAutoresizingMaskIntoConstraints = false
        dots.backgroundStyle = .minimal
        dots.isUserInteractionEnabled = false
        if #available(iOS 26.0, *) { glass.cornerConfiguration = .capsule() }
        addSubview(glass)
        glass.contentView.addSubview(dots)
        parent.addSubview(self)
        let center = centerXAnchor.constraint(equalTo: parent.centerXAnchor)
        let bottom = bottomAnchor.constraint(equalTo: parent.bottomAnchor)
        centerConstraint = center
        bottomConstraint = bottom
        NSLayoutConstraint.activate([
            center, bottom,
            glass.topAnchor.constraint(equalTo: topAnchor),
            glass.bottomAnchor.constraint(equalTo: bottomAnchor),
            glass.leadingAnchor.constraint(equalTo: leadingAnchor),
            glass.trailingAnchor.constraint(equalTo: trailingAnchor),
            dots.leadingAnchor.constraint(equalTo: glass.contentView.leadingAnchor, constant: 5),
            dots.trailingAnchor.constraint(equalTo: glass.contentView.trailingAnchor, constant: -5),
            dots.centerYAnchor.constraint(equalTo: glass.contentView.centerYAnchor),
            heightAnchor.constraint(equalToConstant: 24)
        ])
    }

    required init?(coder: NSCoder) { return nil }

    func display(pages: Int, page: Int, tracking: Bool, dark: Bool?, centerX: Double?, bottomInset: Double?, defaultBottom: CGFloat) {
        guard let parent = superview else { return }
        generation += 1
        timeout?.cancel()
        parent.bringSubviewToFront(self)
        let center = centerX.map { CGFloat($0) } ?? parent.bounds.midX
        let halfWidth = min(parent.bounds.midX, dots.size(forNumberOfPages: pages).width / 2 + 5)
        centerConstraint?.constant = max(halfWidth, min(parent.bounds.width - halfWidth, center)) - parent.bounds.midX
        let inset = bottomInset.map { CGFloat($0) } ?? defaultBottom
        bottomConstraint?.constant = -min(max(parent.safeAreaInsets.bottom + 8, inset),
                                          max(parent.bounds.height - parent.safeAreaInsets.top - 24, 0))
        overrideUserInterfaceStyle = dark.map { $0 ? .dark : .light } ?? .unspecified
        dots.numberOfPages = pages
        dots.currentPage = page
        let lightText = traitCollection.userInterfaceStyle == .dark
        let foreground: UIColor = lightText ? .white : .black
        dots.currentPageIndicatorTintColor = foreground.withAlphaComponent(0.92)
        dots.pageIndicatorTintColor = foreground.withAlphaComponent(0.38)
        isHidden = false
        if #available(iOS 26.0, *) {
            if glass.effect == nil {
                let effect = UIGlassEffect(style: .regular)
                effect.isInteractive = false
                glass.effect = effect
            }
        }
        dots.layer.removeAllAnimations()
        UIView.performWithoutAnimation { dots.alpha = 1 }
        let ticket = generation
        let timer = DispatchWorkItem { [weak self] in
            guard let self, self.generation == ticket else { return }
            self.dismiss(animated: true)
        }
        timeout = timer
        // A dropped WebView cancellation (such as backgrounding) must never
        // leave a tracking overlay visible indefinitely.
        DispatchQueue.main.asyncAfter(deadline: .now() + (tracking ? 8 : 1.1), execute: timer)
    }

    func dismiss(animated: Bool = false) {
        generation += 1
        timeout?.cancel()
        timeout = nil
        let ticket = generation
        let clear = { self.dots.alpha = 0; self.glass.effect = nil }
        if animated && !UIAccessibility.isReduceMotionEnabled {
            UIView.animate(withDuration: 0.2, delay: 0, options: [.beginFromCurrentState, .allowUserInteraction],
                           animations: clear) { _ in
                guard self.generation == ticket else { return }
                self.isHidden = true
            }
        } else {
            UIView.performWithoutAnimation(clear)
            isHidden = true
        }
    }
}

@objc(NativeAppNavPlugin)
final class NativeAppNavPlugin: CAPPlugin, CAPBridgedPlugin {
    let identifier = "NativeAppNavPlugin"
    let jsName = "NativeAppNav"
    let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "getCapabilities", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "render", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "hide", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "showPageIndicator", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "hidePageIndicator", returnType: CAPPluginReturnPromise)
    ]

    weak var container: UIViewController?
    private var tabs: GameTabBarController?
    private var overlay: TabBarOverlay?
    private var pageIndicator: NativePageIndicator?
    private var lastReportedClearance: Int?
    private var currentRequestID: String?
    private var renderingSnapshot = false
    private var overlayTop: NSLayoutConstraint?
    private weak var standardAccessory: GameAccessoryButton?

    @objc func getCapabilities(_ call: CAPPluginCall) {
        if #available(iOS 26.0, *) {
            call.resolve(["nativeTabs": true, "liquidGlass": true])
        } else {
            call.resolve(["nativeTabs": true, "liquidGlass": false])
        }
    }

    @objc func render(_ call: CAPPluginCall) {
        guard let requestID = call.getString("requestId"),
              !requestID.isEmpty, requestID.utf8.count <= 128,
              let data = call.getString("snapshot")?.data(using: .utf8),
              let snapshot = try? JSONDecoder().decode(NavigationSnapshot.self, from: data),
              (1...5).contains(snapshot.items.count),
              Set(snapshot.items.map(\.id)).count == snapshot.items.count,
              snapshot.items.filter(\.active).count == 1 else {
            // Zero active items is a utility route, not a native tab selection.
            // Refuse it before show() can allocate or configure UIKit.
            rejectAndHide(call, message: "Navigation requires one active game group")
            return
        }
        DispatchQueue.main.async {
            self.renderingSnapshot = true
            self.currentRequestID = requestID
            defer { self.renderingSnapshot = false }
            guard self.show(snapshot) else {
                self.hideNavigation()
                call.reject("Navigation container unavailable")
                return
            }
            self.overlay?.superview?.layoutIfNeeded()
            self.tabs?.view.layoutIfNeeded()
            guard let bottomClearance = self.tabBarClearance() else {
                // A successful bridge reply transfers the actual controls from
                // HTML to UIKit. Never acknowledge a bar we could not measure.
                self.hideNavigation()
                call.reject("Native navigation geometry unavailable")
                return
            }
            self.lastReportedClearance = bottomClearance
            call.resolve(["requestId": requestID, "bottomClearance": bottomClearance])
        }
    }

    @MainActor
    private func hideNavigation() {
        overlay?.isHidden = true
        currentRequestID = nil
        lastReportedClearance = nil
        pageIndicator?.dismiss()
    }

    private func rejectAndHide(_ call: CAPPluginCall, message: String) {
        DispatchQueue.main.async {
            self.hideNavigation()
            call.reject(message)
        }
    }

    @objc func hide(_ call: CAPPluginCall) {
        let requestID = call.getString("requestId")
        DispatchQueue.main.async {
            // Unscoped hide is reserved for deliberate modal/route teardown.
            // A request's failure/revocation cannot hide a newer native bar.
            if requestID == nil || requestID == self.currentRequestID {
                self.hideNavigation()
            }
            call.resolve()
        }
    }

    @objc func showPageIndicator(_ call: CAPPluginCall) {
        guard let pages = call.getInt("pageCount"), (2...8).contains(pages),
              let page = call.getInt("pageIndex"), (0..<pages).contains(page) else {
            call.reject("Invalid page indicator")
            return
        }
        let tracking = call.getBool("tracking") ?? false
        let center = call.getDouble("centerX").flatMap { $0.isFinite ? $0 : nil }
        let bottom = call.getDouble("bottomInset").flatMap { $0.isFinite ? $0 : nil }
        let dark = call.getBool("dark")
        DispatchQueue.main.async {
            guard let parent = self.container?.view else {
                call.reject("Navigation container unavailable")
                return
            }
            let indicator = self.pageIndicator ?? NativePageIndicator(in: parent)
            self.pageIndicator = indicator
            let navInset: CGFloat = self.overlay?.isHidden == false ? CGFloat(self.tabBarClearance() ?? 74) - parent.safeAreaInsets.bottom : 0
            indicator.display(pages: pages, page: page, tracking: tracking, dark: dark,
                              centerX: center, bottomInset: bottom,
                              defaultBottom: parent.safeAreaInsets.bottom + navInset + 6)
            call.resolve()
        }
    }

    @objc func hidePageIndicator(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            self.pageIndicator?.dismiss()
            call.resolve()
        }
    }

    @MainActor
    private func tabBarClearance() -> Int? {
        guard let bar = tabs?.tabBar, let overlay, !overlay.isHidden, !bar.isHidden,
              let webView = bridge?.webView, let window = webView.window, bar.window === window,
              !bar.bounds.isEmpty else { return nil }
        // The 74-point host is not the tab bar. Convert UIKit's actual frame
        // into the WebView so its bottom safe area is counted just once.
        let hostFrame = overlay.convert(overlay.bounds, to: webView)
        let reachable = hostFrame.intersection(webView.bounds)
        func measuredFrame(_ view: UIView) -> CGRect? {
            guard view.window === window, !view.isHidden, view.alpha > 0,
                  !view.bounds.isEmpty else { return nil }
            let frame = view.convert(view.bounds, to: webView)
            // The overlay can pass through touches outside its own frame.
            // Measure intersecting, actual control geometry rather than the
            // nominal 74/136-point host, which may not have laid out yet.
            let visible = frame.intersection(reachable)
            guard frame.minX.isFinite, frame.minY.isFinite,
                  frame.width.isFinite, frame.height.isFinite,
                  !visible.isNull, !visible.isEmpty,
                  reachable.insetBy(dx: -1, dy: -1).contains(frame),
                  visible.height >= 44, visible.width >= 44 else { return nil }
            return frame
        }
        guard let frame = measuredFrame(bar) else { return nil }
        var top = frame.minY
        if let accessory = tabs?.accessoryButton {
            guard let accessoryFrame = measuredFrame(accessory) else { return nil }
            top = min(top, accessoryFrame.minY)
        }
        let clearance = ceil(webView.bounds.maxY - top + 4)
        guard clearance.isFinite, clearance > 0, clearance < webView.bounds.height else { return nil }
        // Match TabBarOverlay's four-point touch inset.
        return Int(clearance)
    }

    @MainActor
    private func reportTabBarLayout() {
        guard !renderingSnapshot, overlay?.isHidden == false,
              let requestID = currentRequestID else { return }
        let payload: [String: Any]
        if let clearance = tabBarClearance() {
            guard clearance != lastReportedClearance else { return }
            lastReportedClearance = clearance
            payload = ["requestId": requestID, "bottomClearance": clearance]
        } else {
            guard lastReportedClearance != nil else { return }
            hideNavigation()
            payload = ["requestId": requestID, "available": false]
        }
        guard let data = try? JSONSerialization.data(withJSONObject: payload),
              let json = String(data: data, encoding: .utf8) else { return }
        bridge?.triggerWindowJSEvent(eventName: "tensNativeNavLayout", data: json)
    }

    /// The standard iOS 18–25 UITabBarController has no bottomAccessory API.
    /// Keep the same action reachable as a native 44pt button inside the
    /// bounded host, directly above the real tab bar.
    @MainActor
    private func syncAccessory(tabs: GameTabBarController, overlay: TabBarOverlay) {
        let button = tabs.accessoryButton
        if #available(iOS 26.0, *) {
            // The system owns its accessory hierarchy and layout.
        } else if standardAccessory !== button {
            standardAccessory?.removeFromSuperview()
            standardAccessory = button
            if let button {
                button.translatesAutoresizingMaskIntoConstraints = false
                overlay.addSubview(button)
                NSLayoutConstraint.activate([
                    button.leadingAnchor.constraint(equalTo: overlay.safeAreaLayoutGuide.leadingAnchor, constant: 12),
                    button.trailingAnchor.constraint(equalTo: overlay.safeAreaLayoutGuide.trailingAnchor, constant: -12),
                    button.bottomAnchor.constraint(equalTo: tabs.tabBar.topAnchor, constant: -4),
                    button.heightAnchor.constraint(equalToConstant: 44)
                ])
            }
        }
        overlay.accessoryView = button
        overlayTop?.constant = button == nil ? -74 : -136
    }

    @MainActor
    private func show(_ snapshot: NavigationSnapshot) -> Bool {
        // This private entry point also fails closed if an invalid snapshot
        // reaches it. No allocation or setter for an unselected utility route.
        guard snapshot.items.filter(\.active).count == 1 else { return false }
        if let tabs, let overlay {
            guard tabs.apply(snapshot) else { return false }
            syncAccessory(tabs: tabs, overlay: overlay)
            overlay.isHidden = false
            return true
        }
        guard let container, let parent = container.view else { return false }

        let tabs: GameTabBarController
        #if compiler(>=6.4)
        if #available(iOS 27.0, *) {
            tabs = IdentifiedGameTabBarController()
        } else {
            tabs = GameTabBarController()
        }
        #else
        tabs = GameTabBarController()
        #endif
        tabs.delegate = tabs
        tabs.onLayout = { [weak self] in self?.reportTabBarLayout() }
        tabs.onSelect = { [weak self] id in
            guard self?.overlay?.isHidden == false,
                  let data = try? JSONEncoder().encode(["id": id]),
                  let json = String(data: data, encoding: .utf8) else { return }
            self?.bridge?.triggerWindowJSEvent(eventName: "tensNativeNavSelect", data: json)
        }
        guard tabs.apply(snapshot) else { return false }

        let overlay = TabBarOverlay()
        overlay.backgroundColor = .clear
        overlay.translatesAutoresizingMaskIntoConstraints = false

        container.addChild(tabs)
        let tabView: UIView = tabs.view
        tabView.backgroundColor = .clear
        tabView.translatesAutoresizingMaskIntoConstraints = false
        overlay.bar = tabs.tabBar
        overlay.accessoryView = tabs.accessoryButton
        parent.addSubview(overlay)
        overlay.addSubview(tabView)
        let top = overlay.topAnchor.constraint(equalTo: parent.safeAreaLayoutGuide.bottomAnchor, constant: tabs.accessoryButton == nil ? -74 : -136)
        overlayTop = top
        NSLayoutConstraint.activate([
            overlay.leadingAnchor.constraint(equalTo: parent.leadingAnchor),
            overlay.trailingAnchor.constraint(equalTo: parent.trailingAnchor),
            top,
            overlay.bottomAnchor.constraint(equalTo: parent.bottomAnchor),
            tabView.leadingAnchor.constraint(equalTo: overlay.leadingAnchor),
            tabView.trailingAnchor.constraint(equalTo: overlay.trailingAnchor),
            tabView.topAnchor.constraint(equalTo: overlay.topAnchor),
            tabView.bottomAnchor.constraint(equalTo: overlay.bottomAnchor)
        ])
        tabs.didMove(toParent: container)
        syncAccessory(tabs: tabs, overlay: overlay)
        self.tabs = tabs
        self.overlay = overlay
        return true
    }
}
