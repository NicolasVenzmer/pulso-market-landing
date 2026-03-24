import React, { useState } from "react";

export default function CTA() {
  const [email, setEmail] = useState("");
  return (
    <section style={{ maxWidth: 700, margin: "0 auto", padding: "80px 24px", textAlign: "center" }}>
      <h2 style={{ fontSize: 32, fontWeight: 800, letterSpacing: -0.5, marginBottom: 10 }}>Empezá a vender con datos</h2>
      <p style={{ fontSize: 16, color: "var(--text2)", marginBottom: 28 }}>7 días gratis. Configurá en 5 minutos. Sin tarjeta.</p>
      <div className="cta-form" style={{ display: "flex", gap: 10, justifyContent: "center", maxWidth: 420, margin: "0 auto" }}>
        <input type="email" placeholder="tu@email.com" value={email} onChange={(e) => setEmail(e.target.value)} style={{
          flex: 1, padding: "15px 20px", borderRadius: "var(--radius)",
          border: "1px solid var(--border)", background: "var(--bg2)", fontSize: 15, color: "var(--text)",
        }} />
        <button style={{
          padding: "15px 32px", borderRadius: "var(--radius)", border: "none",
          background: "var(--gradient)", color: "#fff", fontSize: 15, fontWeight: 700,
          cursor: "pointer", boxShadow: "var(--shadow-accent)",
        }}>Crear cuenta</button>
      </div>
    </section>
  );
}
