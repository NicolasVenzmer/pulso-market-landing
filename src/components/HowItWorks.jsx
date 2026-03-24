import React from "react";

export default function HowItWorks() {
  const steps = [
    { n: "1", title: "Elegí tus categorías", desc: "Seleccioná las categorías que te interesan. Empezá con lo que vendés o explorá nichos nuevos.", icon: "🔍" },
    { n: "2", title: "Analizá el mercado", desc: "Pulso Market escanea MercadoLibre diariamente. Scores, rankings, reviews — todo procesado.", icon: "📊" },
    { n: "3", title: "Actuá con datos", desc: "Usá las oportunidades para elegir productos, definir precios y diferenciarte de la competencia.", icon: "🚀" },
  ];

  return (
    <section id="how" style={{ background: "var(--bg2)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "80px 24px" }}>
        <div style={{ textAlign: "center", marginBottom: 52 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: "var(--teal)", textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 8 }}>Cómo funciona</div>
          <h2 className="section-title" style={{ fontSize: 36, fontWeight: 800, letterSpacing: -1 }}>Tres pasos. Cinco minutos.</h2>
        </div>
        {/* Desktop: 3 columns */}
        <div className="how-grid-desktop" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 32 }}>
          {steps.map((s) => (
            <div key={s.n} style={{ textAlign: "center" }}>
              <div style={{
                width: 64, height: 64, borderRadius: 18,
                background: "var(--gradient)", color: "#fff",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 26, fontWeight: 800, margin: "0 auto 20px",
                boxShadow: "var(--shadow-accent)",
              }}>{s.n}</div>
              <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 8, letterSpacing: -0.3 }}>{s.title}</div>
              <div style={{ fontSize: 14, color: "var(--text2)", lineHeight: 1.7 }}>{s.desc}</div>
            </div>
          ))}
        </div>

        {/* Mobile: stacked cards */}
        <div className="how-grid-mobile" style={{ display: "none", flexDirection: "column", gap: 16 }}>
          {steps.map((s) => (
            <div key={s.n} style={{
              background: "var(--bg3)", borderRadius: "var(--radius-lg)",
              padding: "24px 20px",
              border: "1px solid var(--border)",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 10 }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 12,
                  background: "var(--gradient)", color: "#fff",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 17, fontWeight: 800, flexShrink: 0,
                  boxShadow: "var(--shadow-accent)",
                }}>{s.n}</div>
                <div style={{ fontSize: 17, fontWeight: 700, letterSpacing: -0.3 }}>{s.title}</div>
              </div>
              <div style={{ fontSize: 14, color: "var(--text2)", lineHeight: 1.7, paddingLeft: 54 }}>{s.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
