import React, { useState } from "react";

export default function Hero() {
  const [email, setEmail] = useState("");

  return (
    <section style={{ position: "relative", overflow: "hidden", paddingTop: 140, paddingBottom: 80 }}>
      {/* Background blobs */}
      <div style={{ position: "absolute", top: -120, right: -80, width: 400, height: 400, borderRadius: "50%", background: "var(--accent)", opacity: 0.04, filter: "blur(80px)", animation: "pulse 6s ease-in-out infinite" }} />
      <div style={{ position: "absolute", bottom: -60, left: -100, width: 300, height: 300, borderRadius: "50%", background: "var(--teal)", opacity: 0.05, filter: "blur(60px)", animation: "pulse 8s ease-in-out infinite 2s" }} />

      <div style={{ maxWidth: 800, margin: "0 auto", padding: "0 24px", textAlign: "center", position: "relative" }}>
        {/* Badge */}
        <div className="animate-in" style={{
          display: "inline-flex", alignItems: "center", gap: 6,
          padding: "6px 16px", borderRadius: "var(--radius-full)",
          background: "var(--accent-bg)", color: "var(--accent)", fontSize: 13, fontWeight: 600, marginBottom: 24,
        }}>
          <span style={{ display: "inline-block", width: 6, height: 6, borderRadius: "50%", background: "var(--teal)", animation: "pulse 2s infinite" }} />
          15 categorías activas — Datos actualizados hoy
        </div>

        {/* Heading */}
        <h1 className="animate-in delay-1 hero-heading" style={{
          fontSize: 56, fontWeight: 800, lineHeight: 1.08, letterSpacing: -2,
          marginBottom: 20,
        }}>
          Detectá qué vender{" "}
          <span style={{ background: "var(--gradient)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            antes que todos
          </span>
        </h1>

        {/* Subtitle */}
        <p className="animate-in delay-2 hero-subtitle" style={{
          fontSize: 19, color: "var(--text2)", maxWidth: 540, margin: "0 auto 36px", lineHeight: 1.7,
        }}>
          Inteligencia de mercado para sellers de MercadoLibre.
          Analizá productos, detectá oportunidades y tomá decisiones con datos reales.
        </p>

        {/* CTA */}
        <div className="animate-in delay-3 hero-cta" style={{ display: "flex", gap: 10, justifyContent: "center", maxWidth: 440, margin: "0 auto" }}>
          <input
            type="email" placeholder="tu@email.com" value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              flex: 1, padding: "15px 20px", borderRadius: "var(--radius)",
              border: "1px solid var(--border)", background: "var(--bg2)",
              fontSize: 15, color: "var(--text)",
              boxShadow: "var(--shadow-sm)",
            }}
          />
          <button style={{
            padding: "15px 32px", borderRadius: "var(--radius)", border: "none",
            background: "var(--gradient)", color: "#fff", fontSize: 15, fontWeight: 700,
            cursor: "pointer", whiteSpace: "nowrap",
            boxShadow: "var(--shadow-accent)", transition: "transform .15s",
          }}
          onMouseOver={(e) => e.target.style.transform = "scale(1.03)"}
          onMouseOut={(e) => e.target.style.transform = "none"}>
            Probar gratis
          </button>
        </div>
        <p className="animate-in delay-4" style={{ fontSize: 13, color: "var(--text3)", marginTop: 14 }}>
          7 días gratis. Sin tarjeta. Cancelá cuando quieras.
        </p>
      </div>

      {/* Mock dashboard preview */}
      <div className="animate-in delay-4" style={{
        maxWidth: 900, margin: "60px auto 0", padding: "0 24px",
      }}>
        <div style={{
          background: "var(--bg2)", borderRadius: "var(--radius-xl)",
          border: "1px solid var(--border)", boxShadow: "var(--shadow-lg)",
          padding: 4, overflow: "hidden",
        }}>
          {/* Top bar */}
          <div style={{
            display: "flex", alignItems: "center", gap: 8, padding: "10px 16px",
            borderBottom: "1px solid var(--border)",
          }}>
            <div style={{ display: "flex", gap: 6 }}>
              {["#FF5F57","#FFBD2E","#28C840"].map((c) => (
                <div key={c} style={{ width: 10, height: 10, borderRadius: "50%", background: c, opacity: 0.8 }} />
              ))}
            </div>
            <div style={{ flex: 1, textAlign: "center", fontSize: 12, color: "var(--text3)" }}>app.pulsomarket.com</div>
          </div>
          {/* Content */}
          <div style={{ padding: 20 }}>
            {/* Stats row */}
            <div className="hero-dashboard-stats" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginBottom: 16 }}>
              {[["15","Categorías","#6C3AED"],["487","Productos","#0D9488"],["23","Oportunidades","#16A34A"],["8","Alertas","#EA580C"]].map(([v,l,c]) => (
                <div key={l} style={{ background: "var(--bg3)", borderRadius: 10, padding: "14px 16px" }}>
                  <div style={{ fontSize: 22, fontWeight: 800, color: c }}>{v}</div>
                  <div style={{ fontSize: 11, color: "var(--text3)" }}>{l}</div>
                </div>
              ))}
            </div>
            {/* Chart mock */}
            <div className="hero-dashboard-charts" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div style={{ background: "var(--bg3)", borderRadius: 10, padding: 16, height: 140 }}>
                <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 12 }}>Score por categoría</div>
                <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 80 }}>
                  {[65,45,72,38,55,80,42].map((h,i) => (
                    <div key={i} style={{ flex: 1, height: `${h}%`, background: `var(--accent)`, borderRadius: 4, opacity: 0.6 + (h/200), transition: "height .5s" }} />
                  ))}
                </div>
              </div>
              <div style={{ background: "var(--bg3)", borderRadius: 10, padding: 16, height: 140 }}>
                <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 12 }}>Top productos</div>
                {[["Freidora Gadnic 5.5L","62.4","$89.999"],["Aspiradora Xiaomi","58.1","$149.999"],["Monitor Samsung 27\"","51.7","$234.999"]].map(([t,s,p]) => (
                  <div key={t} style={{ display: "flex", justifyContent: "space-between", fontSize: 11, padding: "4px 0", borderBottom: "1px solid var(--border)" }}>
                    <span style={{ color: "var(--text2)" }}>{t}</span>
                    <div style={{ display: "flex", gap: 12 }}>
                      <span style={{ color: "var(--accent)", fontWeight: 700 }}>{s}</span>
                      <span style={{ color: "var(--text3)" }}>{p}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
