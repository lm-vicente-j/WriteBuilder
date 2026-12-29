# Changelog

This log records notable changes by release. For current controls and known limitations, see the [interface inventory](docs/UI_definition.md).

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.3.3] - 2026-12-29

### Documentation

- Documented the current controls by module and the planned rename from Dashboard to Work Manager.
- Updated the Write-first architecture, including references, the character relationship map, local storage and version history.
- Added testing and maintenance guides. Documented the Node.js requirement and static hosting instructions.

## [0.3.2] - 2026-12-23

### Changed

- Applied Kilyxe DesignSys control tokens, corner radii, spacing, and fill-based focus rules in `app/globals.css`.
- Gave each link in the floating left dock a 72 × 72 px target and Kilyxe selection states.
- Placed the WriteBuilder SVG logo before the document title and a two-part Kilyxe `Draft` label after it in the studio toolbar and landing preview.
- Updated `ToolButton` controls with `32 px` height, constant borders, pressed feedback, and `aria-pressed` states on toggles.
- Added a rounded white background to `app/icon.svg` and keyboard-accessible ports to `EventNode`.
- Aligned the landing page, user guide sidebar, and studio views with Kilyxe dark styling and left-dock clearance.

## [0.3.1] - 2026-12-23

### Added

- WriteBuilder SVG logo in the site header and studio toolbar.
- WriteBuilder SVG favicon (`app/icon.svg`).

## [0.3.0] - 2026-12-23

### Added

- An interactive landing page with four scenes and an editable draft for each scene.
- A dashboard, session preferences and a guide to the available studio tools.
- Timeline controls to add events and fit the graph to the viewport.

### Changed

- Applied Kilyxe control sizes, spacing, color tokens and focus states across the site.
- Moved studio navigation to the bottom on small screens.
- Kept drafts and timeline events in memory when switching sections. Reloading the page clears the session.

### Fixed

- Aligned line numbers with paragraphs that wrap in the manuscript editor.
- Kept timeline connections aligned when zooming around the pointer.

## [0.2.1] - 2026-12-02

### Added

- Kilyxe open-source attribution and links (`https://kilyxe.com`) across the landing page header, hero eyebrow, open-source banner, and footer.

### Changed

- Applied the Kilyxe dark color palette (`#0b1420`, `#101c2d`, `#162438`, `#344052`, `#0753f5`, `#00a8a0`, `#7cdbd2`, `#78c5ff`, `#ff5938`, `#e00442`), `Inter` typography, and high-contrast `#78c5ff` focus indicators across the landing page, user guide, and `/app/*` studio modules.
- Styled `MenuBar` with a sharp square container, architectural offset shadow, and rounded module buttons.
- Set default Timeline canvas (`#0b1420`), grid (`#1b2b42`), `EventNode`, and `Edge` styling for dark mode.

### Fixed

- Corrected the Characters navigation route in `MenuBar` (`/app/characters`) and FAQ anchor link in User Guide (`#faq`).

## [0.2.0] - 2026-12-02

### Added

- Static site export configuration (`output: "export"` and `images: { unoptimized: true }`) in `next.config.ts`.
- User Guide page (`/user-guide`) with dedicated section modules (Getting Started, Dashboard, Write, Timeline, Storyboard, Characters, Storage, Settings, Migrate, and FAQ) and site footer.
- Storyboard route (`/app/storyboard`) and corresponding navigation entry in `MenuBar`.
- Redesigned landing page (`/`) with interactive node canvas preview, prose editor demo, and open-source navigation.
- Characters module route (`/app/characters`) and initial studio shell (`MenuBar` and `TopToolbar` with module-specific `WriteTools` and `TimelineTools`).
- Custom Timeline editor (`EditorCanvas`, `EventNode` and `Edge`) with a centered canvas, pan, zoom and grid snapping. The `uiStore` controls grid and canvas colors.
- Timeline ports that add nodes on click and create directional connections on drag.
- Write module (`/app/write`) with line numbering toggle and full-viewport editor layout.
- Project documentation and licensing: `README.md`, `docs/TECHNICAL.md`, `docs/CONTRIBUTING.md`, and MIT `LICENSE`.

### Changed

- Upgraded `next` and `eslint-config-next` from `16.2.9` to `16.5.0`.
- Restructured studio application routes under `/app/*` with a dedicated layout (`app/app/layout.tsx`) and modularized `TopToolbar` components.
- Moved the Next.js application from the nested `app/` directory to the repository root.
- Updated `MenuBar` to dark styling and node visual ports to plus-icon controls.

### Removed

- Removed the `reactflow` dependency in favor of a custom lightweight node canvas implementation.

### Fixed

- Fixed `TopToolbar` pointer/mouse events not responding over the canvas.
- Fixed directional edge connections depending on left or right port drag orientation.
- Fixed Write page viewport sizing and root layout scrolling behavior.
- Fixed pixel-perfect positioning in the node editor, `MenuBar` placement in layout, and missing React `key` props on toolbar buttons.

### Security

- Resolved 20 dependency vulnerabilities reported by `npm audit` (2 critical, 8 high, 9 moderate, 1 low) by upgrading Next.js to `16.5.0` and applying `npm audit fix` across transitive packages (`cross-spawn`, `postcss`, `sharp`, `brace-expansion`, `browserslist`, `js-yaml`, `nanoid`, `source-map-js`, `zod`, `minimatch`, `baseline-browser-mapping`, `@humanfs/node`, and `@babel/core`).

[Unreleased]: https://github.com/lm-vicente-j/WriteBuilder/commits/main
[0.3.3]: https://github.com/lm-vicente-j/WriteBuilder/commits/main
[0.3.2]: https://github.com/lm-vicente-j/WriteBuilder/commits/main
[0.3.1]: https://github.com/lm-vicente-j/WriteBuilder/commits/main
[0.3.0]: https://github.com/lm-vicente-j/WriteBuilder/commits/main
[0.2.1]: https://github.com/lm-vicente-j/WriteBuilder/commits/main
[0.2.0]: https://github.com/lm-vicente-j/WriteBuilder/commits/main
