# Contributing to WriteBuilder

WriteBuilder is an open-source browser editor for manuscripts and story timelines.
We welcome bug reports, feature suggestions, code, documentation and design feedback.

## Table of Contents

1. [Code of Conduct](#code-of-conduct)
2. [Development setup](#development-setup)
3. [Architecture and technical guidelines](#architecture-and-technical-guidelines)
4. [How to contribute](#how-to-contribute)
5. [Coding standards](#coding-standards)
6. [Documentation and references](#documentation-and-references)

## Code of Conduct

Keep discussions respectful, inclusive and free of harassment. Give constructive
feedback and consider other contributors' suggestions.

## Development setup

Install Git, Node.js 20.9 or later and npm. Fork the repository and substitute
your GitHub username for `YOUR-ACCOUNT` below. The examples use npm. If you
use pnpm or Yarn, use the equivalent commands.

```sh
git clone https://github.com/YOUR-ACCOUNT/WriteBuilder.git
cd WriteBuilder
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The development server reloads
changes automatically. See the [script list](../README.md#available-scripts)
for linting and static builds.

## Architecture and technical guidelines

WriteBuilder uses [Next.js App Router](https://nextjs.org/), [React 19](https://react.dev/),
[TypeScript](https://www.typescriptlang.org/), [Tailwind CSS 4](https://tailwindcss.com/),
[Lucide React](https://lucide.dev/) and [Zustand](https://zustand.docs.pmnd.rs/).

Today, Write and Timeline keep drafts and graph edits in memory.
[uiStore](../store/uiStore.ts) owns presentation preferences such as colors,
grid snapping and line numbers. Reloading clears these changes.

Follow the [planned architecture](TECHNICAL.md) when adding persistence or links.

- Keep the manuscript in Write. Use stable IDs to connect passages to Timeline nodes, Characters and Storyboard.
- Keep the author's files under their control. Save locally and preserve immutable project versions.
- Keep durable text, entities, nodes and history in the planned `projectStore`. Keep presentation preferences in `uiStore`.

## How to contribute

### Reporting issues

Search [existing issues](https://github.com/lm-vicente-j/WriteBuilder/issues)
before opening a report. Give it a specific title. Include steps to reproduce,
expected and actual results, operating system, browser and Node.js version.
Use sample text in screenshots or recordings to protect private drafts.

### Suggesting features

Check existing requests first. Explain the writing task and how the change
would help. Include a sketch or wireframe for interface changes.

### Working with branches

Create a branch from the current `main` in the source repository.

```sh
git checkout -b <type>/<short-description>
```

Examples include `feat/character-mentions`, `fix/timeline-pan-zoom` and
`docs/update-technical-spec`.

### Commit message guidelines

Use [Conventional Commits](https://www.conventionalcommits.org/) in the form
`<type>(<scope>): <short summary>`. For example, `feat(timeline): add character chip badges to event nodes`.

| Type | Use |
| --- | --- |
| `feat(write)`, `feat(timeline)`, `feat(characters)` | Add a module feature |
| `feat(storage)` | Add persistence, snapshots, import or export |
| `fix` | Correct a bug |
| `docs` | Update documentation |
| `refactor` | Restructure code without changing behavior |
| `style` | Change formatting or CSS |

### Pull request process

1. Follow the [testing guide](../TESTING.md). Run `npm run lint`, `npm exec -- tsc --noEmit` and `npm run build` for code changes.
2. Push your branch with `git push origin <your-branch-name>`.
3. Open a pull request against `main`. Summarize the changes, checks and related issues. Include screenshots or GIFs for visible changes.
4. Address review feedback and repeat affected checks.

## Coding standards

- Use strict TypeScript types. Avoid `any` when a narrower type describes the value.
- Use Tailwind utilities and the [Kilyxe control rules](UI_definition.md#kilyxe-control-rules).
- Give components one clear responsibility. Use descriptive names and preserve keyboard access.

## Documentation and references

- [Interface inventory](UI_definition.md)
- [Technical specification](TECHNICAL.md)
- [Maintenance](../MAINTENANCE.md)
- [MIT License](../LICENSE)
