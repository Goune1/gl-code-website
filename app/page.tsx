import Image from "next/image";

const GITHUB = "https://github.com/Goune1/GL-Code/";
const RELEASES = "https://github.com/Goune1/GL-Code/releases";

const year = new Date().getFullYear();

const stackItems = ["Electron 33", "React 19", "TypeScript", "better-sqlite3", "ssh2", "electron-vite"];

const SvgProps = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };

const features = [
  {
    span: "span 2",
    title: "Chat en streaming",
    desc: "OpenClaw et Claude Code dans la même interface, réponses en streaming token par token.",
    icon: <svg {...SvgProps}><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>,
  },
  {
    span: "span 1",
    title: "Tunnel SSH automatique",
    desc: "Monté et géré par l'app vers ton VPS. Aucune commande manuelle.",
    icon: <svg {...SvgProps}><polyline points="4 17 10 11 4 5" /><line x1="12" y1="19" x2="20" y2="19" /></svg>,
  },
  {
    span: "span 1",
    title: "Persistance locale",
    desc: "Toutes tes conversations stockées en SQLite, sur ta machine.",
    icon: <svg {...SvgProps}><ellipse cx="12" cy="5" rx="9" ry="3" /><path d="M3 5v14a9 3 0 0 0 18 0V5" /><path d="M3 12a9 3 0 0 0 18 0" /></svg>,
  },
  {
    span: "span 2",
    title: "Intégration Git",
    desc: "Status, diff, commit, push et création de PR GitHub, sans quitter le client.",
    icon: <svg {...SvgProps}><circle cx="6" cy="6" r="3" /><circle cx="6" cy="18" r="3" /><circle cx="18" cy="9" r="3" /><path d="M18 12a9 9 0 0 1-9 9" /><line x1="6" y1="9" x2="6" y2="15" /></svg>,
  },
  {
    span: "span 2",
    title: "Explorateur de fichiers",
    desc: "Arborescence et prévisualisation rattachées à chaque projet.",
    icon: <svg {...SvgProps}><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" /></svg>,
  },
  {
    span: "span 1",
    title: "Discord Rich Presence",
    desc: "Affiche ton activité en cours directement sur ton profil Discord.",
    icon: <svg {...SvgProps}><circle cx="9" cy="12" r="1" /><circle cx="15" cy="12" r="1" /><path d="M7.5 7.2A16 16 0 0 1 12 6.5a16 16 0 0 1 4.5.7l1.8 7.3a13 13 0 0 1-3 1.5l-.8-1.6" /><path d="M6.3 16a13 13 0 0 0 3 1.5l.8-1.6" /></svg>,
  },
];

const mono = "var(--font-geist-mono), monospace";
const sans = "var(--font-geist-sans), -apple-system, BlinkMacSystemFont, sans-serif";

export default function Home() {
  return (
    <div style={{ background: "#0A0A0A", color: "#EDEDED", fontFamily: sans, minHeight: "100vh", WebkitFontSmoothing: "antialiased", overflowX: "hidden", position: "relative" }}>

      {/* NAV */}
      <nav style={{ position: "sticky", top: 0, zIndex: 50, backdropFilter: "saturate(140%) blur(12px)", WebkitBackdropFilter: "saturate(140%) blur(12px)", background: "rgba(10,10,10,0.72)", borderBottom: "1px solid #1A1A1A" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px", height: 60, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <a href="#top" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none", color: "#FAFAFA" }}>
            <Image src="/gl-code-logo-1024.png" alt="GL Code" width={26} height={26} style={{ borderRadius: 7 }} />
            <span style={{ fontWeight: 600, fontSize: 15, letterSpacing: "-0.01em" }}>GL Code</span>
          </a>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <a href={GITHUB} target="_blank" rel="noopener" className="glc-nav-link" style={{ display: "inline-flex", alignItems: "center", gap: 7, height: 34, padding: "0 13px", borderRadius: 8, color: "#C9C9C9", textDecoration: "none", fontSize: 13.5, fontWeight: 500, transition: "background 160ms,color 160ms" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.37.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58v-2.03c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.25 2.87.12 3.17.77.84 1.23 1.91 1.23 3.22 0 4.61-2.8 5.62-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58A12.01 12.01 0 0 0 24 12.5C24 5.87 18.63.5 12 .5z" /></svg>
              GitHub
            </a>
            <a href={RELEASES} target="_blank" rel="noopener" className="glc-nav-btn" style={{ display: "inline-flex", alignItems: "center", gap: 7, height: 34, padding: "0 15px", borderRadius: 8, background: "#F5A623", color: "#0A0A0A", textDecoration: "none", fontSize: 13.5, fontWeight: 600, transition: "background 160ms,transform 160ms" }}>
              Télécharger
            </a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <header id="top" style={{ position: "relative", padding: "128px 24px 40px", overflow: "hidden" }}>
        {/* grid bg */}
        <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(#141414 1px,transparent 1px),linear-gradient(90deg,#141414 1px,transparent 1px)", backgroundSize: "54px 54px", maskImage: "radial-gradient(ellipse 80% 60% at 50% 0%,#000 30%,transparent 75%)", WebkitMaskImage: "radial-gradient(ellipse 80% 60% at 50% 0%,#000 30%,transparent 75%)", opacity: 0.6, pointerEvents: "none" }} />
        {/* amber glow */}
        <div style={{ position: "absolute", top: "-10%", left: "50%", transform: "translateX(-50%)", width: 760, height: 480, background: "radial-gradient(ellipse at center,rgba(245,166,35,0.10),transparent 65%)", pointerEvents: "none" }} />

        <div style={{ maxWidth: 1100, margin: "0 auto", position: "relative", textAlign: "center" }}>
          <h1 style={{ fontSize: "clamp(34px,6vw,62px)", lineHeight: 1.04, letterSpacing: "-0.03em", fontWeight: 600, margin: "0 auto", maxWidth: 760, color: "#FAFAFA" }}>
            Tous tes agents IA.<br />Une seule interface.
          </h1>
          <p style={{ fontSize: "clamp(15px,2.3vw,18.5px)", lineHeight: 1.6, color: "#9E9E9E", maxWidth: 600, margin: "22px auto 0" }}>
            GL Code réunit <span style={{ color: "#D8D8D8" }}>OpenClaw</span>, ta gateway IA self-hosted, et{" "}
            <span style={{ color: "#D8D8D8" }}>Claude Code</span> dans un seul client desktop, avec tunnel SSH géré, persistance locale et intégration Git native.
          </p>
          <div className="glc-hero-ctas" style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center", marginTop: 34 }}>
            <a href={RELEASES} target="_blank" rel="noopener" className="glc-btn-primary" style={{ display: "inline-flex", alignItems: "center", gap: 9, height: 46, padding: "0 22px", borderRadius: 9, background: "#F5A623", color: "#0A0A0A", textDecoration: "none", fontSize: 15, fontWeight: 600, transition: "background 160ms,transform 160ms,box-shadow 160ms", boxShadow: "0 0 0 1px rgba(245,166,35,0.4),0 8px 30px rgba(245,166,35,0.18)" }}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 16.5 7 11.5l1.4-1.45 2.6 2.6V3h2v9.65l2.6-2.6L19 11.5l-5 5zM5 19h14v2H5z" /></svg>
              Télécharger pour Windows
            </a>
            <a href={GITHUB} target="_blank" rel="noopener" className="glc-btn-ghost" style={{ display: "inline-flex", alignItems: "center", gap: 9, height: 46, padding: "0 20px", borderRadius: 9, background: "#0F0F0F", border: "1px solid #242424", color: "#EDEDED", textDecoration: "none", fontSize: 15, fontWeight: 500, transition: "background 160ms,border-color 160ms" }}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.37.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58v-2.03c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.25 2.87.12 3.17.77.84 1.23 1.91 1.23 3.22 0 4.61-2.8 5.62-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58A12.01 12.01 0 0 0 24 12.5C24 5.87 18.63.5 12 .5z" /></svg>
              Voir sur GitHub
            </a>
          </div>
        </div>

        {/* PRODUCT SHOT */}
        <div style={{ maxWidth: 1000, margin: "72px auto 0", position: "relative" }}>
          <div style={{ position: "absolute", left: "50%", bottom: -30, transform: "translateX(-50%)", width: "78%", height: 120, background: "radial-gradient(ellipse at center,rgba(245,166,35,0.22),transparent 70%)", filter: "blur(28px)", pointerEvents: "none" }} />
          <div className="glc-hero-frame" style={{ position: "relative", border: "1px solid #1F1F1F", borderRadius: 12, background: "#0D0D0D", boxShadow: "0 40px 90px -30px rgba(0,0,0,0.9),0 0 0 1px rgba(255,255,255,0.02) inset", overflow: "hidden", transform: "perspective(2200px) rotateX(2.2deg)", transition: "transform 400ms ease" }}>
            {/* title bar */}
            <div style={{ height: 38, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 14px", borderBottom: "1px solid #1A1A1A", background: "#0F0F0F" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
                <span style={{ width: 22, height: 22, borderRadius: 6, border: "1px solid #262626", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: mono, fontSize: 10, color: "#F5A623" }}>GL</span>
                <span style={{ fontFamily: mono, fontSize: 11.5, color: "#7A7A7A" }}>GL Code · ~/projects/api-gateway</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 14, color: "#3A3A3A" }}>
                <svg width="11" height="11" viewBox="0 0 12 12" aria-hidden="true"><line x1="1" y1="6" x2="11" y2="6" stroke="currentColor" strokeWidth="1.4" /></svg>
                <svg width="11" height="11" viewBox="0 0 12 12" aria-hidden="true"><rect x="1.5" y="1.5" width="9" height="9" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>
                <svg width="11" height="11" viewBox="0 0 12 12" aria-hidden="true"><line x1="2" y1="2" x2="10" y2="10" stroke="currentColor" strokeWidth="1.4" /><line x1="10" y1="2" x2="2" y2="10" stroke="currentColor" strokeWidth="1.4" /></svg>
              </div>
            </div>
            {/* screenshot */}
            <Image src="/gl-hero-screenshot.png" alt="Capture d'écran du client GL Code" width={1000} height={600} style={{ display: "block", width: "100%", height: "auto" }} priority />
          </div>
        </div>
      </header>

      {/* FEATURES */}
      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "88px 24px 0" }}>
        <div style={{ marginBottom: 40 }}>
          <span style={{ fontFamily: mono, fontSize: 12, color: "#F5A623", letterSpacing: "0.06em", textTransform: "uppercase" }}>Fonctionnalités</span>
          <h2 style={{ fontSize: "clamp(26px,3.6vw,36px)", letterSpacing: "-0.025em", fontWeight: 600, margin: "14px 0 0", color: "#FAFAFA" }}>Ce que fait le client, rien de plus.</h2>
        </div>
        <div className="glc-features-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14 }}>
          {features.map((f, i) => (
            <div key={i} className="glc-feature-card" style={{ gridColumn: f.span, border: "1px solid #1A1A1A", background: "#0D0D0D", borderRadius: 12, padding: 22, transition: "border-color 180ms,background 180ms", display: "flex", flexDirection: "column", gap: 12, minHeight: 148 }}>
              <div style={{ width: 36, height: 36, borderRadius: 9, border: "1px solid #222", background: "#121212", display: "flex", alignItems: "center", justifyContent: "center", color: "#F5A623" }}>{f.icon}</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <h3 style={{ fontSize: 15.5, fontWeight: 600, margin: 0, color: "#F0F0F0", letterSpacing: "-0.01em" }}>{f.title}</h3>
                <p style={{ fontSize: 13.5, lineHeight: 1.55, color: "#8E8E8E", margin: 0 }}>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* DUO */}
      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "88px 24px 0" }}>
        <div style={{ textAlign: "center", marginBottom: 42 }}>
          <span style={{ fontFamily: mono, fontSize: 12, color: "#F5A623", letterSpacing: "0.06em", textTransform: "uppercase" }}>Architecture</span>
          <h2 style={{ fontSize: "clamp(26px,3.6vw,36px)", letterSpacing: "-0.025em", fontWeight: 600, margin: "14px 0 0", color: "#FAFAFA" }}>Deux agents, un client.</h2>
        </div>
        <div className="glc-duo-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, alignItems: "stretch" }}>
          <div style={{ border: "1px solid #1A1A1A", background: "linear-gradient(180deg,#0F0F0F,#0B0B0B)", borderRadius: 14, padding: 28 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 11, marginBottom: 16 }}>
              <span style={{ width: 38, height: 38, borderRadius: 10, border: "1px solid #2A2A2A", display: "flex", alignItems: "center", justifyContent: "center", color: "#F5A623" }}>
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="8" rx="2" /><rect x="2" y="14" width="20" height="8" rx="2" />
                  <line x1="6" y1="6" x2="6.01" y2="6" /><line x1="6" y1="18" x2="6.01" y2="18" />
                </svg>
              </span>
              <div>
                <div style={{ fontWeight: 600, fontSize: 17, color: "#F5F5F5" }}>OpenClaw</div>
                <div style={{ fontFamily: mono, fontSize: 11.5, color: "#777" }}>gateway · self-hosted</div>
              </div>
            </div>
            <p style={{ fontSize: 14.5, lineHeight: 1.65, color: "#9A9A9A", margin: 0 }}>
              La gateway IA qui tourne sur ton VPS. GL Code la joint par WebSocket à travers un tunnel SSH monté et géré par l&apos;app, aucune commande manuelle, aucune config réseau à faire à la main.
            </p>
          </div>
          <div style={{ border: "1px solid #1A1A1A", background: "linear-gradient(180deg,#0F0F0F,#0B0B0B)", borderRadius: 14, padding: 28 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 11, marginBottom: 16 }}>
              <span style={{ width: 38, height: 38, borderRadius: 10, border: "1px solid #2A2A2A", display: "flex", alignItems: "center", justifyContent: "center", color: "#F5A623" }}>
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
                </svg>
              </span>
              <div>
                <div style={{ fontWeight: 600, fontSize: 17, color: "#F5F5F5" }}>Claude Code</div>
                <div style={{ fontFamily: mono, fontSize: 11.5, color: "#777" }}>agent · CLI local</div>
              </div>
            </div>
            <p style={{ fontSize: 14.5, lineHeight: 1.65, color: "#9A9A9A", margin: 0 }}>
              L&apos;agent de coding d&apos;Anthropic, branché via le CLI local. Le même panneau de chat, le même historique, la même intégration Git, sans changer de fenêtre ni de contexte.
            </p>
          </div>
        </div>
      </section>

      {/* STACK */}
      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "80px 24px 0" }}>
        <div style={{ border: "1px solid #1A1A1A", borderRadius: 14, background: "#0C0C0C", padding: 28, display: "flex", flexWrap: "wrap", alignItems: "center", gap: "14px 26px" }}>
          <span style={{ fontFamily: mono, fontSize: 12, color: "#777", letterSpacing: "0.04em", textTransform: "uppercase", marginRight: 6 }}>Stack</span>
          {stackItems.map((s) => (
            <span key={s} style={{ fontFamily: mono, fontSize: 13, color: "#B8B8B8", display: "inline-flex", alignItems: "center", gap: 8 }}>
              <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#F5A623", display: "block" }} />
              {s}
            </span>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "96px 24px 0" }}>
        <div style={{ position: "relative", border: "1px solid #1F1F1F", borderRadius: 18, background: "radial-gradient(ellipse 70% 120% at 50% 0%,rgba(245,166,35,0.08),transparent 60%),#0B0B0B", padding: "56px 28px", textAlign: "center", overflow: "hidden" }}>
          <h2 style={{ fontSize: "clamp(26px,4vw,40px)", letterSpacing: "-0.03em", fontWeight: 600, margin: "0 auto", color: "#FAFAFA", maxWidth: 560, marginInline: "auto" }}>Prêt à réunir tes agents ?</h2>
          <p style={{ fontSize: 15.5, color: "#9A9A9A", margin: "16px auto 0", maxWidth: 480, lineHeight: 1.6 }}>
            Une release Windows, distribuée via GitHub. Télécharge, lance, connecte ton VPS.
          </p>
          <div style={{ display: "flex", justifyContent: "center", marginTop: 30 }}>
            <a href={RELEASES} target="_blank" rel="noopener" className="glc-cta-btn" style={{ display: "inline-flex", alignItems: "center", gap: 9, height: 48, padding: "0 24px", borderRadius: 9, background: "#F5A623", color: "#0A0A0A", textDecoration: "none", fontSize: 15, fontWeight: 600, transition: "background 160ms,transform 160ms", boxShadow: "0 8px 30px rgba(245,166,35,0.2)" }}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 16.5 7 11.5l1.4-1.45 2.6 2.6V3h2v9.65l2.6-2.6L19 11.5l-5 5zM5 19h14v2H5z" /></svg>
              Télécharger pour Windows
            </a>
          </div>
          {/* SmartScreen note */}
          <div style={{ margin: "30px auto 0", maxWidth: 560, border: "1px solid #1A1A1A", background: "#0D0D0D", borderRadius: 11, padding: "16px 18px", display: "flex", gap: 13, textAlign: "left" }}>
            <span style={{ flexShrink: 0, color: "#F5A623", marginTop: 1 }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 9v4" /><path d="M12 17h.01" />
                <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
              </svg>
            </span>
            <p style={{ fontSize: 13, lineHeight: 1.6, color: "#9A9A9A", margin: 0 }}>
              L&apos;application n&apos;est pas signée avec un certificat de code. Au premier lancement, Windows SmartScreen peut afficher un avertissement : clique sur{" "}
              <span style={{ color: "#D8D8D8", fontFamily: mono, fontSize: 12 }}>Informations complémentaires</span>
              {" → "}
              <span style={{ color: "#D8D8D8", fontFamily: mono, fontSize: 12 }}>Exécuter quand même</span>.
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ maxWidth: 1100, margin: "40px auto 0", padding: "64px 24px 48px", borderTop: "1px solid #161616", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Image src="/gl-code-logo-1024.png" alt="GL Code" width={24} height={24} style={{ borderRadius: 6 }} />
          <span style={{ fontWeight: 600, fontSize: 14, color: "#D8D8D8" }}>GL Code</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 22, fontSize: 13, color: "#777" }}>
          <a href={GITHUB} target="_blank" rel="noopener" className="glc-footer-link" style={{ color: "#999", textDecoration: "none", transition: "color 160ms" }}>GitHub</a>
          <span style={{ fontFamily: mono, fontSize: 12.5 }}>© {year}</span>
        </div>
      </footer>

    </div>
  );
}
