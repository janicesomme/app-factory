# App Factory overview

The App Factory is a monorepo template for creating SaaS dashboards quickly and consistently. It separates product thinking from implementation so different AI agents (and humans) can collaborate smoothly.

## Why a factory pattern
- Reuse UI and utility code across many apps.
- Standardize documents per app (CLAUDE rules, tracker, inventory, overview) so context is always at hand.
- Keep bootstrapping fast with a CLI that creates a ready-to-run Vite React app.

## Standard per-app files
- `CLAUDE.md` – working agreements for collaborating with AI agents.
- `<app>-tracker.md` – phase-based checklist to track progress.
- `codebase-inventory.md` – quick map of directories, components, and models.
- `docs/overview.md` – shareable one-pager for the app's intent and roadmap.

## Roles for AI collaborators
- **Codex** – monorepo scaffolding, infrastructure, developer experience.
- **Claude Code** – architecture, feature implementation inside each app.
- **ChatGPT-style model** – product narrative, UX copy, and strategy support.

## Using the factory
1. Install dependencies with `pnpm install` at the repo root.
2. Run the sample Transfer Dashboard with `pnpm dev --filter transfer-dashboard`.
3. Generate a new app with `pnpm new-app -- --name <kebab-name>` and start it with `pnpm dev --filter <kebab-name>`.

Keep the documentation updated as apps evolve so the factory stays reliable for future projects.
