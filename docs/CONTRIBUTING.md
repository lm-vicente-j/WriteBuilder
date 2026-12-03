# Contributing to WriteBuilder

Thank you for your interest in contributing to **WriteBuilder**! 

WriteBuilder is an open-source, local-first manuscript and timeline editor designed for storytellers, screenwriters, and novel writers to organize chronological story beats on a visual node canvas, manage character arcs, and draft text seamlessly connected to plot nodes.

We welcome contributions of all kinds: bug fixes, new features, documentation improvements, UI/UX polish, and feedback.

---

## Table of Contents

1. [Code of Conduct](#code-of-conduct)
2. [Getting Started & Development Setup](#getting-started--development-setup)
3. [Architecture & Technical Guidelines](#architecture--technical-guidelines)
4. [How to Contribute](#how-to-contribute)
   - [Reporting Issues](#reporting-issues)
   - [Suggesting Features](#suggesting-features)
   - [Working with Branches](#working-with-branches)
   - [Commit Message Guidelines](#commit-message-guidelines)
   - [Pull Request Process](#pull-request-process)
5. [Coding Standards](#coding-standards)
6. [Documentation & Reference](#documentation--reference)

---

## Code of Conduct

We are committed to providing a welcoming, inclusive, and harassment-free experience for everyone. Please be respectful, constructive, and open to feedback in all discussions and interactions across the repository.

---

## Getting Started & Development Setup

### Prerequisites

Ensure you have the following installed on your machine:
- **Node.js**: `^18.0.0` or higher
- **npm** (or `pnpm` / `yarn`)
- **Git**

### Local Setup

1. **Fork and clone the repository:**
   ```bash
   git clone https://github.com/lm-vicente-j/WriteBuilder.git
   cd WriteBuilder
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

- `npm run dev` – Starts Next.js development server with hot reloading.
- `npm run build` – Exports the static production build to `out/`.
- `npm run start` – Starts the production server.
- `npm run lint` – Runs ESLint across the codebase.

---

## Architecture & Technical Guidelines

WriteBuilder is built on the following stack:
- **Framework**: [Next.js (App Router)](https://nextjs.org/) + [React 19](https://react.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **State Management**: [Zustand](https://zustand.docs.pmnd.rs/)

### Core Principles

1. **Spatial & Linked Data Model**:
   WriteBuilder connects three central modules: **Write** (the manuscript), **Timeline** (spatial event node graph), and **Characters** (graph & source documents). All cross-references use stable entity IDs.
2. **Local-First & Data Persistence**:
   The user's manuscript and graph data belong to them. State is maintained locally with support for immutable snapshots.
3. **State Separation**:
   - `uiStore`: Presentation-only state (e.g. grid snap toggle, colors, line numbers).
   - `projectStore`: Durable project content, scripts, characters, timeline nodes, and snapshot history.

> Read the complete specification in [docs/TECHNICAL.md](./TECHNICAL.md) for data shapes, module responsibilities, and implementation roadmaps.

---

## How to Contribute

### Reporting Issues

Found a bug? Help us fix it:
1. Search existing [Issues](https://github.com/lm-vicente-j/WriteBuilder/issues) to verify it hasn't already been reported.
2. Open a new issue with:
   - A clear and descriptive title.
   - Exact steps to reproduce the issue.
   - Expected vs actual behavior.
   - Screenshots / screen recordings (if applicable).
   - Your environment details (OS, browser, Node version).

### Suggesting Features

We welcome ideas for new tools and workflow enhancements:
1. Check existing issues or open a Feature Request issue.
2. Explain the use case and how it benefits storytellers and writers.
3. Include rough mockups or wireframes if proposing UI changes.

### Working with Branches

1. Create a branch from `main`:
   ```bash
   git checkout -b <type>/<short-description>
   ```
   *Examples*:
   - `feat/character-mentions`
   - `fix/timeline-pan-zoom`
   - `docs/update-technical-spec`

### Commit Message Guidelines

We follow [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <short summary>
```

Common types and scopes:
- `feat(write)`: New feature in the manuscript editor
- `feat(timeline)`: New feature in the spatial node canvas
- `feat(characters)`: Character graph or source enhancements
- `feat(storage)`: State persistence, export/import, or snapshots
- `fix(...)`: Bug fixes
- `docs(...)`: Documentation additions or changes
- `refactor(...)`: Code refactoring without changing functionality
- `style(...)`: Formatting or CSS adjustments

*Example*: `feat(timeline): add character chip badges to event nodes`

### Pull Request Process

1. Ensure code compiles and passes linting:
   ```bash
   npm run lint
   npm run build
   ```
2. Push your branch to GitHub:
   ```bash
   git push origin <your-branch-name>
   ```
3. Open a Pull Request against `main`.
4. Provide a clear PR summary describing:
   - What changes were made.
   - Screenshots/GIFs for visual UI changes.
   - Any related issue numbers (e.g. `Closes #12`).
5. Participate in the review process and address any feedback.

---

## Coding Standards

- **TypeScript**: Strict typing is encouraged; avoid using `any` whenever possible.
- **Tailwind CSS**: Use utility classes adhering to the dark zinc + amber design aesthetic.
- **Clean Code**: Keep components modular, accessible, and self-documenting.

---

## Documentation & Reference

- [Technical Specification](./TECHNICAL.md)
- [MIT License](../LICENSE)

Thank you for helping build WriteBuilder! 
