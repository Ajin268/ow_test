import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { templates } from "@/lib/templates";

const featuredTemplates = templates.slice(0, 4);

const features = [
  {
    tag: "Precision Visuals",
    title: "Real-time Preview",
    desc: "Witness your creation come to life instantly as you type.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
  {
    tag: "Effortless Hosting",
    title: "RSVP Management",
    desc: "Sophisticated tracking of your guest list, dietary requirements, and messages.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" />
      </svg>
    ),
  },
  {
    tag: "Visual Storytelling",
    title: "Photo Upload",
    desc: "Incorporate your engagement portraits in stunning high-resolution gallery formats.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" /><circle cx="12" cy="13" r="4" />
      </svg>
    ),
  },
  {
    tag: "Hybrid Elegance",
    title: "QR Integration",
    desc: "Seamless transition from physical paper to digital experience with branded QR codes.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="3" y="14" width="7" height="7" />
        <line x1="14" y1="14" x2="14" y2="14" /><line x1="17" y1="14" x2="17" y2="14" /><line x1="20" y1="14" x2="20" y2="14" />
        <line x1="14" y1="17" x2="14" y2="17" /><line x1="17" y1="17" x2="17" y2="17" /><line x1="20" y1="17" x2="20" y2="17" />
        <line x1="14" y1="20" x2="14" y2="20" /><line x1="17" y1="20" x2="17" y2="20" /><line x1="20" y1="20" x2="20" y2="20" />
      </svg>
    ),
  },
  {
    tag: "Universal Connection",
    title: "Global Reach",
    desc: "Send your invitation across borders instantly with multi-language support.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
  },
  {
    tag: "Sensory Immersion",
    title: "Ambient Sound",
    desc: "Curate the auditory atmosphere with licensed high-fidelity orchestral scores.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 18V5l12-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="18" cy="16" r="3" />
      </svg>
    ),
  },
];

export default function HomePage() {
  return (
    <>
      <Navbar />

      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <header className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">

        {/* Background image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1920&q=90"
            alt="Bride and groom at elegant wedding ceremony"
            fill
            className="object-cover object-center scale-105"
            priority
          />
          {/* Base scrim — enough contrast without killing the image */}
          <div className="absolute inset-0" style={{ background: "rgba(8,5,3,0.48)" }} />
          {/* Center darkening — targets exactly where text sits */}
          <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 70% 60% at 50% 42%, rgba(0,0,0,0.35) 0%, transparent 100%)" }} />
          {/* Bottom gradient — feathers cleanly into page color */}
          <div className="absolute bottom-0 left-0 right-0 h-56" style={{ background: "linear-gradient(to bottom, transparent 0%, #fdf9f5 100%)" }} />
          {/* Subtle ambient gold glow behind headline */}
          <div className="absolute inset-0 ambient-glow pointer-events-none opacity-40" />
        </div>

        {/* ── Hero Content ── */}
        <div className="relative z-10 text-center px-6 md:px-20 max-w-5xl mx-auto -mt-16">

          {/* Eyebrow badge */}
          <div className="inline-flex items-center gap-3 mb-8 px-5 py-2 rounded-full"
            style={{ background: "rgba(233,195,73,0.12)", border: "1px solid rgba(233,195,73,0.35)", backdropFilter: "blur(8px)" }}>
            <span className="w-1.5 h-1.5 rounded-full bg-[#e9c349] opacity-90" />
            <p className="text-[10px] font-montserrat font-bold uppercase tracking-[0.32em] text-[#ffe088]">
              Luxury Digital Invitations
            </p>
            <span className="w-1.5 h-1.5 rounded-full bg-[#e9c349] opacity-90" />
          </div>

          {/* Headline */}
          <h1
            className="font-playfair text-6xl md:text-8xl font-medium mb-5 leading-[1.06] text-white"
            style={{ textShadow: "0 2px 20px rgba(0,0,0,0.45)" }}
          >
            Craft Your{" "}
            <em className="italic font-normal" style={{ color: "#ffe088" }}>Forever Story</em>
          </h1>

          {/* Gold rule */}
          <div className="flex items-center justify-center gap-4 mb-7">
            <div className="h-px w-20 bg-gradient-to-r from-transparent to-[#e9c349]" />
            <span style={{ color: "#e9c349", fontSize: 12 }}>◆</span>
            <div className="h-px w-20 bg-gradient-to-l from-transparent to-[#e9c349]" />
          </div>

          {/* Subtitle */}
          <p
            className="text-lg md:text-xl mb-12 max-w-2xl mx-auto font-montserrat font-light leading-relaxed"
            style={{ color: "rgba(255,255,255,0.92)", textShadow: "0 1px 12px rgba(0,0,0,0.4)" }}
          >
            Customize exquisite wedding invitations that capture your unique
            legacy through modern artistry and timeless elegance.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5 mb-16">
            <Link
              href="/templates"
              className="shimmer-btn"
              style={{
                background: "linear-gradient(135deg, #ffe088 0%, #e9c349 100%)",
                color: "#241a00",
                padding: "16px 40px",
                fontSize: 11,
                fontFamily: "var(--font-montserrat)",
                fontWeight: 700,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                textDecoration: "none",
                display: "inline-block",
                boxShadow: "0 8px 32px rgba(233,195,73,0.35), 0 2px 8px rgba(0,0,0,0.3)",
                borderRadius: 4,
                transition: "transform 0.2s, box-shadow 0.2s",
              }}
            >
              Explore Templates
            </Link>
            <Link
              href="/ai-generate"
              style={{
                border: "1.5px solid rgba(255,255,255,0.55)",
                color: "#fff",
                padding: "15px 40px",
                fontSize: 11,
                fontFamily: "var(--font-montserrat)",
                fontWeight: 700,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                textDecoration: "none",
                display: "inline-block",
                backdropFilter: "blur(8px)",
                background: "rgba(255,255,255,0.07)",
                borderRadius: 4,
                transition: "all 0.2s",
              }}
            >
              ✦ AI Generator
            </Link>
          </div>

          {/* Social proof stats */}
          <div className="flex items-center justify-center gap-10 md:gap-16">
            {[
              { num: "50+", label: "Templates" },
              { num: "10K+", label: "Couples" },
              { num: "4.9 ★", label: "Rating" },
            ].map((stat, i) => (
              <div key={stat.label} className="text-center" style={{ opacity: 0.85 }}>
                {i > 0 && <></>}
                <p className="font-playfair text-2xl text-white font-semibold">
                  {stat.num}
                </p>
                <p className="text-[9px] font-montserrat font-bold uppercase tracking-[0.2em] text-white/50 mt-1">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-[4.5rem] left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce z-10">
          <span className="text-[9px] font-montserrat font-bold uppercase tracking-[0.2em] text-white/35">
            Scroll
          </span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5">
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </div>

        {/* Floating invitation card */}
        <div className="absolute bottom-28 right-14 hidden lg:block animate-float z-10">
          <div
            className="paper-texture"
            style={{
              background: "#fdf9f5",
              padding: 20,
              width: 200,
              transform: "rotate(10deg)",
              boxShadow: "0 24px 60px rgba(0,0,0,0.45), 0 4px 12px rgba(0,0,0,0.2)",
              border: "1px solid rgba(196,199,199,0.25)",
            }}
          >
            <div style={{ height: 120, overflow: "hidden", marginBottom: 12 }}>
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDGFBZRL3FK9H35e8HEb_lQoPwlw6hUEtnrclohDnorcPBfQ87ALYcOTadqkymrRW576C7irbf54abKBoiBlFNIofd3JKR1r27_bTBbv0T7ZQ_n3-fs7dIr2Id7DxHDwZCxyuWVBNp89SFKwcmrffrzJqjNb4zOOpXFXFxVOLNsYwrOfqoeZ_L_gBUqhrq1KIJy8g_nDaGMS4_-RKVD4_TYCj8yg7clwZWaRy5lOvVAkY39_NFAJkhGcmw-bhuE4bXsXJ5_-zRhK4o"
                alt="Sample invitation"
                width={200}
                height={120}
                className="w-full h-full object-cover"
              />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
              <div style={{ height: 6, width: "75%", background: "#e6e2de", borderRadius: 2 }} />
              <div style={{ height: 6, width: "55%", background: "#e6e2de", borderRadius: 2 }} />
            </div>
            {/* Gold badge */}
            <div style={{
              position: "absolute", top: -10, left: -10,
              background: "#e9c349", color: "#241a00",
              fontSize: 8, fontWeight: 700, letterSpacing: "0.1em",
              padding: "4px 8px", borderRadius: 3,
              textTransform: "uppercase",
              boxShadow: "0 2px 8px rgba(233,195,73,0.4)",
            }}>
              New
            </div>
          </div>
        </div>
      </header>

      {/* ── Featured Templates ────────────────────────────────────────── */}
      <section className="py-32 px-6 md:px-20 container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-14 gap-6">
          <div>
            <h2 className="font-playfair text-4xl md:text-5xl font-semibold text-[#1a1a1a] mb-3">
              The Collection
            </h2>
            <div className="w-16 h-1 bg-[#e9c349]" />
          </div>
          <Link
            href="/templates"
            className="text-[11px] font-montserrat font-bold uppercase tracking-widest text-[#735c00] border-b border-[#735c00] pb-1 hover:text-[#1a1a1a] hover:border-[#1a1a1a] transition-colors"
          >
            View All Templates →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredTemplates.map((tpl) => (
            <Link key={tpl.id} href={`/editor/${tpl.id}`} className="group cursor-pointer">
              <div className="aspect-[3/4] overflow-hidden bg-[#f1ede9] mb-5 border border-transparent hover:border-[#e9c349] shadow-sm hover:shadow-2xl hover:scale-[1.02] transition-all duration-500">
                <Image
                  src={tpl.previewImage}
                  alt={tpl.name}
                  width={400}
                  height={533}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <h3 className="font-playfair text-xl font-semibold text-[#1a1a1a] mb-1">
                {tpl.name}
              </h3>
              <p className="text-[11px] font-montserrat font-bold uppercase tracking-widest text-[#747878]">
                {tpl.category}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* ── AI Generator CTA ─────────────────────────────────────────── */}
      <section className="py-24 px-6 md:px-20 bg-[#1a1a1a] text-white">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-[11px] font-montserrat font-bold uppercase tracking-[0.25em] text-[#e9c349] mb-4 block">
              AI-Powered Design
            </span>
            <h2 className="font-playfair text-4xl md:text-5xl font-medium mb-6 leading-tight">
              Describe Your Dream. We'll Design It.
            </h2>
            <p className="text-white/70 font-montserrat leading-relaxed mb-8">
              Type a prompt like{" "}
              <em className="text-[#e9c349]">
                "Luxury South Indian wedding with gold floral motifs"
              </em>{" "}
              and our AI will generate a complete theme — color palette,
              typography, layout style, and invitation content.
            </p>
            <Link
              href="/ai-generate"
              className="inline-block bg-[#e9c349] text-[#1a1a1a] px-10 py-4 text-[11px] font-montserrat font-bold uppercase tracking-[0.15em] hover:opacity-90 transition-opacity shimmer-btn"
            >
              Try AI Generator
            </Link>
          </div>
          <div className="bg-[#252525] p-6 border border-[#333]">
            <p className="text-[11px] text-[#666] font-montserrat uppercase tracking-widest mb-3">
              Your Prompt
            </p>
            <p className="text-white/80 font-playfair italic text-lg mb-6">
              "Luxury South Indian wedding invitation with gold floral theme and
              ivory background..."
            </p>
            <div className="space-y-3">
              {["Color Palette", "Typography Style", "Layout Theme", "Invitation Content"].map((label, i) => (
                <div key={label} className="flex items-center gap-3">
                  <div
                    className="w-2 h-2 rounded-full bg-[#e9c349]"
                    style={{ opacity: 0.4 + i * 0.2 }}
                  />
                  <span className="text-sm text-white/50 font-montserrat">
                    {label} <span className="text-[#e9c349]">generated ✓</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Features ─────────────────────────────────────────────────── */}
      <section className="py-32 px-6 md:px-20 bg-[#fdf9f5]">
        <div className="max-w-6xl mx-auto">

          {/* Section header */}
          <div className="text-center mb-20">
            <p className="text-[10px] font-montserrat font-bold uppercase tracking-[0.35em] text-[#e9c349] mb-5">
              The Studio Suite
            </p>
            <h2 className="font-playfair text-4xl md:text-5xl font-semibold text-[#1a1a1a] mb-5">
              Everything You Need
            </h2>
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="h-px w-16" style={{ background: "linear-gradient(to right, transparent, #e9c349)" }} />
              <span style={{ color: "#e9c349", fontSize: 10 }}>◆</span>
              <div className="h-px w-16" style={{ background: "linear-gradient(to left, transparent, #e9c349)" }} />
            </div>
            <p className="text-sm font-montserrat text-[#666] max-w-sm mx-auto leading-relaxed">
              Elevating the digital experience to match the prestige of your union.
            </p>
          </div>

          {/* Grid — 1px gaps act as dividers */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#dedad6]">
            {features.map((f, i) => (
              <div
                key={f.title}
                className="relative bg-[#fdf9f5] p-10 group hover:bg-white transition-colors duration-300 overflow-hidden"
              >
                {/* Gold top reveal on hover */}
                <div
                  className="absolute top-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: "linear-gradient(to right, transparent, #e9c349, transparent)" }}
                />

                {/* Icon box */}
                <div
                  className="w-11 h-11 flex items-center justify-center mb-7"
                  style={{
                    background: "rgba(233,195,73,0.08)",
                    border: "1px solid rgba(233,195,73,0.30)",
                    color: "#c9a84c",
                  }}
                >
                  {f.icon}
                </div>

                {/* Eyebrow tag */}
                <p className="text-[9px] font-montserrat font-bold uppercase tracking-[0.28em] text-[#e9c349] mb-3">
                  {f.tag}
                </p>

                {/* Title */}
                <h3 className="font-playfair text-xl font-semibold text-[#1a1a1a] mb-3 leading-snug">
                  {f.title}
                </h3>

                {/* Description */}
                <p className="text-sm font-montserrat text-[#666] leading-relaxed">
                  {f.desc}
                </p>

                {/* Ghost number */}
                <span
                  className="absolute bottom-6 right-8 font-playfair font-bold leading-none select-none pointer-events-none"
                  style={{ fontSize: 64, color: "rgba(201,168,76,0.07)" }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonial ──────────────────────────────────────────────── */}
      <section className="py-32 px-6 md:px-20 bg-[#e6e2de]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-[11px] font-montserrat font-bold uppercase tracking-[0.25em] text-[#747878] mb-12">
            Voices of Love
          </h2>
          <div className="relative">
            <span className="font-playfair text-[120px] leading-none text-[#735c00]/10 absolute -top-10 -left-16 pointer-events-none select-none">
              "
            </span>
            <p className="font-playfair text-2xl md:text-3xl italic text-[#1a1a1a] font-medium leading-snug mb-10 relative z-10">
              "Forever Story didn't just provide an invitation; they provided a
              digital keepsake that our guests still talk about months later. The
              attention to typography in a digital space is unmatched."
            </p>
            <div className="flex flex-col items-center gap-3">
              <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#ffe088] p-0.5">
                <Image
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCwEtfbZc2AZ0_ozkXYHW0t8YSABAVrvYZuqn_hjIfY-BU8hrzPHkmXfNfToFFkk85yL5eFaJag61W38vWlavwzhldiivaazs2Nos26g23wZKLdftdtqbtzkmQtshzWD81JyydbPte5n5UL6mVYDpDVsdCAQcUwXGTeBaA27jsIeoOZOG1YKkBH8mZwqu6ZmXfEb9Zry4r9MUf9Y9g0b9Hq3C8oR_cL-xZBjFVeGDKz7Y5m_qmObDe5AaGJqvKcQovZkvUhGp4BDT0"
                  alt="Eleanor Rigby"
                  width={60}
                  height={60}
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              <div>
                <h4 className="font-playfair text-lg font-semibold text-[#1a1a1a]">
                  Eleanor Rigby
                </h4>
                <p className="text-[11px] font-montserrat font-bold uppercase tracking-widest text-[#747878]">
                  Bride, June 2024
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
