import fs from "fs";
import path from "path";
import readline from "readline";
import { slugify, titleCase, logStep } from "../packages/utils/src";

function getArgName(): string | undefined {
  const nameFlagIndex = process.argv.findIndex((arg) => arg === "--name");
  if (nameFlagIndex !== -1) {
    return process.argv[nameFlagIndex + 1];
  }
  return undefined;
}

async function promptForName(): Promise<string> {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  const name = await new Promise<string>((resolve) => {
    rl.question("Enter the new app name (kebab-case): ", (answer) => resolve(answer.trim()));
  });
  rl.close();
  return name;
}

function ensureDir(dirPath: string) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

function writeFile(filePath: string, content: string) {
  ensureDir(path.dirname(filePath));
  fs.writeFileSync(filePath, content, "utf8");
}

function createAppPackageJson(appName: string) {
  return `{
  "name": "${appName}",
  "version": "0.1.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "@app-factory/ui": "workspace:*",
    "@app-factory/utils": "workspace:*",
    "react": "^18.2.0",
    "react-dom": "^18.2.0"
  },
  "devDependencies": {
    "@types/react": "^18.2.0",
    "@types/react-dom": "^18.2.0",
    "@vitejs/plugin-react": "^4.2.0",
    "typescript": "^5.4.0",
    "vite": "^5.1.0"
  }
}
`;
}

function createTsConfig() {
  return `{
  "extends": "../../tsconfig.base.json",
  "compilerOptions": {
    "outDir": "dist",
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "types": ["vite/client"]
  },
  "include": ["src"]
}
`;
}

function createViteConfig(appName: string) {
  return `import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@app-factory/ui": path.resolve(__dirname, "../../packages/ui/src"),
      "@app-factory/utils": path.resolve(__dirname, "../../packages/utils/src")
    }
  },
  server: {
    host: "0.0.0.0",
    port: 5173
  }
});
`;
}

function createIndexHtml(appTitle: string) {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${appTitle}</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
`;
}

function createMainTsx(appTitle: string) {
  return `import React from "react";
import ReactDOM from "react-dom/client";
import { LayoutShell, PageSection, PrimaryButton } from "@app-factory/ui";
import { logStep } from "@app-factory/utils";
import "./styles.css";

logStep("Starting ${appTitle} app");

const sections = [
  { title: "Rumours Inbox", description: "Curated ideas or inputs awaiting triage." },
  { title: "Squad & Constraints", description: "Guardrails, constraints, and rules of thumb." },
  { title: "Scenarios", description: "Shortlist and compare outcomes before committing." },
  { title: "Show Notes Generator", description: "Summaries and talking points to share." }
];

function App() {
  return (
    <LayoutShell
      title={"${appTitle}"}
      navItems={sections.map((section) => ({ label: section.title }))}
    >
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
        <div>
          <p style={{ margin: 0, color: "#9aa6c6" }}>Spun up from the App Factory CLI</p>
          <h1 style={{ margin: "6px 0 0", fontSize: "24px" }}>{"${appTitle}"}</h1>
        </div>
        <PrimaryButton onClick={() => alert("Launching a workflow...")}>Launch Workflow</PrimaryButton>
      </header>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "16px" }}>
        {sections.map((section) => (
          <PageSection key={section.title} title={section.title} description={section.description} />
        ))}
      </div>
    </LayoutShell>
  );
}

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
`;
}

function createStyles() {
  return `:root {
  color-scheme: dark;
}

body {
  margin: 0;
  background: #0b1021;
}

* {
  box-sizing: border-box;
}
`;
}

function createClaudeDoc(appName: string) {
  return `This app is called ${appName}. Fill in purpose here.

Working rules:
- Always use /plan for non-trivial/multi-step changes.
- Keep plans in small phases and check off items in the tracker.
- Prefer incremental, reversible changes over big refactors.
- If the human asks for large or destructive changes without a plan, ask "Are you sure?" and suggest a safer approach.
- Do not introduce heavy dependencies without explaining why and asking first.
`;
}

function createTracker(appName: string) {
  const titleCased = titleCase(appName.replace(/-/g, " "));
  return `# ${titleCased} tracker

## Phase 1 – Scaffold
- [ ] Create initial UI shell
- [ ] Set up basic routing/navigation

## Phase 2 – Data model & state
- [ ] Define core types/models

## Phase 3 – Core features
- [ ] Implement main user flows

## Phase 4 – Polish & docs
- [ ] Refine UI and UX
- [ ] Update documentation
`;
}

function createInventory() {
  return `## Directories and roles
- Fill in directory purposes here.

## Key components/pages
- Note key screens or modules.

## Data models / types
- Track evolving domain models.

Remember to update this inventory as the app grows.
`;
}

function createOverview(appName: string) {
  const titleCased = titleCase(appName.replace(/-/g, " "));
  return `# ${titleCased} overview

- App name: ${titleCased}
- Target user / audience: 
- Core problem it solves: 
- V1 feature list: 
- Future ideas: 

Use this as a shareable one-pager for quick alignment.
`;
}

async function run() {
  const providedName = getArgName();
  const rawName = providedName && providedName.length > 0 ? providedName : await promptForName();
  const appName = slugify(rawName);
  const appTitle = titleCase(appName.replace(/-/g, " "));
  const appRoot = path.join(__dirname, "..", "apps", appName);

  if (fs.existsSync(appRoot)) {
    console.error(`App ${appName} already exists at ${appRoot}`);
    process.exit(1);
  }

  logStep(`Scaffolding new app: ${appName}`);

  ensureDir(path.join(appRoot, "src"));
  ensureDir(path.join(appRoot, "docs"));

  writeFile(path.join(appRoot, "package.json"), createAppPackageJson(appName));
  writeFile(path.join(appRoot, "tsconfig.json"), createTsConfig());
  writeFile(path.join(appRoot, "vite.config.ts"), createViteConfig(appName));
  writeFile(path.join(appRoot, "index.html"), createIndexHtml(appTitle));
  writeFile(path.join(appRoot, "src", "main.tsx"), createMainTsx(appTitle));
  writeFile(path.join(appRoot, "src", "styles.css"), createStyles());
  writeFile(path.join(appRoot, "CLAUDE.md"), createClaudeDoc(appName));
  writeFile(path.join(appRoot, `${appName}-tracker.md`), createTracker(appName));
  writeFile(path.join(appRoot, "codebase-inventory.md"), createInventory());
  writeFile(path.join(appRoot, "docs", "overview.md"), createOverview(appName));

  logStep(`App ${appName} created.`);
  console.log("Next steps:");
  console.log("1) Run 'pnpm install' at the repo root if you haven't already.");
  console.log(`2) Start the app with 'pnpm dev --filter ${appName}'.`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
