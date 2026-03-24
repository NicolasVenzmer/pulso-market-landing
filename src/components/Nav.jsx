import React, { useState, useEffect } from "react";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? "var(--bg2)" : "transparent",
      borderBottom: scrolled ? "1px solid var(--border)" : "none",
      backdropFilter: scrolled ? "blur(16px) saturate(180%)" : "none",
      WebkitBackdropFilter: scrolled ? "blur(16px) saturate(180%)" : "none",
      transition: "all 0.3s ease",
    }}>
      <div style={{ maxWidth: 1080, margin: "0 auto", padding: "14px 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 34, height: 34, borderRadius: 10,
            background: "var(--gradient)", display: "flex", alignItems: "center", justifyContent: "center",
            color: "#fff", fontWeight: 800, fontSize: 15, boxShadow: "var(--shadow-accent)",
          }}>P</div>
          <span style={{ fontSize: 17, fontWeight: 700, letterSpacing: "-0.3px" }}>Pulso Market</span>
        </div>
        <div style={{ display: "flex", gap: 32, alignItems: "center" }}>
          {[["#features","Funciones"],["#how","Cómo funciona"],["#pricing","Precios"],["#faq","FAQ"]].map(([h,l]) => (
            <a key={h} href={h} style={{ fontSize: 13, color: "var(--text2)", fontWeight: 500, transition: "color .2s" }}
              onMouseOver={(e) => e.target.style.color = "var(--accent)"}
              onMouseOut={(e) => e.target.style.color = "var(--text2)"}>{l}</a>
          ))}
          <a href="#pricing" style={{
            padding: "8px 20px", borderRadius: "var(--radius-full)", border: "none",
            background: "var(--gradient)", color: "#fff", fontSize: 13, fontWeight: 600,
            boxShadow: "var(--shadow-accent)", cursor: "pointer", transition: "transform .15s",
          }}
          onMouseOver={(e) => e.target.style.transform = "scale(1.03)"}
          onMouseOut={(e) => e.target.style.transform = "none"}>Empezar gratis</a>
        </div>
      </div>
    </nav>
  );
}
