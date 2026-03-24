import React from "react";

export default function Stats() {
  const items = [
    ["15+", "Categorías", "Electro, tech, accesorios"],
    ["500+", "Productos/día", "Datos reales de ML"],
    ["24h", "Actualización", "Scrape diario automático"],
    ["100%", "Automatizado", "Configurá y olvidate"],
  ];

  return (
    <section style={{ borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)", background: "var(--bg2)" }}>
      <div className="stats-grid" style={{ maxWidth: 900, margin: "0 auto", padding: "48px 24px", display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 24 }}>
        {items.map(([v, l, d]) => (
          <div key={l} style={{ textAlign: "center" }}>
            <div className="stat-value" style={{ fontSize: 40, fontWeight: 800, background: "var(--gradient)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", letterSpacing: -1 }}>{v}</div>
            <div style={{ fontSize: 14, fontWeight: 600, color: "var(--text)", marginTop: 4 }}>{l}</div>
            <div style={{ fontSize: 12, color: "var(--text3)", marginTop: 2 }}>{d}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
