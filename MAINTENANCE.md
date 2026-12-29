# Maintaining WriteBuilder

Based on [Kilyxe project standard **1.0.0**](https://github.com/kilyxe/infrastructure/blob/9f9aa53330ae8117f339c7d11071f64ca950149d/templates/project/MAINTENANCE.md) · 2026-12-25

## Project details

| Detail | WriteBuilder |
| --- | --- |
| Source and issues | [lm-vicente-j/WriteBuilder](https://github.com/lm-vicente-j/WriteBuilder) · [main](https://github.com/lm-vicente-j/WriteBuilder/tree/main) · [GitHub Issues](https://github.com/lm-vicente-j/WriteBuilder/issues) |
| Current version | 0.3.2 · [Changelog](CHANGELOG.md) · MIT [license](LICENSE) |
| Toolchain | Node.js ≥20.9, npm, Next.js 16.5.0, React 19.2.7, TypeScript 5, Tailwind CSS 4 and Zustand 5 |
| Dependency and version files | [package.json](package.json) and [package-lock.json](package-lock.json). Use `npm ci` for clean installs. |
| Distribution | [Static export](next.config.ts) in `out/`. Hosting provider, public URL and automated deployment are unspecified. |
| Data and recovery | Drafts, timeline edits and [UI preferences](store/uiStore.ts) live in memory. Restoring a build cannot recover a closed session. |

## From report to merge

1. Reproduce the issue using synthetic text. Include the route, commit,
   browser, viewport, input method, expected result and actual result.
   For Timeline, include zoom and **Snap** state. Redact private content.
2. Branch from the current `main`. Follow the [contribution guide](docs/CONTRIBUTING.md)
   for branch and commit conventions.
3. Run the affected [regression checks](TESTING.md#manual-regression-checks)
   before and after the change. Record failures, including installation errors.
4. Update the relevant guides and add notable changes under `Unreleased` in
   [CHANGELOG.md](CHANGELOG.md). Open a pull request against `main` with
   scope, results, UI evidence where relevant and rollback implications.
5. Repeat the applicable checks on the revision to merge. Resolve blocking
   failures and document any gaps in coverage.

## Required CI checks

Run the five Kilyxe checks locally from the repository root after `npm ci`.
The repository has no CI workflow yet. Record any check you could not run
and explain why.

| Check | Local verification | Acceptance criteria |
| --- | --- | --- |
| CI / Lint | `npm run lint` and `npm exec -- tsc --noEmit` | ESLint and TypeScript both exit successfully. |
| CI / Integration | Pending [automated suites](TESTING.md#automated-coverage-pending) | Verify editor, toolbar, store and canvas interactions. Database checks do not apply. |
| CI / Build | `npm run build` and [export checks](TESTING.md#isolation-and-clean-installation) | A clean build emits every route and static assets. |
| CI / Audit | `npm audit --include=dev --audit-level=high` | Block high and critical findings and audit failures. Record lower severities. |
| CI / E2E | Manual [browser checks](TESTING.md#manual-regression-checks) today. Automation pending. | Test a fresh export and the user workflows in separate sessions. |

When adding CI, cover pull requests to `main`, pushes to `main` and manual
runs. Keep jobs independent, exclude production secrets and preserve sanitized
reports in `ci_results/` on success and failure. Reject focused-only runs and
retries that hide failures.

For dependency updates, review direct and transitive changes in the lockfile.
Record affected versions, severity and remediation for unresolved findings.
Apply fixes in a separate change from the audit.

## Documentation maintenance

| Change | Update together |
| --- | --- |
| Routes, controls or editor behavior | [Interface inventory](docs/UI_definition.md), [README](README.md), [user guide](app/user-guide/page.tsx) and [manual checks](TESTING.md#manual-regression-checks) |
| Data model, storage or snapshots | [Technical specification](docs/TECHNICAL.md), recovery steps and regression cases. Distinguish planned storage from shipped features. |
| Setup, tests or CI | [Contributing](docs/CONTRIBUTING.md), [Testing](TESTING.md), README and the CI table above |
| Build or hosting | Export verification, deployment and rollback instructions below |

## Versioning and release

Use [Semantic Versioning](https://semver.org/) and the existing Keep a
Changelog format. The current 0.x history uses dated changelog entries.
There is no automated tagging or release workflow in this repository.

- [ ] Review unresolved regressions and retain the last working export.
- [ ] Synchronize the version in `package.json`, the lockfile root and its
      root package entry. Move release notes to a dated heading, restore
      `Unreleased` and update the changelog links.
- [ ] Run the applicable checks on the release commit from `main`. Record
      the commit, Node.js and npm versions, results and outstanding gaps.
- [ ] Archive the complete verified `out/` directory with the version,
      commit and archive checksum. Keep generated files outside Git.
- [ ] Verify the published routes and assets after distribution.

## Deployment and rollback

For a static host, publish the contents of `out/` as one version. Preserve
`_next/`, route payloads and public assets. Serve `/` from `index.html`
and map extensionless routes to the corresponding HTML files, for example
`/app/write` to `app/write.html`. Serve `404.html` with HTTP 404 for unknown
paths. The `npm run start` script invokes `next start`, which is incompatible
with this export configuration.

After publication, check HTTPS, direct loads and refreshes of `/`, `/user-guide`,
`/app/write` and `/app/timeline`. Inspect failed asset requests, JavaScript
errors and response times. Hosted monitoring and alerts are pending.

If a release fails, restore the previous complete export and its routing
configuration. Refresh cached HTML if applicable and repeat the same checks.
Record the affected revision, symptom, recovery time and regression case.
WriteBuilder has no server database, billing integration or background jobs.
Database backups, migration rollback and payment reconciliation do not apply.
