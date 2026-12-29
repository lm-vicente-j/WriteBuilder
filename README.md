# WriteBuilder

Draft a manuscript and map story events in your browser.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## Overview

Try the interactive preview on the landing page. Choose **Open App** or
**Launch Studio** to enter the studio. Preview edits stay on the landing page.

- **Write** offers a serif editor, optional line numbers and live line, word and character counts.
- **Timeline** lets you pan, zoom, move events, snap them to a grid and connect their ports.

Use the floating dock to switch modules. **Work Manager** still appears as
**Dashboard**. That page, Storyboard, Characters and Settings are placeholders.

**Reloading clears your draft and timeline edits.** Keep a separate copy of any text you want to retain.

## Interface

The [interface inventory](docs/UI_definition.md) describes each route, control
and interaction. WriteBuilder uses the [Kilyxe design guidelines](https://github.com/kilyxe/DesignSys/blob/main/docs/guidelines.md)
and [control specifications](https://github.com/kilyxe/DesignSys/blob/main/components/controls.md).
[Global styles](app/globals.css) define the dark palette, spacing, corner radii,
two-part status labels and keyboard focus colors.

## Getting Started

Use Node.js 20.9 or later and npm. The examples use the repository's npm lockfile.
If you use pnpm or Yarn, use the equivalent commands.

```sh
git clone https://github.com/lm-vicente-j/WriteBuilder.git
cd WriteBuilder
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000).

### Available Scripts

- `npm run dev` starts the development server.
- `npm run lint` runs ESLint.
- `npm run build` exports static pages and assets to `out/`. The build needs access to Google Fonts.
- `npm run start` invokes `next start`, which cannot serve this static export. Follow the [static hosting instructions](MAINTENANCE.md#deployment-and-rollback).

## Documentation

- [Technical specification](docs/TECHNICAL.md) covers planned features, data models and module contracts.
- [Testing](TESTING.md) lists manual checks and planned automation.
- [Maintenance](MAINTENANCE.md) covers release checks, deployment and rollback.

## Contributing

Read the [contribution guide](docs/CONTRIBUTING.md) before submitting a pull request.

## License

WriteBuilder uses the [MIT License](LICENSE).
