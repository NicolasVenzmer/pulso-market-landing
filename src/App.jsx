import { useState, useEffect, useRef } from "react";

const G = {
  purple: "#534AB7", purpleLight: "#EEEDFE", purpleDark: "#26215C",
  teal: "#1D9E75", tealLight: "#E1F5EE", tealDark: "#04342C",
  coral: "#D85A30", coralLight: "#FAECE7",
  amber: "#BA7517", amberLight: "#FAEEDA",
  dark: "#0F0E17", darkCard: "#1A1930",
  gray: "#A0A0B0", grayLight: "#2A2940",
  white: "#FFFFFE",
};

function AnimatedNumber({ target, duration = 2000, prefix = "", suffix = "" }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  const [started, setStarted] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setStarted(true); }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  useEffect(() => {
    if (!started) return;
    let start = 0; const step = target / (duration / 16);
    const id = setInterval(() => { start += step; if (start >= target) { setVal(target); clearInterval(id); } else setVal(Math.floor(start)); }, 16);
    return () => clearInterval(id);
  }, [started, target, duration]);
  return <span ref={ref}>{prefix}{val.toLocaleString("es-AR")}{suffix}</span>;
}

function FeatureCard({ icon, title, desc, color }) {
  const [hover, setHover] = useState(false);
  return (
    <div onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} style={{
      background: hover ? G.grayLight : G.darkCard, borderRadius: 16, padding: "32px 28px",
      border: `1px solid ${hover ? color : "rgba(255,255,255,0.06)"}`,
      transition: "all .3s", transform: hover ? "translateY(-4px)" : "none",
      cursor: "default", flex: "1 1 280px", minWidth: 260,
    }}>
      <div style={{ width: 48, height: 48, borderRadius: 12, background: `${color}20`,
        display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, marginBottom: 16 }}>{icon}</div>
      <h3 style={{ fontSize: 17, fontWeight: 600, color: G.white, margin: "0 0 8px" }}>{title}</h3>
      <p style={{ fontSize: 14, color: G.gray, lineHeight: 1.6, margin: 0 }}>{desc}</p>
    </div>
  );
}

function StepCard({ num, title, desc }) {
  return (
    <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
      <div style={{
        width: 40, height: 40, borderRadius: 20, background: `${G.purple}30`, color: G.purple,
        display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 16, flexShrink: 0,
      }}>{num}</div>
      <div>
        <h4 style={{ fontSize: 15, fontWeight: 600, color: G.white, margin: "0 0 4px" }}>{title}</h4>
        <p style={{ fontSize: 13, color: G.gray, margin: 0, lineHeight: 1.6 }}>{desc}</p>
      </div>
    </div>
  );
}

function PricingCard({ plan, price, period, features, highlight, cta }) {
  const [hover, setHover] = useState(false);
  return (
    <div onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} style={{
      background: highlight ? `linear-gradient(135deg, ${G.purpleDark}, ${G.darkCard})` : G.darkCard,
      borderRadius: 20, padding: "36px 28px", flex: "1 1 280px", minWidth: 260, position: "relative",
      border: `${highlight ? 2 : 1}px solid ${highlight ? G.purple : "rgba(255,255,255,0.06)"}`,
      transition: "all .3s", transform: hover ? "translateY(-4px)" : "none",
    }}>
      {highlight && <div style={{
        position: "absolute", top: -12, left: "50%", transform: "translateX(-50%)",
        background: G.purple, color: "#fff", fontSize: 11, fontWeight: 600, padding: "3px 14px",
        borderRadius: 20, letterSpacing: 0.5
      }}>POPULAR</div>}
      <h3 style={{ fontSize: 18, fontWeight: 600, color: G.white, margin: "0 0 4px" }}>{plan}</h3>
      <div style={{ marginBottom: 20 }}>
        <span style={{ fontSize: 36, fontWeight: 700, color: G.white }}>{price}</span>
        <span style={{ fontSize: 14, color: G.gray, marginLeft: 4 }}>{period}</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 28 }}>
        {features.map((f, i) => (
          <div key={i} style={{ display: "flex", gap: 8, alignItems: "center", fontSize: 13, color: G.gray }}>
            <span style={{ color: G.teal, fontSize: 14 }}>✓</span> {f}
          </div>
        ))}
      </div>
      <button style={{
        width: "100%", padding: "12px 0", borderRadius: 10, border: "none", cursor: "pointer",
        background: highlight ? G.purple : "rgba(255,255,255,0.08)", color: G.white,
        fontSize: 14, fontWeight: 600, transition: "all .2s",
      }}>{cta}</button>
    </div>
  );
}

function TestimonialCard({ quote, name, role }) {
  return (
    <div style={{
      background: G.darkCard, borderRadius: 16, padding: "24px 24px", flex: "1 1 280px", minWidth: 260,
      border: "1px solid rgba(255,255,255,0.06)",
    }}>
      <p style={{ fontSize: 14, color: "#ccc", lineHeight: 1.7, margin: "0 0 16px", fontStyle: "italic" }}>"{quote}"</p>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ width: 36, height: 36, borderRadius: 18, background: `${G.purple}30`, display: "flex", alignItems: "center", justifyContent: "center", color: G.purple, fontWeight: 700, fontSize: 14 }}>
          {name[0]}
        </div>
        <div>
          <div style={{ fontSize: 13, fontWeight: 600, color: G.white }}>{name}</div>
          <div style={{ fontSize: 11, color: G.gray }}>{role}</div>
        </div>
      </div>
    </div>
  );
}

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div onClick={() => setOpen(!open)} style={{
      borderBottom: "1px solid rgba(255,255,255,0.06)", padding: "18px 0", cursor: "pointer",
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 15, fontWeight: 500, color: G.white }}>{q}</span>
        <span style={{ color: G.gray, fontSize: 18, transition: "transform .2s", transform: open ? "rotate(45deg)" : "none" }}>+</span>
      </div>
      {open && <p style={{ fontSize: 13, color: G.gray, lineHeight: 1.7, margin: "10px 0 0", paddingRight: 24 }}>{a}</p>}
    </div>
  );
}

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const el = document.querySelector('[data-scroll-container]');
    if (!el) return;
    const h = () => { setScrolled(el.scrollTop > 40); setMenuOpen(false); };
    el.addEventListener("scroll", h);
    return () => el.removeEventListener("scroll", h);
  }, []);

  const Section = ({ children, style, id }) => (
    <section id={id} style={{ maxWidth: 1060, margin: "0 auto", padding: "0 24px", ...style }}>{children}</section>
  );

  return (
    <div data-scroll-container style={{ background: G.dark, color: G.white, fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif', minHeight: "100vh", overflowY: "auto", overflowX: "hidden" }}>

      {/* ── NAV ── */}
      <nav style={{
        position: "sticky", top: 0, zIndex: 100, padding: "14px 24px",
        background: (scrolled || menuOpen) ? "rgba(15,14,23,0.95)" : "transparent",
        backdropFilter: (scrolled || menuOpen) ? "blur(16px)" : "none",
        borderBottom: (scrolled || menuOpen) ? "1px solid rgba(255,255,255,0.06)" : "none",
        transition: "all .3s",
      }}>
        <div style={{ maxWidth: 1060, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: `linear-gradient(135deg, ${G.purple}, ${G.teal})`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 15, color: "#fff" }}>P</div>
            <span style={{ fontSize: 17, fontWeight: 700, letterSpacing: -0.3 }}>Pulso Market</span>
          </div>
          {/* Desktop links */}
          <div className="app-nav-links" style={{ display: "flex", gap: 28, alignItems: "center" }}>
            <a href="#features" style={{ color: G.gray, textDecoration: "none", fontSize: 13, fontWeight: 500 }}>Funciones</a>
            <a href="#pricing" style={{ color: G.gray, textDecoration: "none", fontSize: 13, fontWeight: 500 }}>Precios</a>
            <a href="#faq" style={{ color: G.gray, textDecoration: "none", fontSize: 13, fontWeight: 500 }}>FAQ</a>
            <button style={{ padding: "8px 20px", borderRadius: 8, border: "none", background: G.purple, color: "#fff", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>Empezar gratis</button>
          </div>
          {/* Mobile hamburger */}
          <button className="app-nav-hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu" style={{ display: "none", background: "none", border: "none", cursor: "pointer", padding: 4, color: G.white }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {menuOpen
                ? <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>
                : <><line x1="3" y1="7" x2="21" y2="7"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="17" x2="21" y2="17"/></>
              }
            </svg>
          </button>
        </div>
        {/* Mobile menu */}
        {menuOpen && (
          <div className="app-mobile-menu" style={{ display: "flex", flexDirection: "column", padding: "8px 0", marginTop: 8, borderTop: "1px solid rgba(255,255,255,0.06)" }}>
            {[["#features","Funciones"],["#pricing","Precios"],["#faq","FAQ"]].map(([h,l]) => (
              <a key={h} href={h} onClick={() => setMenuOpen(false)} style={{ padding: "14px 8px", fontSize: 15, color: G.gray, textDecoration: "none", fontWeight: 500 }}>{l}</a>
            ))}
            <button onClick={() => setMenuOpen(false)} style={{ margin: "8px 8px 4px", padding: "12px 0", borderRadius: 8, border: "none", background: G.purple, color: "#fff", fontSize: 14, fontWeight: 600, cursor: "pointer" }}>Empezar gratis</button>
          </div>
        )}
      </nav>

      {/* ── HERO ── */}
      <Section style={{ paddingTop: 80, paddingBottom: 80, textAlign: "center", position: "relative" }}>
        <div style={{
          position: "absolute", top: -60, left: "50%", transform: "translateX(-50%)",
          width: 600, height: 600, borderRadius: "50%",
          background: `radial-gradient(circle, ${G.purple}15 0%, transparent 70%)`,
          pointerEvents: "none",
        }} />
        <div style={{
          display: "inline-block", padding: "6px 16px", borderRadius: 20, fontSize: 12, fontWeight: 500,
          background: `${G.purple}18`, color: G.purple, border: `1px solid ${G.purple}30`, marginBottom: 20,
        }}>Inteligencia de mercado para sellers de MercadoLibre</div>
        <h1 style={{
          fontSize: "clamp(36px, 5vw, 56px)", fontWeight: 800, lineHeight: 1.1,
          margin: "0 0 20px", letterSpacing: -1.5,
          background: `linear-gradient(135deg, ${G.white} 40%, ${G.purple})`,
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
        }}>
          El pulso de<br />lo que se vende
        </h1>
        <p style={{ fontSize: 18, color: G.gray, maxWidth: 540, margin: "0 auto 36px", lineHeight: 1.6 }}>
          Detectá productos ganadores, analizá la competencia y encontrá oportunidades antes que todos. Data real de MercadoLibre, actualizada cada día.
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <button style={{
            padding: "14px 32px", borderRadius: 10, border: "none", cursor: "pointer",
            background: `linear-gradient(135deg, ${G.purple}, #7B6FE0)`, color: "#fff",
            fontSize: 15, fontWeight: 600, boxShadow: `0 4px 24px ${G.purple}40`,
          }}>Probalo gratis 7 días</button>
          <button style={{
            padding: "14px 32px", borderRadius: 10, cursor: "pointer",
            background: "rgba(255,255,255,0.05)", color: G.white,
            fontSize: 15, fontWeight: 500, border: "1px solid rgba(255,255,255,0.12)",
          }}>Ver demo</button>
        </div>

        {/* Stats bar */}
        <div style={{
          display: "flex", justifyContent: "center", gap: 48, marginTop: 60, flexWrap: "wrap",
        }}>
          {[
            { val: 15000, suffix: "+", label: "Productos trackeados" },
            { val: 7, suffix: "", label: "Categorías de electrónica" },
            { val: 24, suffix: "hs", label: "Actualización de datos" },
            { val: 500, suffix: "+", label: "Sellers usan Pulso" },
          ].map((s, i) => (
            <div key={i} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 28, fontWeight: 700, color: G.white }}>
                <AnimatedNumber target={s.val} suffix={s.suffix} />
              </div>
              <div style={{ fontSize: 12, color: G.gray, marginTop: 2 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </Section>

      {/* ── DASHBOARD PREVIEW ── */}
      <Section style={{ paddingBottom: 80 }}>
        <div style={{
          borderRadius: 16, overflow: "hidden",
          border: "1px solid rgba(255,255,255,0.08)",
          background: G.darkCard, padding: 3,
          boxShadow: `0 20px 60px rgba(0,0,0,0.5), 0 0 80px ${G.purple}10`,
        }}>
          <div style={{ background: "#13121f", borderRadius: 14, padding: "16px 20px" }}>
            <div style={{ display: "flex", gap: 6, marginBottom: 14 }}>
              <div style={{ width: 10, height: 10, borderRadius: 5, background: "#ff5f57" }} />
              <div style={{ width: 10, height: 10, borderRadius: 5, background: "#febc2e" }} />
              <div style={{ width: 10, height: 10, borderRadius: 5, background: "#28c840" }} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 10, marginBottom: 14 }}>
              {[
                { l: "Score promedio", v: "47.3", c: G.purple },
                { l: "Oportunidades", v: "23", c: G.teal },
                { l: "Alertas activas", v: "8", c: G.coral },
                { l: "Productos hoy", v: "1,847", c: G.amber },
              ].map((s, i) => (
                <div key={i} style={{ background: "rgba(255,255,255,0.03)", borderRadius: 10, padding: "12px 14px" }}>
                  <div style={{ fontSize: 10, color: G.gray, marginBottom: 4 }}>{s.l}</div>
                  <div style={{ fontSize: 20, fontWeight: 700, color: s.c }}>{s.v}</div>
                </div>
              ))}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 10 }}>
              <div style={{ background: "rgba(255,255,255,0.03)", borderRadius: 10, padding: 14, height: 140 }}>
                <div style={{ fontSize: 11, color: G.gray, marginBottom: 10 }}>Score por categoría</div>
                <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 100 }}>
                  {[65, 48, 72, 55, 40, 60, 52].map((h, i) => (
                    <div key={i} style={{ flex: 1, background: `linear-gradient(to top, ${G.purple}90, ${G.purple}30)`, height: `${h}%`, borderRadius: "4px 4px 0 0", transition: "height .5s" }} />
                  ))}
                </div>
              </div>
              <div style={{ background: "rgba(255,255,255,0.03)", borderRadius: 10, padding: 14, height: 140 }}>
                <div style={{ fontSize: 11, color: G.gray, marginBottom: 10 }}>Top oportunidad</div>
                {[
                  { t: "Freidora Gadnic 5.5L", s: 62.4, c: G.teal },
                  { t: "Auricular Xiaomi Buds", s: 58.1, c: G.teal },
                  { t: "Teclado Redragon K552", s: 51.7, c: G.amber },
                ].map((p, i) => (
                  <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 0", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                    <span style={{ fontSize: 10, color: "#ccc", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: 130 }}>{p.t}</span>
                    <span style={{ fontSize: 11, fontWeight: 700, color: p.c }}>{p.s}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* ── FEATURES ── */}
      <Section id="features" style={{ paddingBottom: 80 }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <h2 style={{ fontSize: 32, fontWeight: 700, margin: "0 0 12px", letterSpacing: -0.5 }}>Todo lo que necesitás para vender mejor</h2>
          <p style={{ fontSize: 15, color: G.gray, maxWidth: 480, margin: "0 auto" }}>Data real, no intuición. Pulso Market analiza miles de productos cada día para que tomes mejores decisiones.</p>
        </div>
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          <FeatureCard icon="📊" title="Score de oportunidad" desc="Algoritmo que combina demanda, calidad, competencia y logística para darte un número claro: ¿vale la pena vender este producto?" color={G.purple} />
          <FeatureCard icon="⚡" title="Alertas en tiempo real" desc="Detectamos picos de ventas, productos virales y caídas de rating antes que tu competencia reaccione." color={G.coral} />
          <FeatureCard icon="💬" title="Análisis de reviews" desc="Sabé qué se quejan los compradores. Si el líder tiene 'ruido' como queja top, ahí tenés tu ventaja competitiva." color={G.teal} />
          <FeatureCard icon="📈" title="Velocidad de ventas" desc="No solo cuánto se vendió, sino qué tan rápido. Detectá tendencias aceleradas y entrá al momento justo." color={G.amber} />
          <FeatureCard icon="🏷️" title="Tracking de precios" desc="Histórico de precios diario. Sabé cuándo bajan, cuándo suben, y dónde posicionar el tuyo." color="#D4537E" />
          <FeatureCard icon="🎯" title="Detector de nichos" desc="Encontrá categorías con alta demanda y poca competencia. El sweet spot para sellers nuevos y experimentados." color="#378ADD" />
        </div>
      </Section>

      {/* ── HOW IT WORKS ── */}
      <Section style={{ paddingBottom: 80 }}>
        <div className="how-section-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
          <div>
            <h2 style={{ fontSize: 28, fontWeight: 700, margin: "0 0 12px", letterSpacing: -0.5 }}>Cómo funciona</h2>
            <p style={{ fontSize: 14, color: G.gray, margin: "0 0 32px", lineHeight: 1.6 }}>En 3 pasos pasás de "¿qué vendo?" a "esto es lo que tengo que vender".</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              <StepCard num="1" title="Elegí tus categorías" desc="Seleccioná los nichos que te interesan: electrónica, hogar, deportes — vos decidís qué monitorear." />
              <StepCard num="2" title="Pulso analiza todo" desc="Cada día escaneamos bestsellers, reviews, precios y velocidad de ventas. El algoritmo calcula scores de oportunidad." />
              <StepCard num="3" title="Tomá acción con data" desc="Recibí tu reporte con los top productos, oportunidades detectadas y alertas. Sabé exactamente qué comprar y a qué precio vender." />
            </div>
          </div>
          <div style={{
            background: G.darkCard, borderRadius: 16, padding: 28,
            border: "1px solid rgba(255,255,255,0.06)",
          }}>
            <div style={{ fontSize: 12, color: G.gray, marginBottom: 16, fontWeight: 500 }}>Reporte diario — Freidoras de aire</div>
            {[
              { t: "Gadnic 5.5L Digital", p: "$89.999", v: "↑ 340/día", s: 62.4, sc: G.teal },
              { t: "Philips XL 6.2L", p: "$249.999", v: "→ 85/día", s: 58.1, sc: G.teal },
              { t: "Yelmo FR3030", p: "$54.999", v: "↑ 120/día", s: 45.3, sc: G.amber },
              { t: "Atma CE3320", p: "$67.999", v: "→ 60/día", s: 38.7, sc: G.amber },
              { t: "Midea 3.8L", p: "$42.999", v: "↓ 25/día", s: 22.1, sc: G.gray },
            ].map((p, i) => (
              <div key={i} className="report-row" style={{
                display: "grid", gridTemplateColumns: "1fr auto auto auto", gap: 12, alignItems: "center",
                padding: "10px 0", borderBottom: "1px solid rgba(255,255,255,0.04)",
              }}>
                <div style={{ fontSize: 13, color: "#ddd", fontWeight: 500 }}>{p.t}</div>
                <div style={{ fontSize: 12, color: G.gray }}>{p.p}</div>
                <div style={{ fontSize: 11, color: p.v.includes("↑") ? G.teal : p.v.includes("↓") ? G.coral : G.gray }}>{p.v}</div>
                <div style={{
                  padding: "2px 10px", borderRadius: 6, fontSize: 12, fontWeight: 700, color: p.sc,
                  background: `${p.sc}18`,
                }}>{p.s}</div>
              </div>
            ))}
            <div style={{ marginTop: 16, padding: "12px 14px", borderRadius: 10, background: `${G.teal}10`, border: `1px solid ${G.teal}25` }}>
              <div style={{ fontSize: 11, color: G.teal, fontWeight: 600, marginBottom: 4 }}>Insight detectado</div>
              <div style={{ fontSize: 12, color: "#ccc", lineHeight: 1.5 }}>22% de reviews de Gadnic mencionan "ruido". Oportunidad para competir con un modelo silencioso en el rango $60-80k.</div>
            </div>
          </div>
        </div>
      </Section>

      {/* ── TESTIMONIALS ── */}
      <Section style={{ paddingBottom: 80 }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <h2 style={{ fontSize: 28, fontWeight: 700, margin: "0 0 8px", letterSpacing: -0.5 }}>Lo que dicen nuestros sellers</h2>
          <p style={{ fontSize: 14, color: G.gray }}>Sellers reales usando Pulso Market todos los días</p>
        </div>
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          <TestimonialCard quote="Encontré un nicho de accesorios de streaming que no tenía en el radar. En 2 meses ya facturo 3M mensuales con esos productos." name="Martín L." role="Seller desde 2021 — MercadoLíder" />
          <TestimonialCard quote="Las alertas de reviews negativas son oro. Vi que el top en aspiradoras tenía quejas de batería y entré con un modelo mejor. Les saqué el 30% del mercado." name="Carolina R." role="Tienda de electro — 15k ventas/mes" />
          <TestimonialCard quote="Antes compraba stock por intuición. Ahora tengo data de velocidad de ventas real y dejé de quedarme con productos que no rotan." name="Diego F." role="Importador — Shenzhen a MLA" />
        </div>
      </Section>

      {/* ── PRICING ── */}
      <Section id="pricing" style={{ paddingBottom: 80 }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <h2 style={{ fontSize: 32, fontWeight: 700, margin: "0 0 12px", letterSpacing: -0.5 }}>Planes simples, sin letra chica</h2>
          <p style={{ fontSize: 15, color: G.gray }}>Empezá gratis, escalá cuando quieras.</p>
        </div>
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap", justifyContent: "center" }}>
          <PricingCard plan="Starter" price="Gratis" period="" features={[
            "3 categorías", "Top 10 productos por categoría", "Actualización cada 48hs",
            "Score de oportunidad", "7 días de histórico",
          ]} cta="Empezar gratis" />
          <PricingCard plan="Pro" price="$14.999" period="/mes" highlight features={[
            "15 categorías", "Top 50 productos por categoría", "Actualización diaria",
            "Análisis de reviews", "Alertas por email y Telegram",
            "30 días de histórico", "API access",
          ]} cta="Probar 7 días gratis" />
          <PricingCard plan="Business" price="$39.999" period="/mes" features={[
            "Categorías ilimitadas", "Todos los productos", "Actualización cada 12hs",
            "Análisis de reviews con IA", "Alertas en tiempo real",
            "90 días de histórico", "API access + webhooks", "Soporte prioritario",
          ]} cta="Contactar ventas" />
        </div>
        <p style={{ textAlign: "center", fontSize: 12, color: G.gray, marginTop: 20 }}>Precios en ARS. Todos los planes incluyen 7 días de prueba gratis. Cancelá cuando quieras.</p>
      </Section>

      {/* ── FAQ ── */}
      <Section id="faq" style={{ paddingBottom: 80, maxWidth: 700 }}>
        <h2 style={{ fontSize: 28, fontWeight: 700, margin: "0 0 32px", textAlign: "center", letterSpacing: -0.5 }}>Preguntas frecuentes</h2>
        <FaqItem q="¿De dónde sale la data?" a="Directamente de la API oficial de MercadoLibre. Analizamos bestsellers, reviews, precios e historial de ventas de forma 100% legítima. No hacemos scraping." />
        <FaqItem q="¿Cada cuánto se actualizan los datos?" a="Depende del plan. El plan Starter actualiza cada 48hs, Pro diariamente, y Business cada 12 horas. Los datos de tendencias se actualizan en tiempo real." />
        <FaqItem q="¿Puedo agregar categorías custom?" a="Sí. En los planes Pro y Business podés agregar cualquier categoría de MercadoLibre Argentina. Si no encontrás la que necesitás, nuestro soporte te ayuda a configurarla." />
        <FaqItem q="¿Cómo funciona el score de oportunidad?" a="Es un algoritmo que normaliza demanda (ventas), calidad (rating), competencia (cantidad de publicaciones) y logística (MercadoLibre Full). Un score alto = producto con buena venta, buen rating y competencia manejable." />
        <FaqItem q="¿MercadoLibre puede bloquear mi cuenta por usar esto?" a="No. Usamos la API oficial con autenticación OAuth estándar. Es lo mismo que usan las herramientas oficiales del marketplace. Tu cuenta está 100% segura." />
        <FaqItem q="¿Puedo cancelar en cualquier momento?" a="Sí. Sin permanencia, sin penalidad. Cancelás desde tu panel y no se te cobra más." />
      </Section>

      {/* ── FINAL CTA ── */}
      <Section style={{ paddingBottom: 100 }}>
        <div style={{
          borderRadius: 24, padding: "60px 40px", textAlign: "center",
          background: `linear-gradient(135deg, ${G.purpleDark}, #1a1040)`,
          border: `1px solid ${G.purple}30`, position: "relative", overflow: "hidden",
        }}>
          <div style={{
            position: "absolute", top: -40, right: -40, width: 200, height: 200, borderRadius: "50%",
            background: `${G.purple}15`, pointerEvents: "none",
          }} />
          <h2 style={{ fontSize: 30, fontWeight: 700, margin: "0 0 12px", letterSpacing: -0.5 }}>Dejá de adivinar qué vender</h2>
          <p style={{ fontSize: 16, color: G.gray, maxWidth: 460, margin: "0 auto 28px", lineHeight: 1.6 }}>Unite a los sellers que ya usan data real para tomar decisiones. 7 días gratis, sin tarjeta.</p>
          <button style={{
            padding: "14px 36px", borderRadius: 10, border: "none", cursor: "pointer",
            background: `linear-gradient(135deg, ${G.purple}, #7B6FE0)`, color: "#fff",
            fontSize: 15, fontWeight: 600, boxShadow: `0 4px 24px ${G.purple}40`,
          }}>Empezar ahora — es gratis</button>
        </div>
      </Section>

      {/* ── FOOTER ── */}
      <footer style={{ borderTop: "1px solid rgba(255,255,255,0.06)", padding: "32px 24px" }}>
        <div style={{ maxWidth: 1060, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 24, height: 24, borderRadius: 6, background: `linear-gradient(135deg, ${G.purple}, ${G.teal})`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 11, color: "#fff" }}>P</div>
            <span style={{ fontSize: 14, fontWeight: 600 }}>Pulso Market</span>
          </div>
          <div style={{ display: "flex", gap: 24 }}>
            <a href="#" style={{ color: G.gray, textDecoration: "none", fontSize: 12 }}>Términos</a>
            <a href="#" style={{ color: G.gray, textDecoration: "none", fontSize: 12 }}>Privacidad</a>
            <a href="#" style={{ color: G.gray, textDecoration: "none", fontSize: 12 }}>Contacto</a>
          </div>
          <span style={{ fontSize: 11, color: G.gray }}>© 2026 Pulso Market. Todos los derechos reservados.</span>
        </div>
      </footer>
    </div>
  );
}
