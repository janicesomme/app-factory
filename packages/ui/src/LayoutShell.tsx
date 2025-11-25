import { ReactNode } from "react";

export interface NavItem {
  label: string;
  href?: string;
}

interface LayoutShellProps {
  title: string;
  navItems?: NavItem[];
  children: ReactNode;
}

export function LayoutShell({ title, navItems = [], children }: LayoutShellProps) {
  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "Inter, system-ui, sans-serif", background: "#0b1021", color: "#e9ecf2" }}>
      <aside style={{ width: "240px", padding: "24px", background: "linear-gradient(180deg, #141a33 0%, #0f1428 100%)", borderRight: "1px solid rgba(255,255,255,0.06)" }}>
        <div style={{ fontWeight: 700, fontSize: "20px", marginBottom: "24px" }}>{title}</div>
        <nav style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              style={{ color: "#c9d2ff", textDecoration: "none", fontSize: "14px", padding: "8px 12px", borderRadius: "8px", background: "rgba(255,255,255,0.03)" }}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </aside>
      <main style={{ flex: 1, padding: "32px 40px" }}>{children}</main>
    </div>
  );
}
