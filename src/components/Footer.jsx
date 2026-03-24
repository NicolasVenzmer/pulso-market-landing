import React from "react";

export default function Footer() {
  return (
    <footer style={{ borderTop: "1px solid var(--border)", padding: "32px 24px" }}>
      <div className="footer-inner" style={{ maxWidth: 1080, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 24, height: 24, borderRadius: 6, background: "var(--gradient)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 800, fontSize: 11 }}>P</div>
          <span style={{ fontSize: 13, fontWeight: 600 }}>Pulso Market</span>
        </div>
        <div style={{ display: "flex", gap: 24 }}>
          {["Términos","Privacidad","Contacto"].map((l) => (
            <a key={l} href="#" style={{ fontSize: 12, color: "var(--text3)" }}>{l}</a>
          ))}
        </div>
        <div style={{ fontSize: 12, color: "var(--text3)" }}>{new Date().getFullYear()} Pulso Market</div>
      </div>
    </footer>
  );
}
