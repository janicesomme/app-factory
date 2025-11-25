# App Factory Starter Kit

A pnpm-powered monorepo for spinning up SaaS and dashboard apps with shared UI, utilities, and standardized documentation.

## What's inside
- `apps/` – individual apps. Includes the sample **Transfer Dashboard**.
- `packages/ui` – shared React components (`LayoutShell`, `PageSection`, `PrimaryButton`).
- `packages/utils` – shared helpers (`slugify`, `titleCase`, `logStep`).
- `scripts/new-app.ts` – CLI to scaffold a new app with standard docs.
- `docs/factory-overview.md` – philosophy and usage notes.

## Prerequisites
- Node 18+
- pnpm 9+

## Install dependencies
```bash
pnpm install
```

## Run the sample app
```bash
pnpm dev --filter transfer-dashboard
```
Then open the Vite server URL (defaults to http://localhost:5173).

## Generate a new app
Use the CLI to scaffold everything in `apps/<name>/`:
```bash
pnpm new-app -- --name awesome-dashboard
```
If you omit `--name`, the script will prompt for one. After generation, start it with:
```bash
pnpm dev --filter awesome-dashboard
```

## Workspace scripts
- `pnpm dev:transfer-dashboard` – convenience shortcut for the sample app.
- `pnpm new-app -- --name <kebab-name>` – scaffold a new app with docs and Vite wiring.

## Conventions
- Shared packages are imported as `@app-factory/ui` and `@app-factory/utils`.
- Each app gets `CLAUDE.md`, an app-specific tracker, `codebase-inventory.md`, and `docs/overview.md` to keep product and engineering context organized.
