import { useState, useEffect, useRef } from "react";
import {
  Home, Info, Package, BarChart2, Mail, PhoneCall, Menu, X, Wind,
  ChevronRight, ArrowRight, Building2, CalendarDays, Star, Zap, Wrench,
  Snowflake, Trophy, BadgeCheck, Thermometer, Smartphone, Volume2, Shield,
  MapPin, Phone, Clock, Send,
} from "lucide-react";

/* ─── DATA ───────────────────────────────────────────────────── */
const PRODUCTS = [
  {
    name: "Mini SMMS 7 MCY SERIES VRF Cooling Only Type With R410A Refrigerant",
    model: "VRF-O-48K", capacity: "4 Ton", tag: "Best Seller", tagColor: "#1C9720",
    desc: "High-capacity outdoor VRF unit with advanced inverter technology engineered for large commercial spaces.",
    specs: ["₹108,000.00", "Cooling Only", "R-410A Refrigerant", "Inverter Compressor"],
    img: "/vrf-img/image1.avif",
  },
  {
    name: "Toshiba Indoor MMC Series Ceiling type VRF With R410A Refrigerant",
    model: "VRF-I-C24K", capacity: "2 Ton", tag: "Premium", tagColor: "#0d7a10",
    desc: "Ceiling cassette unit delivering 360° airflow distribution for perfectly uniform climate control.",
    specs: ["₹98,000.00", "Ceiling Cassette", "360° Airflow", "Low Noise 36 dB"],
    img: "/vrf-img/image2.avif",
  },
  {
    name: "Carrier VRF X Power AC",
    model: "VRF-I-D36K", capacity: "3 Ton", tag: "New", tagColor: "#15803d",
    desc: "High static ducted unit built for seamless concealed installation inside false ceiling cavities.",
    specs: ["₹245,000.00", "High Static Pressure", "EC Motor", "Smart Controller"],
    img: "/vrf-img/image3.avif",
  },
  {
    name: "Carrier X Power Mini VRF",
    model: "VRF-HR-72K", capacity: "6 Ton", tag: "Energy Saver", tagColor: "#166534",
    desc: "Simultaneous heating and cooling with full energy recovery — the pinnacle of VRF efficiency.",
    specs: ["₹98,000.00", "Heat Pump System", "Energy Efficient", "BMS Compatible"],
    img: "/vrf-img/image4.avif",
  },
  {
    name: "SMMSu MMY SERIES SMMS-u VRF Heat Pump With R410A Refrigerant",
    model: "VRF-I-W18K", capacity: "1.5 Ton", tag: "Popular", tagColor: "#1C9720",
    desc: "Sleek wall-mounted split unit for offices and hotel rooms with built-in Wi-Fi control.",
    specs: ["₹218,000.00", "Heat Pump", "R-410A Refrigerant", "Smart Control"],
    img: "/vrf-img/image5.avif",
  },
];

const STATS = [
  { value: 1500, suffix: "+", label: "Units Installed", Icon: Building2 },
  { value: 18, suffix: "+", label: "Years Experience", Icon: CalendarDays },
  { value: 98, suffix: "%", label: "Satisfaction", Icon: Star },
  { value: 40, suffix: "%", label: "Energy Savings", Icon: Zap },
  { value: 50, suffix: "+", label: "Service Centers", Icon: Wrench },
];

const BANNER_SLIDES = ["/vrf-img/banner2.png", "/vrf-img/banner3.png", "/vrf-img/banner1.png"];

const NAV = [
  { label: "Home", id: "home", Icon: Home },
  { label: "About", id: "about", Icon: Info },
  { label: "Products", id: "products", Icon: Package },
  { label: "Stats", id: "stats", Icon: BarChart2 },
  { label: "Contact", id: "contact", Icon: Mail },
];

/* ─── HOOKS ──────────────────────────────────────────────────── */
function useCountUp(target, dur = 2200, active = false) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!active) return;
    let s = null;
    const tick = (ts) => {
      if (!s) s = ts;
      const p = Math.min((ts - s) / dur, 1);
      setV(Math.floor((1 - Math.pow(1 - p, 3)) * target));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [target, dur, active]);
  return v;
}

/* ─── STAT CARD ──────────────────────────────────────────────── */
function StatCard({ value, suffix, label, Icon, animate, isLast }) {
  const c = useCountUp(value, 2200, animate);
  return (
    <div
      className="stat-card flex flex-col items-center justify-center text-center transition-all duration-300 hover:bg-white/5 cursor-default"
      style={{ borderRight: isLast ? "none" : "1px solid rgba(255,255,255,0.1)" }}
    >
      <div className="flex items-center justify-center w-10 h-10 rounded-xl mb-3"
        style={{ background: "rgba(181,242,61,0.1)", border: "1px solid rgba(181,242,61,0.2)", color: "#b5f23d" }}>
        <Icon size={18} strokeWidth={2} />
      </div>
      <div className="font-serif text-4xl font-bold leading-none" style={{ color: "#b5f23d" }}>
        {animate ? c : 0}{suffix}
      </div>
      <div className="mt-2 text-[10px] font-bold tracking-widest uppercase" style={{ color: "rgba(255,255,255,0.4)" }}>
        {label}
      </div>
    </div>
  );
}

/* ─── GLOBAL CSS ─────────────────────────────────────────────── */
const G = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,400;1,700&family=Outfit:wght@300;400;500;600;700;800&display=swap');
  *, *::before, *::after { box-sizing: border-box; }
  html { scroll-behavior: smooth; }
  body { font-family: 'Outfit', sans-serif; overflow-x: hidden; margin: 0; padding: 0; }
  ::-webkit-scrollbar { width: 5px; }
  ::-webkit-scrollbar-thumb { background: #1C9720; border-radius: 3px; }
  @keyframes sdb { 0%,100%{transform:translateY(0);opacity:1} 60%{transform:translateY(7px);opacity:0.3} }
  .scroll-dot { animation: sdb 2s ease-in-out infinite; }

  /* ── STAT CARD responsive padding ── */
  .stat-card { padding: 28px 24px; }

  /* ── NAV PILL ── */
  .nav-pill { transition: all 0.42s cubic-bezier(.4,0,.2,1); }

  /* ── PRODUCTS GRID ── */
  .products-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 28px; }

  /* ── STATS GRID ── */
  .stats-grid { display: grid; grid-template-columns: repeat(5, 1fr); }

  /* ── ABOUT GRID ── */
  .about-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 72px; align-items: center; }

  /* ── FEAT GRID ── */
  .feat-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 28px; }

  /* ── CONTACT GRID ── */
  .contact-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 44px; }

  /* ── FOOTER GRID ── */
  .footer-grid { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 36px; }

  /* ── HERO STATS BAR ── */
  .hero-stats { display: flex; align-items: center; flex-wrap: wrap; width: fit-content; }

  /* ─────────────────────────────────────────────
     TABLET  ≤1024px
  ───────────────────────────────────────────── */
  @media (max-width: 1024px) {
    .products-grid { grid-template-columns: repeat(2, 1fr) !important; }
    .stats-grid    { grid-template-columns: repeat(3, 1fr) !important; }
    .stat-card     { padding: 22px 16px; }
    .footer-grid   { grid-template-columns: 1fr 1fr !important; gap: 28px !important; }
  }

  /* ─────────────────────────────────────────────
     MOBILE  ≤768px
  ───────────────────────────────────────────── */
  @media (max-width: 768px) {
    /* nav */
    .desktop-nav  { display: none !important; }
    .hamburger    { display: flex !important; }

    /* hero */
    .hero-section { min-height: 100svh; }
    .hero-content { padding-top: 100px !important; padding-bottom: 70px !important; padding-left: 20px !important; padding-right: 20px !important; }
    .hero-btns    { gap: 10px !important; }
    .hero-stats   { width: 100% !important; overflow-x: auto; }
    .scroll-hint  { display: none !important; }

    /* about */
    .about-grid   { grid-template-columns: 1fr !important; gap: 36px !important; }
    .about-img    { height: 280px !important; }
    .about-badge  { left: 10px !important; bottom: 10px !important; }

    /* products */
    .products-grid { grid-template-columns: 1fr !important; }

    /* stats */
    .stats-grid   { grid-template-columns: repeat(2, 1fr) !important; }
    .stat-card    { padding: 18px 12px; border-right: none !important; border-bottom: 1px solid rgba(255,255,255,0.1); }
    .stats-grid > .stat-card:last-child { border-bottom: none; }
    /* Make 5th card span full width on 2-col layout */
    .stats-grid > .stat-card:nth-child(5) { grid-column: 1 / -1; border-bottom: none; }
    .stats-cta    { flex-direction: column !important; align-items: flex-start !important; gap: 16px !important; }
    .stats-cta-btn { width: 100% !important; text-align: center !important; justify-content: center !important; }

    /* contact */
    .contact-grid { grid-template-columns: 1fr !important; }
    .contact-info-grid { grid-template-columns: 1fr 1fr !important; }
    .form-name-email { grid-template-columns: 1fr !important; }

    /* footer */
    .footer-grid  { grid-template-columns: 1fr !important; gap: 28px !important; }

    /* feat grid */
    .feat-grid    { grid-template-columns: 1fr !important; }

    /* section padding */
    .section-py   { padding-top: 72px !important; padding-bottom: 72px !important; }
    .section-px   { padding-left: 20px !important; padding-right: 20px !important; }

    /* hero stats bar items */
    .hero-stat-item { padding: 0 16px !important; }
    .hero-stat-item:first-child { padding-left: 0 !important; }
  }

  /* ─────────────────────────────────────────────
     SMALL MOBILE  ≤480px
  ───────────────────────────────────────────── */
  @media (max-width: 480px) {
    .contact-info-grid { grid-template-columns: 1fr !important; }
    .social-links      { gap: 6px !important; }
    .hero-stats        { gap: 0; }
    .stats-header      { flex-direction: column !important; align-items: flex-start !important; }
  }

  /* ─────────────────────────────────────────────
     DESKTOP-only show/hide
  ───────────────────────────────────────────── */
  .hamburger { display: none; }
`;

/* ─── LOGO ───────────────────────────────────────────────────── */
function Logo() {
  return <img src="/vrf-img/logo.png" alt="VRFCool" style={{ height: 40, width: "auto", objectFit: "contain", display: "block", userSelect: "none" }} />;
}

/* ═══════════════════════════════════════════════════════════════
   MAIN COMPONENT
═══════════════════════════════════════════════════════════════ */
export default function VRFCool() {
  const [scrolled, setScrolled] = useState(false);
  const [mob, setMob] = useState(false);
  const [statsVis, setStatsVis] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [form, setForm] = useState({ name: "", email: "", phone: "", msg: "" });
  const [sent, setSent] = useState(false);
  const statsRef = useRef(null);

  useEffect(() => {
    const t = setInterval(() => setCurrentSlide((p) => (p + 1) % BANNER_SLIDES.length), 4500);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    if (mob) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [mob]);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setStatsVis(true); }, { threshold: 0.15 });
    if (statsRef.current) obs.observe(statsRef.current);
    return () => obs.disconnect();
  }, []);

  const go = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMob(false);
  };

  const submit = () => {
    if (form.name && form.email) {
      setSent(true);
      setTimeout(() => setSent(false), 4500);
      setForm({ name: "", email: "", phone: "", msg: "" });
    }
  };

  /* shared input style */
  const inputStyle = {
    fontFamily: "'Outfit',sans-serif",
    border: "1.5px solid rgba(28,151,32,0.18)",
    color: "#081208",
    background: "rgba(255,255,255,0.85)",
    width: "100%",
    borderRadius: 12,
    padding: "12px 16px",
    fontSize: 14,
    outline: "none",
    transition: "all 0.2s",
    boxSizing: "border-box",
  };

  return (
    <div style={{ fontFamily: "'Outfit',sans-serif", color: "#081208", background: "#fff", overflowX: "hidden" }}>
      <style>{G}</style>

      {/* ══════════════════════════════════════════════════════
          NAVBAR
      ══════════════════════════════════════════════════════ */}
      <nav className="nav-pill" style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 400,
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: scrolled ? "0" : "14px 20px",
      }}>
        <div style={{
          width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16,
          maxWidth: scrolled ? "100%" : 1100,
          height: scrolled ? 64 : 62,
          padding: scrolled ? "0 28px" : "0 18px 0 14px",
          borderRadius: scrolled ? 0 : 9999,
          background: "#ffffff",
          borderBottom: "1px solid rgba(28,151,32,0.10)",
          boxShadow: scrolled ? "0 2px 20px rgba(0,0,0,0.08)" : "0 1px 8px rgba(0,0,0,0.05)",
          transition: "all 0.42s cubic-bezier(.4,0,.2,1)",
        }}>
          <Logo />

          {/* Desktop nav */}
          <div className="desktop-nav" style={{ display: "flex", alignItems: "center", gap: 4 }}>
            {NAV.map(({ label, id, Icon }) => (
              <button key={id} onClick={() => go(id)}
                style={{ fontFamily: "'Outfit',sans-serif", display: "flex", alignItems: "center", gap: 6, padding: "8px 14px", borderRadius: 12, fontSize: 13.5, fontWeight: 600, cursor: "pointer", border: "none", outline: "none", background: "transparent", color: "#1a2e1a", transition: "all 0.2s" }}
                onMouseEnter={e => { e.currentTarget.style.background = "rgba(28,151,32,0.08)"; e.currentTarget.style.color = "#1C9720"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#1a2e1a"; }}>
                <Icon size={14} strokeWidth={2.2} />{label}
              </button>
            ))}
            <div style={{ width: 1, height: 20, background: "rgba(28,151,32,0.2)", margin: "0 8px", flexShrink: 0 }} />
            <button onClick={() => go("contact")}
              style={{ fontFamily: "'Outfit',sans-serif", display: "flex", alignItems: "center", gap: 8, padding: "10px 20px", borderRadius: 9999, fontSize: 13.5, fontWeight: 700, cursor: "pointer", border: "none", outline: "none", background: "#1C9720", color: "#fff", boxShadow: "0 3px 16px rgba(28,151,32,0.35)", whiteSpace: "nowrap", transition: "all 0.3s" }}
              onMouseEnter={e => { e.currentTarget.style.background = "#155e18"; e.currentTarget.style.transform = "translateY(-1px)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "#1C9720"; e.currentTarget.style.transform = "translateY(0)"; }}>
              <PhoneCall size={14} strokeWidth={2.3} />Get Quote<ChevronRight size={13} strokeWidth={2.5} />
            </button>
          </div>

          {/* Hamburger */}
          <button className="hamburger"
            style={{ alignItems: "center", justifyContent: "center", width: 40, height: 40, borderRadius: 12, cursor: "pointer", border: "1px solid rgba(28,151,32,0.18)", outline: "none", background: "rgba(28,151,32,0.08)", color: "#1C9720", flexShrink: 0 }}
            onClick={() => setMob(!mob)}>
            {mob ? <X size={20} strokeWidth={2.2} /> : <Menu size={20} strokeWidth={2.2} />}
          </button>
        </div>
      </nav>

      {/* ── MOBILE MENU ─────────────────────────────────────── */}
      <div style={{
        position: "fixed", inset: 0, zIndex: 390,
        display: "flex", flexDirection: "column",
        padding: "80px 28px 40px",
        background: "rgba(245,252,245,0.96)",
        backdropFilter: "blur(36px) saturate(200%)",
        WebkitBackdropFilter: "blur(36px) saturate(200%)",
        transform: mob ? "translateX(0)" : "translateX(110%)",
        transition: "transform 0.42s cubic-bezier(.4,0,.2,1)",
        overflowY: "auto",
      }}>
        {NAV.map(({ label, id, Icon }) => (
          <button key={id} onClick={() => go(id)}
            style={{ fontFamily: "'Outfit',sans-serif", display: "flex", alignItems: "center", gap: 16, width: "100%", textAlign: "left", border: "none", background: "transparent", cursor: "pointer", fontSize: 22, fontWeight: 700, padding: "15px 0", color: "#0f2210", borderBottom: "1px solid rgba(28,151,32,0.1)", transition: "color 0.2s" }}
            onMouseEnter={e => e.currentTarget.style.color = "#1C9720"}
            onMouseLeave={e => e.currentTarget.style.color = "#0f2210"}>
            <span style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 40, height: 40, borderRadius: 12, background: "rgba(28,151,32,0.08)", border: "1px solid rgba(28,151,32,0.18)", color: "#1C9720", flexShrink: 0 }}>
              <Icon size={17} strokeWidth={2.2} />
            </span>
            {label}
            <ArrowRight size={16} style={{ marginLeft: "auto", opacity: 0.3 }} />
          </button>
        ))}
        <button onClick={() => go("contact")}
          style={{ fontFamily: "'Outfit',sans-serif", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, width: "100%", marginTop: 28, padding: "14px", borderRadius: 16, fontWeight: 700, fontSize: 14, color: "#fff", border: "none", cursor: "pointer", background: "#1C9720", boxShadow: "0 4px 20px rgba(28,151,32,0.35)" }}>
          <PhoneCall size={15} strokeWidth={2.2} />Talk to Our Experts<ChevronRight size={15} strokeWidth={2.5} />
        </button>
        <div style={{ marginTop: "auto", paddingTop: 20, display: "flex", alignItems: "center", gap: 10, borderTop: "1px solid rgba(28,151,32,0.1)" }}>
          <Wind size={13} color="#1C9720" />
          <span style={{ fontSize: 12, fontWeight: 500, color: "rgba(8,18,8,0.42)" }}>India's #1 VRF Brand since 1999</span>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════
          HERO
      ══════════════════════════════════════════════════════ */}
      <section id="home" className="hero-section" style={{ position: "relative", minHeight: "100svh", display: "flex", alignItems: "flex-end", overflow: "hidden" }}>
        {BANNER_SLIDES.map((src, i) => (
          <div key={src} style={{
            position: "absolute", inset: 0, backgroundImage: `url('${src}')`, backgroundSize: "cover", backgroundPosition: "center",
            opacity: currentSlide === i ? 1 : 0, transition: "opacity 1.2s ease-in-out",
          }} />
        ))}
        {/* dark gradient overlay */}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(4,16,4,0.85) 0%, rgba(4,16,4,0.4) 60%, rgba(4,16,4,0.2) 100%)" }} />

        <div className="hero-content section-px" style={{ position: "relative", zIndex: 10, width: "100%", maxWidth: 1240, margin: "0 auto", paddingTop: 130, paddingBottom: 90 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, marginBottom: 20, padding: "6px 16px", borderRadius: 9999, fontSize: 11, fontWeight: 700, letterSpacing: "1.5px", textTransform: "uppercase", background: "rgba(181,242,61,0.1)", border: "1px solid rgba(181,242,61,0.28)", color: "#b5f23d" }}>
            <Snowflake size={13} strokeWidth={2.2} />Next-Gen VRF Technology
          </div>

          <h1 className="font-serif" style={{ fontSize: "clamp(40px,7.5vw,96px)", color: "#fff", fontWeight: 700, lineHeight: 1, letterSpacing: "-2px", marginBottom: 24, maxWidth: 800 }}>
            Cool{" "}<em style={{ fontStyle: "italic", color: "#b5f23d" }}>Smarter,</em><br />
            Save{" "}<em style={{ fontStyle: "italic", color: "#b5f23d" }}>More.</em>
          </h1>

          <p style={{ marginBottom: 40, lineHeight: 1.78, color: "rgba(255,255,255,0.62)", fontSize: "clamp(14px,1.5vw,18px)", maxWidth: 500 }}>
            India's premium Variable Refrigerant Flow systems — engineered for unmatched efficiency, intelligent control, and year-round comfort in every space.
          </p>

          <div className="hero-btns" style={{ display: "flex", gap: 12, flexWrap: "nowrap", marginBottom: 48, width: "100%" }}>
            <button onClick={() => go("products")}
              style={{ fontFamily: "'Outfit',sans-serif", padding: "12px 20px", borderRadius: 9999, fontWeight: 800, fontSize: "clamp(13px,3.5vw,15px)", whiteSpace: "nowrap", cursor: "pointer", border: "none", background: "#b5f23d", color: "#081208", boxShadow: "0 4px 20px rgba(181,242,61,0.38)", transition: "all 0.3s", flexShrink: 0 }}
              onMouseEnter={e => { e.currentTarget.style.background = "#c9f857"; e.currentTarget.style.transform = "translateY(-2px)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "#b5f23d"; e.currentTarget.style.transform = "translateY(0)"; }}>
              Explore Products →
            </button>
            <button onClick={() => go("about")}
              style={{ fontFamily: "'Outfit',sans-serif", padding: "12px 20px", borderRadius: 9999, fontWeight: 600, fontSize: "clamp(13px,3.5vw,15px)", whiteSpace: "nowrap", cursor: "pointer", background: "rgba(255,255,255,0.08)", color: "#fff", border: "1.5px solid rgba(255,255,255,0.3)", backdropFilter: "blur(6px)", transition: "all 0.3s", flexShrink: 0 }}
              onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.16)"}
              onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.08)"}>
              Our Story
            </button>
          </div>

          {/* Stats bar */}
          {/* <div className="hero-stats" style={{ borderRadius: 20, padding: "20px 28px", background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.28)", backdropFilter: "blur(20px) saturate(180%)", WebkitBackdropFilter: "blur(20px) saturate(180%)", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.22)" }}>
            {[["15K+", "Units Installed"], ["18+", "Years"], ["98%", "Satisfaction"], ["40%", "Energy Saved"]].map(([v, l], i) => (
              <div key={l} style={{ display: "contents" }}>
                {i > 0 && <div style={{ width: 1, height: 36, flexShrink: 0, margin: "0 4px", background: "rgba(255,255,255,0.18)" }} />}
                <div className="hero-stat-item" style={{ textAlign: "center", padding: i === 0 ? "0 24px 0 0" : "0 24px" }}>
                  <div className="font-serif" style={{ fontSize: 30, fontWeight: 700, lineHeight: 1, color: "#b5f23d" }}>{v}</div>
                  <div style={{ marginTop: 4, fontSize: 11, fontWeight: 500, letterSpacing: "0.4px", color: "rgba(255,255,255,0.52)" }}>{l}</div>
                </div>
              </div>
            ))}
          </div> */}
        </div>

        {/* Slide dots */}
        <div style={{ position: "absolute", bottom: 28, left: "50%", transform: "translateX(-50%)", zIndex: 10, display: "flex", alignItems: "center", gap: 8 }}>
          {BANNER_SLIDES.map((_, i) => (
            <button key={i} onClick={() => setCurrentSlide(i)}
              style={{ borderRadius: 9999, border: "none", cursor: "pointer", padding: 0, transition: "all 0.5s", width: currentSlide === i ? 32 : 8, height: 8, background: currentSlide === i ? "#b5f23d" : "rgba(255,255,255,0.4)", boxShadow: currentSlide === i ? "0 0 10px rgba(181,242,61,0.5)" : "none" }} />
          ))}
        </div>

        <div className="scroll-hint" style={{ position: "absolute", bottom: 28, right: 36, zIndex: 10, display: "flex", flexDirection: "column", alignItems: "center", gap: 8, opacity: 0.5 }}>
          <span style={{ color: "#fff", fontSize: 9, fontWeight: 700, letterSpacing: "2.5px", textTransform: "uppercase" }}>Scroll</span>
          <div style={{ width: 20, height: 32, borderRadius: 10, display: "flex", justifyContent: "center", paddingTop: 4, border: "1.5px solid rgba(255,255,255,0.5)" }}>
            <div className="scroll-dot" style={{ width: 4, height: 7, background: "#fff", borderRadius: 9999 }} />
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          ABOUT
      ══════════════════════════════════════════════════════ */}
      <section id="about" className="section-py" style={{ background: "#f5faf5", paddingTop: 110, paddingBottom: 110 }}>
        <div className="section-px" style={{ maxWidth: 1240, margin: "0 auto", padding: "0 28px" }}>
          <div className="about-grid">
            {/* Image */}
            <div style={{ position: "relative" }}>
              <div style={{ borderRadius: 24, overflow: "hidden", boxShadow: "0 20px 60px rgba(28,151,32,0.13)" }}>
                <img src="/vrf-img/about2.jpeg" alt="Green Aircon team" className="about-img"
                  style={{ width: "100%", objectFit: "cover", display: "block", height: 520 }} />
              </div>
              <div className="about-badge" style={{ position: "absolute", left: -20, bottom: 28, display: "flex", alignItems: "center", gap: 14, borderRadius: 18, padding: "16px 20px", minWidth: 200, background: "rgba(255,255,255,0.85)", border: "1px solid rgba(28,151,32,0.12)", backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)", boxShadow: "0 12px 40px rgba(0,0,0,0.12)" }}>
                <Trophy size={30} strokeWidth={1.8} color="#1C9720" />
                <div>
                  <div className="font-serif" style={{ fontSize: 28, fontWeight: 700, lineHeight: 1, color: "#1C9720" }}>18+</div>
                  <div style={{ fontSize: 11, fontWeight: 500, marginTop: 2, color: "#4e6b52" }}>Years of Excellence</div>
                </div>
              </div>
            </div>

            {/* Text */}
            <div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 8, borderRadius: 9999, padding: "6px 16px", fontSize: 11, fontWeight: 700, letterSpacing: "1.5px", textTransform: "uppercase", background: "rgba(28,151,32,0.08)", border: "1px solid rgba(28,151,32,0.2)", color: "#1C9720" }}>
                <Building2 size={12} strokeWidth={2.2} />About Green Aircon
              </div>
              <h2 className="font-serif" style={{ fontSize: "clamp(30px,4vw,58px)", fontWeight: 700, lineHeight: 1.08, letterSpacing: "-0.5px", marginTop: 16, color: "#081208" }}>
                Your Trusted<br /><span style={{ fontStyle: "italic", color: "#1C9720" }}>HVAC Solutions</span> Partner
              </h2>
              <p style={{ marginTop: 20, lineHeight: 1.8, fontSize: 15, color: "#4e6b52" }}>
                At Green Aircon, we are more than just an air conditioning service provider — we are your complete HVAC partner. With over 18 years of industry experience, we have built a reputation for delivering energy-efficient, cost-effective, and high-performance cooling solutions.
              </p>
              <p style={{ marginTop: 14, lineHeight: 1.8, fontSize: 15, color: "#4e6b52" }}>
                Our services cater to homes, businesses, and large-scale industries across India. From installation and maintenance to customized HVAC systems, we focus on reliability, performance, and long-term comfort.
              </p>
              <div className="feat-grid">
                {[[Thermometer, "Energy Efficient", "Cooling Systems"], [Smartphone, "Smart Control", "Remote Access"], [Volume2, "Low Noise", "Silent Operation"], [Shield, "Reliable Service", "Expert Support"]].map(([Icon, t, s]) => (
                  <div key={t} style={{ display: "flex", gap: 12, alignItems: "flex-start", borderRadius: 16, padding: 14, background: "#fff", border: "1px solid rgba(28,151,32,0.13)" }}>
                    <span style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 36, height: 36, borderRadius: 12, flexShrink: 0, background: "rgba(28,151,32,0.08)", color: "#1C9720" }}>
                      <Icon size={18} strokeWidth={2} />
                    </span>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: "#081208" }}>{t}</div>
                      <div style={{ fontSize: 11, marginTop: 2, color: "#4e6b52" }}>{s}</div>
                    </div>
                  </div>
                ))}
              </div>
              <button onClick={() => go("contact")}
                style={{ fontFamily: "'Outfit',sans-serif", marginTop: 28, display: "inline-flex", alignItems: "center", gap: 8, padding: "14px 28px", borderRadius: 9999, fontWeight: 700, fontSize: 14, color: "#fff", border: "none", cursor: "pointer", background: "#1C9720", boxShadow: "0 4px 14px rgba(28,151,32,0.28)", transition: "all 0.3s" }}
                onMouseEnter={e => { e.currentTarget.style.background = "#155e18"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "#1C9720"; e.currentTarget.style.transform = "translateY(0)"; }}>
                Talk to Our Experts<ArrowRight size={15} strokeWidth={2.3} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          PRODUCTS
      ══════════════════════════════════════════════════════ */}
      <section id="products" className="section-py" style={{ background: "#fff", paddingTop: 110, paddingBottom: 110 }}>
        <div className="section-px" style={{ maxWidth: 1240, margin: "0 auto", padding: "0 28px" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, borderRadius: 9999, padding: "6px 16px", fontSize: 11, fontWeight: 700, letterSpacing: "1.5px", textTransform: "uppercase", background: "rgba(28,151,32,0.08)", border: "1px solid rgba(28,151,32,0.2)", color: "#1C9720" }}>
              <Snowflake size={12} strokeWidth={2.2} />Our Products
            </div>
            <h2 className="font-serif" style={{ fontSize: "clamp(30px,4vw,58px)", fontWeight: 700, lineHeight: 1.08, letterSpacing: "-0.5px", marginTop: 16, color: "#081208" }}>
              Complete <span style={{ fontStyle: "italic", color: "#1C9720" }}>VRF Range</span>
            </h2>
            <p style={{ marginTop: 14, fontSize: 15, lineHeight: 1.65, maxWidth: 540, margin: "14px auto 0", color: "#4e6b52" }}>
              From single rooms to large commercial complexes — the right VRF solution for every application.
            </p>
          </div>

          <div className="products-grid">
            {PRODUCTS.map((p) => (
              <div key={p.model}
                style={{ borderRadius: 24, overflow: "hidden", display: "flex", flexDirection: "column", transition: "all 420ms", cursor: "pointer", border: "1px solid rgba(28,151,32,0.12)", background: "#fff", boxShadow: "0 2px 14px rgba(28,151,32,0.06)" }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-10px)"; e.currentTarget.style.boxShadow = "0 28px 70px rgba(28,151,32,0.18)"; e.currentTarget.style.borderColor = "rgba(28,151,32,0.32)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 2px 14px rgba(28,151,32,0.06)"; e.currentTarget.style.borderColor = "rgba(28,151,32,0.12)"; }}>
                <div style={{ position: "relative", height: 220, overflow: "hidden", flexShrink: 0 }}>
                  <img src={p.img} alt={p.name} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top,rgba(4,20,4,.72) 0%,transparent 55%)" }} />
                  <div style={{ position: "absolute", top: 14, right: 14, borderRadius: 9999, padding: "4px 14px", fontSize: 10, fontWeight: 800, letterSpacing: "0.8px", textTransform: "uppercase", background: "rgba(255,255,255,0.93)", backdropFilter: "blur(6px)", color: p.tagColor, boxShadow: "0 2px 10px rgba(0,0,0,0.12)" }}>{p.tag}</div>
                  <div style={{ position: "absolute", bottom: 14, left: 14, borderRadius: 9999, padding: "4px 12px", fontSize: 11, fontWeight: 700, color: "#fff", background: "rgba(28,151,32,0.85)", backdropFilter: "blur(4px)" }}>{p.capacity}</div>
                </div>
                <div style={{ padding: 20, display: "flex", flexDirection: "column", flex: 1 }}>
                  <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: "2px", marginBottom: 4, fontFamily: "monospace", color: "#4e6b52" }}>{p.model}</div>
                  <div className="font-serif" style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, lineHeight: 1.15, color: "#081208" }}>{p.name}</div>
                  <p style={{ fontSize: 13, lineHeight: 1.65, marginBottom: 16, flex: 1, color: "#4e6b52" }}>{p.desc}</p>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, marginBottom: 16 }}>
                    {p.specs.map(s => (
                      <div key={s} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "#2d5530" }}>
                        <div style={{ width: 6, height: 6, borderRadius: 9999, flexShrink: 0, background: "#1C9720" }} />{s}
                      </div>
                    ))}
                  </div>
                  <button onClick={() => go("contact")}
                    style={{ fontFamily: "'Outfit',sans-serif", width: "100%", padding: "12px", borderRadius: 16, fontWeight: 700, fontSize: 13, color: "#fff", border: "none", cursor: "pointer", background: "#1C9720", transition: "all 0.3s" }}
                    onMouseEnter={e => e.currentTarget.style.background = "#155e18"}
                    onMouseLeave={e => e.currentTarget.style.background = "#1C9720"}>
                    Request Quote →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          STATS
      ══════════════════════════════════════════════════════ */}
      <section id="stats" ref={statsRef} style={{ position: "relative", paddingTop: 64, paddingBottom: 64, overflow: "hidden", background: "#081208" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "url('https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1600&q=60')", backgroundSize: "cover", backgroundPosition: "center", opacity: 0.15 }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg,rgba(4,18,4,.97) 0%,rgba(14,55,16,.93) 50%,rgba(28,151,32,.78) 100%)" }} />

        <div className="section-px" style={{ position: "relative", zIndex: 10, maxWidth: 1240, margin: "0 auto", padding: "0 28px" }}>
          <div className="stats-header" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16, marginBottom: 32 }}>
            <div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 8, borderRadius: 9999, padding: "6px 16px", fontSize: 11, fontWeight: 700, letterSpacing: "1.5px", textTransform: "uppercase", background: "rgba(181,242,61,0.1)", border: "1px solid rgba(181,242,61,0.25)", color: "#b5f23d" }}>
                <BarChart2 size={12} strokeWidth={2.2} />Our Numbers
              </div>
              <h2 className="font-serif" style={{ fontSize: "clamp(24px,3vw,40px)", fontWeight: 700, lineHeight: 1.08, color: "#fff", marginTop: 10 }}>
                Performance That <span style={{ fontStyle: "italic", color: "#b5f23d" }}>Speaks</span>
              </h2>
            </div>
            <p style={{ fontSize: 14, maxWidth: 320, lineHeight: 1.6, color: "rgba(255,255,255,0.45)" }}>
              18 years of innovation, trust, and excellence across India's HVAC industry.
            </p>
          </div>

          <div className="stats-grid" style={{ borderRadius: 18, overflow: "hidden", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.09)" }}>
            {STATS.map((s, i) => (
              <StatCard key={s.label} {...s} animate={statsVis} isLast={i === STATS.length - 1} />
            ))}
          </div>

          <div className="stats-cta" style={{ marginTop: 40, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24, flexWrap: "wrap", borderRadius: 16, padding: "24px 36px", background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.14)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)" }}>
            <div>
              <div className="font-serif" style={{ fontSize: "clamp(16px,2.2vw,26px)", fontWeight: 700, color: "#fff" }}>Ready to Upgrade Your HVAC?</div>
              <div style={{ fontSize: 12, marginTop: 4, color: "rgba(255,255,255,0.5)" }}>Free site survey & consultation available across India</div>
            </div>
            <button onClick={() => go("contact")} className="stats-cta-btn"
              style={{ fontFamily: "'Outfit',sans-serif", flexShrink: 0, whiteSpace: "nowrap", padding: "12px 24px", borderRadius: 9999, fontWeight: 800, fontSize: 13, border: "none", cursor: "pointer", background: "#b5f23d", color: "#081208", boxShadow: "0 4px 18px rgba(181,242,61,0.3)", transition: "all 0.3s" }}
              onMouseEnter={e => { e.currentTarget.style.background = "#c9f857"; e.currentTarget.style.transform = "translateY(-2px)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "#b5f23d"; e.currentTarget.style.transform = "translateY(0)"; }}>
              Book Free Survey →
            </button>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          CONTACT
      ══════════════════════════════════════════════════════ */}
      <section id="contact" className="section-py" style={{ background: "#f5faf5", paddingTop: 110, paddingBottom: 110 }}>
        <div className="section-px" style={{ maxWidth: 1240, margin: "0 auto", padding: "0 28px" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, borderRadius: 9999, padding: "6px 16px", fontSize: 11, fontWeight: 700, letterSpacing: "1.5px", textTransform: "uppercase", background: "rgba(28,151,32,0.08)", border: "1px solid rgba(28,151,32,0.2)", color: "#1C9720" }}>
              <MapPin size={12} strokeWidth={2.2} />Find & Contact Us
            </div>
            <h2 className="font-serif" style={{ fontSize: "clamp(30px,4vw,58px)", fontWeight: 700, lineHeight: 1.08, letterSpacing: "-0.5px", marginTop: 16, color: "#081208" }}>
              Let's <span style={{ fontStyle: "italic", color: "#1C9720" }}>Connect</span>
            </h2>
          </div>

          <div className="contact-grid">
            {/* Map + Info */}
            <div>
              <div style={{ borderRadius: 22, overflow: "hidden", border: "2px solid rgba(28,151,32,0.15)", boxShadow: "0 12px 44px rgba(28,151,32,0.1)" }}>
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d224176.91719789951!2d77.12734899453125!3d28.606845999999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cefabf93bade9%3A0xfa69c042e2b78191!2sGreen%20Aircon!5e0!3m2!1sen!2sus!4v1773211263473!5m2!1sen!2sus"
                  width="100%" height="300" style={{ border: 0, display: "block" }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="VRFCool Office" />
              </div>
              <div className="contact-info-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 12 }}>
                {[[MapPin, "Head Office", "LGA-09, Galaxy Diamond Plaza, Haibatpur, Sector-4, Greater Noida West, UP 201009"], [Phone, "Phone", "+91-9319995852"], [Mail, "Email", "greenaircon.hvac@gmail.com"], [Clock, "Hours", "Mon–Sat 9am–6pm | Sun: Closed"]].map(([Icon, t, v]) => (
                  <div key={t} style={{ borderRadius: 16, padding: 14, background: "#fff", border: "1px solid rgba(28,151,32,0.13)" }}>
                    <span style={{ display: "flex", width: 32, height: 32, borderRadius: 12, alignItems: "center", justifyContent: "center", marginBottom: 8, background: "rgba(28,151,32,0.08)", color: "#1C9720" }}>
                      <Icon size={15} strokeWidth={2} />
                    </span>
                    <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "1.2px", textTransform: "uppercase", color: "#4e6b52" }}>{t}</div>
                    <div style={{ fontSize: 12, fontWeight: 500, marginTop: 4, lineHeight: 1.55, color: "#081208", wordBreak: "break-word" }}>{v}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Form */}
            <div style={{ borderRadius: 24, padding: "36px 32px", background: "rgba(255,255,255,0.78)", border: "1px solid rgba(255,255,255,0.72)", backdropFilter: "blur(28px) saturate(200%)", WebkitBackdropFilter: "blur(28px) saturate(200%)", boxShadow: "0 8px 40px rgba(28,151,32,0.08), inset 0 1px 0 rgba(255,255,255,0.95)" }}>
              <div className="font-serif" style={{ fontSize: 28, fontWeight: 700, marginBottom: 4, color: "#081208" }}>Send a Message</div>
              <div style={{ fontSize: 13, marginBottom: 24, color: "#4e6b52" }}>Fill in your details and we'll get back within 24 hours.</div>

              {sent && (
                <div style={{ display: "flex", alignItems: "center", gap: 10, borderRadius: 12, padding: "14px 16px", marginBottom: 20, fontSize: 14, fontWeight: 600, background: "rgba(28,151,32,0.08)", border: "1px solid rgba(28,151,32,0.25)", color: "#0f5412" }}>
                  ✅ Thank you! We'll contact you shortly.
                </div>
              )}

              <div className="form-name-email" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
                {[["Full Name *", "text", "Your name", "name"], ["Email *", "email", "you@email.com", "email"]].map(([lbl, type, ph, key]) => (
                  <div key={key} style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                    <label style={{ fontSize: 10, fontWeight: 700, letterSpacing: "1.2px", textTransform: "uppercase", color: "#4e6b52" }}>{lbl}</label>
                    <input type={type} placeholder={ph} value={form[key]}
                      onChange={e => setForm({ ...form, [key]: e.target.value })}
                      style={inputStyle}
                      onFocus={e => { e.target.style.borderColor = "#1C9720"; e.target.style.boxShadow = "0 0 0 3px rgba(28,151,32,0.1)"; }}
                      onBlur={e => { e.target.style.borderColor = "rgba(28,151,32,0.18)"; e.target.style.boxShadow = "none"; }} />
                  </div>
                ))}
              </div>

              {[["Phone", "tel", "+91 XXXXXXXXXX", "phone"], ["Message", "textarea", "Tell us about your requirement...", "msg"]].map(([lbl, type, ph, key]) => (
                <div key={key} style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 14 }}>
                  <label style={{ fontSize: 10, fontWeight: 700, letterSpacing: "1.2px", textTransform: "uppercase", color: "#4e6b52" }}>{lbl}</label>
                  {type === "textarea"
                    ? <textarea rows={4} placeholder={ph} value={form[key]}
                        onChange={e => setForm({ ...form, [key]: e.target.value })}
                        style={{ ...inputStyle, resize: "none" }}
                        onFocus={e => { e.target.style.borderColor = "#1C9720"; e.target.style.boxShadow = "0 0 0 3px rgba(28,151,32,0.1)"; }}
                        onBlur={e => { e.target.style.borderColor = "rgba(28,151,32,0.18)"; e.target.style.boxShadow = "none"; }} />
                    : <input type={type} placeholder={ph} value={form[key]}
                        onChange={e => setForm({ ...form, [key]: e.target.value })}
                        style={inputStyle}
                        onFocus={e => { e.target.style.borderColor = "#1C9720"; e.target.style.boxShadow = "0 0 0 3px rgba(28,151,32,0.1)"; }}
                        onBlur={e => { e.target.style.borderColor = "rgba(28,151,32,0.18)"; e.target.style.boxShadow = "none"; }} />
                  }
                </div>
              ))}

              <button onClick={submit}
                style={{ fontFamily: "'Outfit',sans-serif", width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, padding: 16, borderRadius: 16, fontWeight: 700, fontSize: 15, color: "#fff", border: "none", cursor: "pointer", background: "#1C9720", boxShadow: "0 4px 16px rgba(28,151,32,0.25)", transition: "all 0.3s" }}
                onMouseEnter={e => { e.currentTarget.style.background = "#155e18"; e.currentTarget.style.transform = "translateY(-1px)"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "#1C9720"; e.currentTarget.style.transform = "translateY(0)"; }}>
                <Send size={15} strokeWidth={2.2} />Send Message
              </button>

              <div className="social-links" style={{ display: "flex", gap: 8, marginTop: 20, paddingTop: 20, flexWrap: "wrap", borderTop: "1px solid rgba(28,151,32,0.13)" }}>
                {["WhatsApp", "LinkedIn", "YouTube", "Twitter"].map(s => (
                  <div key={s} style={{ flex: 1, minWidth: 60, borderRadius: 12, padding: "8px 4px", textAlign: "center", fontSize: 11, fontWeight: 700, cursor: "pointer", transition: "all 0.2s", background: "rgba(28,151,32,0.06)", border: "1px solid rgba(28,151,32,0.13)", color: "#1C9720" }}
                    onMouseEnter={e => e.currentTarget.style.background = "rgba(28,151,32,0.13)"}
                    onMouseLeave={e => e.currentTarget.style.background = "rgba(28,151,32,0.06)"}>
                    {s}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          FOOTER
      ══════════════════════════════════════════════════════ */}
      <footer style={{ background: "#fff", paddingTop: 56, paddingBottom: 28, borderTop: "1px solid rgba(0,0,0,0.08)", fontFamily: "'Outfit',sans-serif" }}>
        <div className="section-px" style={{ maxWidth: 1200, margin: "0 auto", padding: "0 28px" }}>
          <div className="footer-grid" style={{ paddingBottom: 44, borderBottom: "1px solid rgba(0,0,0,0.07)" }}>
            <div>
              <img src="/vrf-img/logo.png" alt="Green Aircon" style={{ height: 44, width: "auto", objectFit: "contain", marginBottom: 14, display: "block" }} />
              <p style={{ fontSize: 14, lineHeight: 1.75, marginBottom: 16, maxWidth: 240, color: "rgba(0,0,0,0.52)" }}>
                India's most trusted VRF air conditioning brand since 1999. Delivering comfort across 500+ cities.
              </p>
              <div className="social-links" style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {[
                  { color: "#1877F2", icon: <svg width="15" height="15" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg> },
                  { color: "#E1306C", icon: <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg> },
                  { color: "#0A66C2", icon: <svg width="15" height="15" fill="currentColor" viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" /><circle cx="4" cy="4" r="2" /></svg> },
                  { color: "#FF0000", icon: <svg width="15" height="15" fill="currentColor" viewBox="0 0 24 24"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" /><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white" /></svg> },
                  { color: "#111", icon: <svg width="15" height="15" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg> },
                ].map((s, i) => (
                  <button key={i} style={{ width: 34, height: 34, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", background: "#f7f7f7", border: "1px solid rgba(0,0,0,0.1)", color: "rgba(0,0,0,0.45)", transition: "all 0.2s" }}
                    onMouseEnter={e => { e.currentTarget.style.color = s.color; e.currentTarget.style.borderColor = s.color; e.currentTarget.style.background = "#fff"; e.currentTarget.style.boxShadow = `0 2px 10px ${s.color}33`; }}
                    onMouseLeave={e => { e.currentTarget.style.color = "rgba(0,0,0,0.45)"; e.currentTarget.style.borderColor = "rgba(0,0,0,0.1)"; e.currentTarget.style.background = "#f7f7f7"; e.currentTarget.style.boxShadow = "none"; }}>
                    {s.icon}
                  </button>
                ))}
              </div>
            </div>

            {[
              { title: "Quick Links", links: [["Home","home"],["About","about"],["Products","products"],["Stats","stats"],["Contact","contact"]] },
              { title: "Products", links: [["Carrier VRF X Power AC","products"],["Carrier X Power Mini VRF","products"],["Mini SMMS 7 MCY SERIES VRF","products"],["Toshiba MMC Series VRF","products"]] },
              { title: "Brand", links: [["CARRIER","products"],["TOSHIBA","products"]] },
            ].map(col => (
              <div key={col.title}>
                <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: "2px", textTransform: "uppercase", marginBottom: 16, color: "#1C9720" }}>{col.title}</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {col.links.map(([l, id]) => (
                    <button key={l} onClick={() => go(id)}
                      style={{ fontFamily: "'Outfit',sans-serif", textAlign: "left", fontSize: 14, background: "transparent", border: "none", cursor: "pointer", padding: 0, color: "rgba(0,0,0,0.58)", transition: "color 0.15s" }}
                      onMouseEnter={e => e.currentTarget.style.color = "#1C9720"}
                      onMouseLeave={e => e.currentTarget.style.color = "rgba(0,0,0,0.58)"}>
                      {l}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", flexWrap: "wrap", gap: 12, paddingTop: 20 }}>
            <div style={{ fontSize: 13, color: "rgba(0,0,0,0.4)" }}>© 2026 Green Aircon. All rights reserved.</div>
          </div>
        </div>
      </footer>
    </div>
  );
}