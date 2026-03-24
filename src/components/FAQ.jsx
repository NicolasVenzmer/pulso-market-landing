import React, { useState } from "react";

const FAQS = [
  { q: "¿De dónde salen los datos?", a: "Directamente de la API oficial de MercadoLibre. Usamos endpoints de bestsellers, items y reviews. Los datos se actualizan todos los días a las 6:00 AM." },
  { q: "¿Necesito una cuenta de MercadoLibre?", a: "No. Pulso Market funciona de forma independiente. Vos solo ves los datos analizados en el dashboard, no necesitás vincular tu cuenta de ML." },
  { q: "¿Cómo se calcula el score de oportunidad?", a: "Es un algoritmo que normaliza y pondera: volumen de ventas (40%), rating del producto (25%), nivel de competencia (-20%), fulfillment (10%) y volumen de reviews (5%). El resultado es un número de 0 a 100." },
  { q: "¿Puedo agregar categorías personalizadas?", a: "Con el plan Agency podés agregar cualquier categoría de MercadoLibre. En Pro tenés las 15 categorías más populares de electrónica y tech." },
  { q: "¿Hay algún contrato o compromiso?", a: "No. Todos los planes son mensuales sin compromiso. Podés cancelar cuando quieras desde tu panel." },
  { q: "¿Puedo exportar los datos?", a: "Sí. Los planes Pro y Agency incluyen exportación a CSV y acceso a la API para integrar los datos donde necesites." },
];

function Item({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom: "1px solid var(--border)" }}>
      <button onClick={() => setOpen(!open)} style={{
        width: "100%", padding: "20px 0", display: "flex", justifyContent: "space-between", alignItems: "center",
        background: "none", border: "none", cursor: "pointer", fontSize: 15, fontWeight: 600,
        color: "var(--text)", textAlign: "left",
      }}>
        {q}
        <span style={{ fontSize: 20, color: "var(--text3)", transform: open ? "rotate(45deg)" : "none", transition: "transform .2s" }}>+</span>
      </button>
      {open && <div style={{ paddingBottom: 20, fontSize: 14, color: "var(--text2)", lineHeight: 1.7 }}>{a}</div>}
    </div>
  );
}

export default function FAQ() {
  return (
    <section id="faq" style={{ background: "var(--bg2)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
      <div style={{ maxWidth: 680, margin: "0 auto", padding: "80px 24px" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: "var(--accent)", textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 8 }}>FAQ</div>
          <h2 className="section-title" style={{ fontSize: 36, fontWeight: 800, letterSpacing: -1 }}>Preguntas frecuentes</h2>
        </div>
        {FAQS.map((f) => <Item key={f.q} q={f.q} a={f.a} />)}
      </div>
    </section>
  );
}
