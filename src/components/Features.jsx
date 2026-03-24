import React from "react";

function Card({ icon, title, desc, color }) {
  return (
    <div style={{
      background: "var(--bg2)", border: "1px solid var(--border)",
      borderRadius: "var(--radius-lg)", padding: 28, transition: "all .25s",
      cursor: "default",
    }}
    onMouseOver={(e) => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "var(--shadow-lg)"; }}
    onMouseOut={(e) => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}>
      <div style={{
        width: 44, height: 44, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 22, marginBottom: 16, background: color || "var(--accent-bg)",
      }}>{icon}</div>
      <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 8, letterSpacing: -0.3 }}>{title}</div>
      <div style={{ fontSize: 14, color: "var(--text2)", lineHeight: 1.7 }}>{desc}</div>
    </div>
  );
}

export default function Features() {
  return (
    <section id="features" style={{ maxWidth: 1080, margin: "0 auto", padding: "80px 24px" }}>
      <div style={{ textAlign: "center", marginBottom: 52 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: "var(--accent)", textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 8 }}>Funciones</div>
        <h2 className="section-title" style={{ fontSize: 36, fontWeight: 800, letterSpacing: -1 }}>Todo para vender mejor</h2>
        <p style={{ fontSize: 16, color: "var(--text2)", marginTop: 10, maxWidth: 480, margin: "10px auto 0" }}>
          Datos reales de MercadoLibre procesados con algoritmos propios
        </p>
      </div>
      <div className="features-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
        <Card icon="📊" title="Score de oportunidad" desc="Algoritmo que cruza ventas, rating, competencia y fulfillment. Un número claro: ¿vale la pena vender esto?" color="var(--accent-bg)" />
        <Card icon="⚡" title="Alertas de velocidad" desc="Detectamos cuándo un producto explota en ventas. Enteráte antes que tu competencia." color="var(--coral-bg)" />
        <Card icon="💬" title="Análisis de reviews" desc="Sabé de qué se quejan los compradores. Si el líder tiene quejas, vos podés vender algo mejor." color="var(--teal-bg)" />
        <Card icon="🏆" title="Rankings diarios" desc="Top productos por categoría actualizados cada 24h con datos reales de bestsellers." color="#FEF3C7" />
        <Card icon="📈" title="Histórico de precios" desc="Seguí cómo cambian precios, ventas y ratings día a día. Detectá tendencias y estacionalidad." color="var(--accent-bg)" />
        <Card icon="🎯" title="Filtro de oportunidades" desc="Productos con buenas ventas, buen rating y poca competencia. Tu lista curada de qué vender." color="var(--teal-bg)" />
      </div>
    </section>
  );
}
