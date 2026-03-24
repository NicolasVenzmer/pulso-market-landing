import React, { useState } from "react";

function Plan({ name, price, period, features, accent, popular, annual }) {
  const displayPrice = annual && period ? `$${Math.round(parseInt(price.replace(/\D/g,"")) * 0.8).toLocaleString("es-AR")}` : price;

  return (
    <div style={{
      background: "var(--bg2)", border: popular ? "2px solid var(--accent)" : "1px solid var(--border)",
      borderRadius: "var(--radius-xl)", padding: 32, position: "relative",
      transition: "all .25s", boxShadow: popular ? "var(--shadow-lg)" : "var(--shadow-sm)",
    }}
    onMouseOver={(e) => e.currentTarget.style.transform = "translateY(-4px)"}
    onMouseOut={(e) => e.currentTarget.style.transform = "none"}>
      {popular && (
        <div style={{
          position: "absolute", top: -13, left: "50%", transform: "translateX(-50%)",
          background: "var(--gradient)", color: "#fff", padding: "5px 18px",
          borderRadius: "var(--radius-full)", fontSize: 11, fontWeight: 700, letterSpacing: 0.5,
          boxShadow: "var(--shadow-accent)",
        }}>MAS POPULAR</div>
      )}
      <div style={{ fontSize: 13, fontWeight: 700, color: accent, textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 8 }}>{name}</div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginBottom: 4 }}>
        <span style={{ fontSize: 44, fontWeight: 800, letterSpacing: -2 }}>{displayPrice}</span>
        {period && <span style={{ fontSize: 14, color: "var(--text3)" }}>/{period}</span>}
      </div>
      {annual && period && <div style={{ fontSize: 12, color: "var(--teal)", fontWeight: 600 }}>Ahorrás 20% con plan anual</div>}
      <div style={{ height: 1, background: "var(--border)", margin: "20px 0" }} />
      <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 28 }}>
        {features.map((f, i) => (
          <div key={i} style={{ display: "flex", gap: 10, fontSize: 14, color: "var(--text2)", lineHeight: 1.5 }}>
            <span style={{ color: "var(--accent)", fontWeight: 700, flexShrink: 0, fontSize: 15 }}>✓</span>
            <span>{f}</span>
          </div>
        ))}
      </div>
      <button style={{
        width: "100%", padding: "14px 0", borderRadius: "var(--radius)", border: "none",
        cursor: "pointer", fontSize: 15, fontWeight: 700, transition: "all .15s",
        background: popular ? "var(--gradient)" : "var(--bg3)",
        color: popular ? "#fff" : "var(--text)",
        boxShadow: popular ? "var(--shadow-accent)" : "none",
      }}
      onMouseOver={(e) => e.target.style.transform = "scale(1.02)"}
      onMouseOut={(e) => e.target.style.transform = "none"}>
        {price === "Gratis" ? "Empezar gratis" : "Elegir plan"}
      </button>
    </div>
  );
}

export default function Pricing() {
  const [annual, setAnnual] = useState(false);

  return (
    <section id="pricing" style={{ maxWidth: 1080, margin: "0 auto", padding: "80px 24px" }}>
      <div style={{ textAlign: "center", marginBottom: 48 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: "var(--accent)", textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 8 }}>Precios</div>
        <h2 className="section-title" style={{ fontSize: 36, fontWeight: 800, letterSpacing: -1 }}>Simples, sin sorpresas</h2>
        <p style={{ fontSize: 16, color: "var(--text2)", marginTop: 10 }}>Elegí el plan que se adapte a tu negocio</p>
        {/* Toggle */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, marginTop: 24 }}>
          <span style={{ fontSize: 14, color: !annual ? "var(--text)" : "var(--text3)", fontWeight: !annual ? 600 : 400 }}>Mensual</span>
          <div onClick={() => setAnnual(!annual)} style={{
            width: 48, height: 26, borderRadius: 13, cursor: "pointer", position: "relative",
            background: annual ? "var(--accent)" : "var(--bg3)", transition: "background .2s",
          }}>
            <div style={{
              width: 20, height: 20, borderRadius: "50%", background: "#fff",
              position: "absolute", top: 3, left: annual ? 25 : 3,
              transition: "left .2s", boxShadow: "var(--shadow-sm)",
            }} />
          </div>
          <span style={{ fontSize: 14, color: annual ? "var(--text)" : "var(--text3)", fontWeight: annual ? 600 : 400 }}>Anual</span>
          {annual && <span style={{ fontSize: 12, color: "var(--teal)", fontWeight: 700, background: "var(--teal-bg)", padding: "2px 8px", borderRadius: "var(--radius-full)" }}>-20%</span>}
        </div>
      </div>

      <div className="pricing-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}>
        <Plan name="Starter" price="Gratis" accent="var(--teal)" annual={annual} features={[
          "3 categorías a elección",
          "Top 10 productos por categoría",
          "Actualización cada 24h",
          "Score de oportunidad",
          "7 días de histórico",
        ]} />
        <Plan name="Pro" price="$4.990" period="mes" accent="var(--accent)" popular annual={annual} features={[
          "15 categorías",
          "Todos los productos + rankings",
          "Alertas de velocidad en tiempo real",
          "Análisis de reviews completo",
          "30 días de histórico",
          "API access para integraciones",
          "Exportar a CSV / Excel",
        ]} />
        <Plan name="Agency" price="$12.990" period="mes" accent="var(--coral)" annual={annual} features={[
          "Categorías ilimitadas",
          "Keywords personalizadas",
          "90 días de histórico completo",
          "Análisis con IA avanzada",
          "Alertas Telegram / WhatsApp",
          "Multi-usuario (5 seats)",
          "Soporte prioritario 1-a-1",
        ]} />
      </div>
      <p style={{ textAlign: "center", marginTop: 20, fontSize: 13, color: "var(--text3)" }}>
        Precios en ARS. IVA incluido. Cancelá cuando quieras. Todos los planes incluyen 7 días de prueba gratis.
      </p>
    </section>
  );
}
