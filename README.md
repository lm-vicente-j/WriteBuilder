# WriteBuilder

> Map the events of your story and draft your manuscript in the browser.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## Overview

The landing page pairs an interactive timeline with an editable sample. Choose **Open app** to enter the studio.

- **Write** supports line numbering and live counts for lines, words and characters.
- **Timeline** lets you add events, connect them, pan, zoom and fit the graph to the viewport.
- **Settings** controls line numbering and grid snapping.

The studio keeps your work in memory while you switch sections. Copy your draft to a file before you close or reload the tab. Storyboard and Characters are in development.

## Interface

WriteBuilder follows the [Kilyxe control specifications](https://github.com/kilyxe/DesignSys/blob/main/components/controls.md). The local [token sheet](app/kilyxe.css) defines control sizes, spacing, corner radii and colors. [Global styles](app/globals.css) apply them to the dark theme. Keyboard focus changes the fill or text color while preserving layout and border geometry.

## Getting Started

### Prerequisites

- **Node.js**: `^18.0.0` or higher
- **npm** (or `pnpm` / `yarn`)

### Installation

1. **Clone repository:**
   ```bash
   git clone https://github.com/lm-vicente-j/WriteBuilder.git
   cd WriteBuilder
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run dev server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

- `npm run dev` – Launch local Next.js development server.
- `npm run build` – Export static production build to `out/`.
- `npm run start` – Run production build.
- `npm run lint` – Run ESLint checks.

---

## Documentation

-  **[Technical Specification](docs/TECHNICAL.md)**: See the architecture, data models, module contracts, and implementation roadmap.

---

## Contributing

Contributions are always welcome, Whether you are fixing a bug, adding a new feature, or improving documentation, please read our **[Contributing Guide](docs/CONTRIBUTING.md)** before submitting a pull request.

---

## License

This project is licensed under the terms of the [MIT License](LICENSE).
