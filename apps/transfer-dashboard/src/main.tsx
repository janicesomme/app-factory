import React from "react";
import ReactDOM from "react-dom/client";
import { LayoutShell, PageSection, PrimaryButton } from "@app-factory/ui";
import { logStep } from "@app-factory/utils";
import "./styles.css";

logStep("Starting Transfer Dashboard app");

const navItems = [
  { label: "Rumours Inbox" },
  { label: "Squad & Constraints" },
  { label: "Scenarios" },
  { label: "Show Notes Generator" }
];

function App() {
  return (
    <LayoutShell title="Transfer Intelligence" navItems={navItems}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
        <div>
          <p style={{ margin: 0, color: "#9aa6c6" }}>Demo tenant inside the App Factory</p>
          <h1 style={{ margin: "6px 0 0", fontSize: "24px" }}>Transfer Dashboard</h1>
        </div>
        <PrimaryButton onClick={() => alert("Launching a workflow...")}>Launch Workflow</PrimaryButton>
      </header>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "16px" }}>
        <PageSection title="Rumours Inbox" description="Curated transfer whispers to triage quickly." />
        <PageSection title="Squad & Constraints" description="Rules, non-negotiables, and budget signals." />
        <PageSection title="Scenarios" description="Shortlist and compare potential moves." />
        <PageSection title="Show Notes Generator" description="Produce studio-ready talking points." />
      </div>
    </LayoutShell>
  );
}

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
