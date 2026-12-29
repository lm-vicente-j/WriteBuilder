# Testing WriteBuilder

Based on [Kilyxe project standard **1.0.0**](https://github.com/kilyxe/infrastructure/blob/9f9aa53330ae8117f339c7d11071f64ca950149d/templates/project/TESTING.md) · 2026-12-25

WriteBuilder 0.3.3 runs in the browser. Test the landing page preview,
Write and Timeline. Use synthetic text throughout. Reloading clears
the draft and graph edits. See [Maintenance](MAINTENANCE.md) for release checks.

## Project commands

Run these from the repository root in a clean checkout. Next.js 16.5.0 requires
Node.js 20.9 or newer. The repository pins dependencies in [package-lock.json](package-lock.json)
and leaves the Node.js and npm versions unpinned. Record both with the results.

```sh
node --version
npm --version
npm ci
npm run lint
npm exec -- tsc --noEmit
npm run build
```

- **Development** — Run `npm run dev` and open [localhost:3000](http://localhost:3000).
  Stop the dev server before building in the same checkout.
- **Configuration** — [ESLint](eslint.config.mjs) and [TypeScript](tsconfig.json)
  cover static checks. [The build](next.config.ts) exports HTML and assets to
  `out/`. A clean build needs access to Google Fonts for Inter and Geist Mono
  from [the root layout](app/layout.tsx).
- **Automated tests** — Pending. [package.json](package.json) has no `test`
  script or runner. To repeat a single case, open a fresh tab and follow its
  row below. Seeded replay and automated reports are pending.

## Isolation and clean installation

Use a fresh browser profile for each run. Keep local development, exported
previews and production on separate origins. No application environment
variables, credentials, database, migrations or seed data are required.
Database isolation and migration replay do not apply to this version.

After a clean build, check that each exported page and the asset directory exist.

```sh
for page in index user-guide app app/write app/timeline app/storyboard app/characters app/settings 404
do
  test -s "out/$page.html" || exit 1
done
test -d out/_next/static
```

On a static preview configured for [extensionless routes](MAINTENANCE.md#deployment-and-rollback),
open each route directly and refresh it. Check for missing scripts, fonts and
styles. An unknown path should return HTTP 404. Verify the certificate and
HTTPS redirects on hosted previews. Run the interaction checks separately.

## Manual regression checks

Use a desktop browser with a pointer and keyboard. Repeat affected navigation
and layout checks at a narrow viewport. Record browser version and viewport.
The project has no published browser support matrix.

| Surface | Steps and expected result |
| --- | --- |
| Landing page `/` | Select **Act II: Turning Point** in the preview. Open **Write** and check that the sample mentions Seline. Edit it and verify the word count changes. **Open App** leads to `/app`. |
| User guide | Open `/user-guide#faq` and check that the FAQ heading is visible. |
| Write `/app/write` | Start empty and expect **Ln 1**, **Words 0**, **Chars 0**. Type `One two`, press Enter once and type `Three`. Expect **Ln 2**, **Words 3**, **Chars 13**. Toggle **Líneas** twice and verify the text stays intact. |
| Timeline `/app/timeline` | Start with **Input Node** linked to **Output Node**. Pan the background and zoom with the wheel. Move a node with **Snap** on and off. Check grid alignment when enabled and that the edge follows both nodes. |
| Event ports | Focus a port and press Enter to add one connected node. Drag a port to another node's port to connect them. Drop a new drag on empty space and check that the temporary line disappears without adding an edge. |
| Studio dock | Use Tab and Enter to visit all six modules. Check the active link and keyboard focus. Work Manager (labeled Dashboard), Storyboard, Characters and Settings are placeholders. |

See the [interface inventory](docs/UI_definition.md) for control states.
Use the node ports to add events. The toolbar actions **Add Event**, **Auto layout**,
**Filters**, **Fit** and **Tagging** currently log clicks only.

## Automated coverage pending

The table lists the first cases for each planned Kilyxe suite. The directories
and runners do not exist yet. Group the first five suites under the default test
command when adding them. Run E2E and benchmarks separately.

| Suite | WriteBuilder coverage |
| --- | --- |
| `tests/unit/` | Word, line and character counts, grid rounding and UI store toggles |
| `tests/integration/` | Toolbar changes flowing through [uiStore](store/uiStore.ts) to the editor and canvas |
| `tests/property/` | Zoom stays within 0.1–3 and snapped coordinates remain multiples of 30 canvas units |
| `tests/fuzz/` | Empty, multiline, Unicode and long pasted text, extreme wheel deltas |
| `tests/adversarial/` | Rapid port drags, release outside a target and self-connections leave no stray edges |
| `tests/e2e/` | Clean static installation and the browser workflows above in independent sessions |
| `tests/benchmarks/` | Typing and dragging latency at fixed text lengths and graph sizes. Record the device and baseline. |

## Selecting checks and reporting failures

- **Documentation** — Check links, anchors, example commands and formatting.
  Run `git diff --check HEAD` and inspect new files before staging.
- **UI or state** — Run lint, type checking and the affected manual cases.
  For pointer changes, repeat at different zoom levels and include a cancelled drag.
- **Dependencies or packaging** — Repeat the clean installation, audit and
  export checks in [Maintenance](MAINTENANCE.md#required-ci-checks).

Reproduce defects before fixing them. Record the commit, setup, exact steps,
expected result and observed result. Repeat the same case after the fix and
keep it as a regression check. For generated cases, retain the seed, smallest
failing input and replay command. Keep failures visible even if cleanup fails.

Keep local evidence outside the repository. When adding CI, exclude
`/ci_results/` from Git and store screenshots and traces in `ci_results/browser/`
and minimized cases in `ci_results/counterexamples/`. Remove private drafts
and credentials. CI report uploads and retention are pending.
