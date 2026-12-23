# WriteBuilder

> Map the events of your story and draft your manuscript in the browser.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## Overview

The landing page includes an interactive preview for the timeline and prose editor. Choose **Open App** or **Launch Studio** to open the studio.

- **Write** provides a serif manuscript editor with optional line numbers and live line, word, and character counts.
- **Timeline** provides a 2D event canvas with pan, zoom, grid snapping, and drag-to-connect ports.
- **Navigation** uses a floating left dock to switch between Dashboard, Write, Timeline, Storyboard, Characters, and Settings.

Dashboard, Storyboard, Characters, and Settings are in development.

## Interface

WriteBuilder follows the [Kilyxe design guidelines](https://github.com/kilyxe/DesignSys/blob/main/docs/guidelines.md) and [control specifications](https://github.com/kilyxe/DesignSys/blob/main/components/controls.md). [Global styles](app/globals.css) define the Kilyxe dark palette, corner radii, spacing, two-part status labels, and fill-based keyboard focus states.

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
