# WriteBuilder

> Organize chronological story beats with an interactive node graph, then draft your manuscript and wire together.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

## Overview

**WriteBuilder** is a local first manuscript and timeline editor crafted for storytellers, screenwriters, and novel writers. It bridges the gap between spatial plotting and distraction-free writing:

- **Write Module**: Minimalist writing surface with live word/character counters and `@` structured character mentions.
- **Timeline Module**: Spatial, interactive node graph with pan/zoom to organize chronological plot beats and character arcs.
- **Characters Module**: Dual-mode spatial relation graph and structured character source documents with evolution tracking.
- **Storyboard Module**: Unified visual script & pacing surface for screenwriters, animators, and visual storytellers (manga / comics / storyboarding).
- **Local-First & Snapshot History**: Full control over your manuscripts and projects with local persistence and version snapshots.

---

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
