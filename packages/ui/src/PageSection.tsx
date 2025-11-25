import { ReactNode } from "react";

interface PageSectionProps {
  title: string;
  description?: string;
  children?: ReactNode;
}

export function PageSection({ title, description, children }: PageSectionProps) {
  return (
    <section
      style={{
        background: "rgba(255,255,255,0.03)",
        borderRadius: "12px",
        padding: "20px",
        marginBottom: "20px",
        border: "1px solid rgba(255,255,255,0.05)",
        boxShadow: "0 10px 40px rgba(0,0,0,0.25)"
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
        <div>
          <h2 style={{ margin: 0, fontSize: "18px" }}>{title}</h2>
          {description ? <p style={{ margin: "4px 0 0", color: "#9aa6c6" }}>{description}</p> : null}
        </div>
      </div>
      {children}
    </section>
  );
}
