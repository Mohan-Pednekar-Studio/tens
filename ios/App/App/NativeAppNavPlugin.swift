#if !targetEnvironment(macCatalyst)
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
        let glyph: String?

        // Only the existing Classic icon for this destination may cross the
        // bridge. Old bundles, unknown values and mismatches use the SF symbol.
        var approvedGlyph: String? {
            guard let glyph, glyph.utf8.count <= 8 else { return nil }
            switch (id, glyph) {
            case ("game", "🏭"), ("perks", "🔧"), ("challenges", "🏁"), ("progress", "🏅"),
                 ("minute", "🏟️"),
                 ("foundry", "🔥"), ("boosters", "⚡"), ("compute", "🖥"), ("compute", "🖥️"),
                 ("hyperscale", "☁"), ("stats", "📊"):
                return glyph
            case ("arena", "🏟️"): return prominent == true ? glyph : nil
            case ("arena", "🏆"): return prominent == true ? nil : glyph
            default: return nil
            }
        }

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

/// UIKit owns the glass, its placement and the tab bar. Only the content of
/// this measured native accessory is game-owned.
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
    private var acceptedIconSnapshot: NavigationSnapshot?

    override func viewDidLoad() {
        super.viewDidLoad()
        registerForTraitChanges([UITraitAccessibilityContrast.self]) { (self: Self, previousTraitCollection: UITraitCollection) in
            guard previousTraitCollection.accessibilityContrast != self.traitCollection.accessibilityContrast else { return }
            self.refreshContrastIcons()
        }
    }

    // The bridge calls this only after accepting and measuring a real native
    // bar. Recheck once on acceptance in case traits changed during rendering.
    func acceptIconSnapshot(_ snapshot: NavigationSnapshot) {
        acceptedIconSnapshot = snapshot
        refreshContrastIcons()
    }

    func clearIconSnapshot() { acceptedIconSnapshot = nil }

    private func refreshContrastIcons() {
        guard !applyingSnapshot, let snapshot = acceptedIconSnapshot, isViewLoaded,
              let overlay = view.superview as? TabBarOverlay, !overlay.isHidden, !view.isHidden,
              let window = view.window, tabBar.window === window, !tabBar.isHidden,
              tabIDs == snapshot.items.map(\.id) else { return }
        applyingSnapshot = true
        defer { applyingSnapshot = false }
        // Only existing images are refreshed; never reapply navigation, emit
        // selection, change the accessory, measure or show the native bar.
        refreshInstalledIcons(snapshot, tintRGB: snapshot.selectedTintRGB)
    }

    override func viewDidLayoutSubviews() {
        super.viewDidLayoutSubviews()
        onLayout?()
    }
    private(set) var accessoryButton: GameAccessoryButton?
    fileprivate var tabIDs: [String] = []
    fileprivate var applyingSnapshot = false
    fileprivate struct IconState: Equatable {
        let symbol: String
        let glyph: String?
        let weight: Int
        let important: Bool
        let dark: Bool
        let tintRGB: UInt32?
        // Contrast-dependent artwork also refreshes through the native trait observer.
        let highContrast: Bool
    }

    fileprivate var appliedIcons: [String: IconState] = [:]

    // UIKit owns selection and layout. Rasterize only the existing game
    // icon, preserving the emoji's own colours rather than tinting a template.
    private func emojiImage(_ glyph: String, pointSize: CGFloat) -> UIImage? {
        // Using the actual colour-emoji font is intentional; a missing font
        // or invalid dimensions must leave the standard SF Symbol available.
        guard let font = UIFont(name: "AppleColorEmoji", size: pointSize) else { return nil }
        let text = glyph as NSString
        let attributes: [NSAttributedString.Key: Any] = [.font: font]
        let size = text.size(withAttributes: attributes)
        guard size.width.isFinite, size.height.isFinite,
              size.width > 0, size.height > 0 else { return nil }
        // Fit the measured glyph into the artwork canvas, leaving 1.5pt
        // on each side for the selected halo. A valid but oversized font
        // measurement must not silently discard the original game artwork.
        let scale = min(1, 29 / size.width, 27 / size.height)
        let fittedSize = CGSize(width: size.width * scale, height: size.height * scale)
        guard fittedSize.width > 0, fittedSize.height > 0 else { return nil }
        return UIGraphicsImageRenderer(size: fittedSize).image { renderer in
            renderer.cgContext.scaleBy(x: scale, y: scale)
            text.draw(at: .zero, withAttributes: attributes)
        }.withRenderingMode(.alwaysOriginal)
    }

    // Keep the existing bounded dot, size and knockout; never replace the
    // system tab bar, its selection effects or its actual tap targets.
    private func icon(_ state: IconState, glyph: UIImage, gameArtwork: Bool = false,
                      illuminated: Bool = false) -> UIImage {
        // Preserve the old template/contrast path at exactly its existing
        // dimensions. The original game art gets extra room in both states.
        let canvas = gameArtwork ? CGSize(width: 32, height: 30) : CGSize(width: 28, height: 25)
        let traits = UITraitCollection(userInterfaceStyle: state.dark ? .dark : .light)
        let rendered = UIGraphicsImageRenderer(size: canvas).image { renderer in
            let centerX = canvas.width / 2 - (state.weight > 0 ? 2 : 0)
            let context = renderer.cgContext
            context.saveGState()
            if gameArtwork && illuminated {
                // Subtle light behind the selected physical game object,
                // with its genuine emoji colours retained on the glass.
                let glow = state.dark ? UIColor.white.withAlphaComponent(0.40) : UIColor.black.withAlphaComponent(0.16)
                context.setShadow(offset: .zero, blur: 1.5, color: glow.cgColor)
            }
            let desiredX = centerX - glyph.size.width / 2
            // The badge may shift the center left, but should never clip
            // game artwork or its halo. Preserve the template path exactly.
            let x = gameArtwork
                ? min(max(1.5, desiredX), canvas.width - glyph.size.width - 1.5)
                : desiredX
            glyph.draw(at: CGPoint(x: x, y: (canvas.height - glyph.size.height) / 2))
            context.restoreGState()
            if state.weight > 0 {
                let diameter = CGFloat(state.important ? min(12, 8 + 2 * state.weight) : 2 + 2 * state.weight)
                let dot = (state.important ? UIColor.systemOrange : UIColor.systemGreen).resolvedColor(with: traits)
                let rect = CGRect(x: (gameArtwork ? 26.0 : 22.0) - diameter / 2,
                                  y: (gameArtwork ? 7.0 : 6.0) - diameter / 2,
                                  width: diameter, height: diameter)
                // Knock a small clear gap out of the glyph so the existing
                // attention mark stays distinct on translucent glass.
                UIColor.clear.setFill()
                UIBezierPath(ovalIn: rect.insetBy(dx: -1, dy: -1)).fill(with: .clear, alpha: 1)
                dot.setFill()
                UIBezierPath(ovalIn: rect).fill()
            }
        }
        return rendered.withRenderingMode(.alwaysOriginal)
    }

    private func icon(_ state: IconState, tint: UIColor) -> UIImage? {
        let configuration = UIImage.SymbolConfiguration(pointSize: 20, weight: .regular)
        guard let symbol = UIImage(systemName: state.symbol, withConfiguration: configuration) ??
            UIImage(systemName: "square", withConfiguration: configuration) else { return nil }
        return icon(state, glyph: symbol.withTintColor(tint, renderingMode: .alwaysOriginal))
    }

    // The fallback SF symbols use the system label colour; original emoji
    // never inherit this tint. Native selection still owns the glass highlight.
    private var unselectedTint: UIColor { .label }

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
                bottomAccessory = UITabAccessory(contentView: button)
            }
        } else if accessoryButton != nil {
            bottomAccessory = nil
            accessoryButton = nil
        }
        return true
    }

    fileprivate func iconState(for item: NavigationSnapshot.Item, snapshot: NavigationSnapshot, tintRGB: UInt32?) -> IconState {
        let weight = item.attention.isEmpty ? 0 : min(4, max(1, item.attentionWeight ?? 1))
        return IconState(symbol: item.symbol, glyph: item.approvedGlyph, weight: weight,
                         important: item.attention == "high",
                         dark: snapshot.dark, tintRGB: tintRGB,
                         highContrast: traitCollection.accessibilityContrast == .high)
    }

    fileprivate func tabImages(for state: IconState, snapshot: NavigationSnapshot) -> (normal: UIImage?, selected: UIImage?) {
        // Increase Contrast still uses the existing tintable symbols. Both
        // native states use the authentic Classic game artwork; the selected
        // state has slightly more presence, with no change to bar chrome.
        if !state.highContrast, let glyph = state.glyph,
           let normal = emojiImage(glyph, pointSize: 23),
           let selected = emojiImage(glyph, pointSize: 24) {
            return (icon(state, glyph: normal, gameArtwork: true),
                    icon(state, glyph: selected, gameArtwork: true, illuminated: true))
        }
        guard state.weight > 0 else {
            return (UIImage(systemName: state.symbol) ?? UIImage(systemName: "square"), nil)
        }
        let traits = traitCollection.modifyingTraits { $0.userInterfaceStyle = snapshot.dark ? .dark : .light }
        let normal = unselectedTint.resolvedColor(with: traits)
        let selected = tabBar.tintColor.resolvedColor(with: traits)
        return (icon(state, tint: normal), icon(state, tint: selected))
    }

    @discardableResult
    fileprivate func updateIcon(for item: NavigationSnapshot.Item, snapshot: NavigationSnapshot, tintRGB: UInt32?,
                                install: (UIImage?, UIImage?) -> Void) -> IconState {
        let state = iconState(for: item, snapshot: snapshot, tintRGB: tintRGB)
        if appliedIcons[item.id] != state {
            let images = tabImages(for: state, snapshot: snapshot)
            install(images.normal, images.selected)
            appliedIcons[item.id] = state
        }
        return state
    }

    fileprivate func refreshInstalledIcons(_ snapshot: NavigationSnapshot, tintRGB: UInt32?) {
        guard let controllers = viewControllers, controllers.count == snapshot.items.count else { return }
        for (controller, item) in zip(controllers, snapshot.items) {
            updateIcon(for: item, snapshot: snapshot, tintRGB: tintRGB) { normal, selected in
                controller.tabBarItem?.image = normal
                controller.tabBarItem?.selectedImage = selected
            }
        }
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
            let state = updateIcon(for: item, snapshot: snapshot, tintRGB: tintRGB) { normal, selected in
                tab?.image = normal
                tab?.selectedImage = selected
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
    override fileprivate func refreshInstalledIcons(_ snapshot: NavigationSnapshot, tintRGB: UInt32?) {
        guard tabs.count == snapshot.items.count,
              Set(tabs.map(\.identifier)) == Set(snapshot.items.map(\.id)) else { return }
        for item in snapshot.items {
            guard let tab = tab(forIdentifier: item.id) else { return }
            updateIcon(for: item, snapshot: snapshot, tintRGB: tintRGB) { normal, selected in
                tab.image = normal
                tab.selectedImage = selected
            }
        }
    }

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
            let state = updateIcon(for: item, snapshot: snapshot, tintRGB: tintRGB) { normal, selected in
                tab.image = normal
                tab.selectedImage = selected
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
        glass.cornerConfiguration = .capsule()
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
        if glass.effect == nil {
            let effect = UIGlassEffect(style: .regular)
            effect.isInteractive = false
            glass.effect = effect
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

    @objc func getCapabilities(_ call: CAPPluginCall) {
        call.resolve(["nativeTabs": true, "liquidGlass": true])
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
            self.tabs?.clearIconSnapshot()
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
            self.tabs?.acceptIconSnapshot(snapshot)
            call.resolve(["requestId": requestID, "bottomClearance": bottomClearance])
        }
    }

    @MainActor
    private func hideNavigation() {
        overlay?.isHidden = true
        tabs?.clearIconSnapshot()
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

    /// The system owns its accessory hierarchy and layout. The overlay only
    /// retains the actual content for hit testing and measured clearance.
    @MainActor
    private func syncAccessory(tabs: GameTabBarController, overlay: TabBarOverlay) {
        overlay.accessoryView = tabs.accessoryButton
        overlayTop?.constant = tabs.accessoryButton == nil ? -74 : -136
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

#endif
