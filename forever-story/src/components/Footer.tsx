"use client";

import Image from "next/image";
import Link from "next/link";

const STUDIO_LINKS = [
  { label: "Templates", href: "/templates" },
  { label: "AI Generator", href: "/ai-generate" },
  { label: "Pricing", href: "#" },
  { label: "Examples", href: "#" },
];

const SUPPORT_LINKS = [
  { label: "FAQ", href: "#" },
  { label: "Contact", href: "#" },
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Service", href: "#" },
];

const SOCIAL_LINKS = [
  { label: "Instagram", href: "#" },
  { label: "Pinterest", href: "#" },
  { label: "Facebook", href: "#" },
];

export default function Footer() {
  return (
    <footer>

      {/* ── Image Banner ────────────────────────────────────────────────── */}
      <div className="relative overflow-hidden" style={{ height: 340 }}>
        <Image
          src="https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1600&q=90"
          alt="Newlywed couple in golden light"
          fill
          className="object-cover object-center"
        />

        {/* Light overlay — preserves photo richness */}
        <div className="absolute inset-0" style={{ background: "rgba(8,5,3,0.30)" }} />
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 80% 100% at 50% 100%, rgba(8,5,3,0.40) 0%, transparent 70%)" }} />
        <div className="absolute top-0 left-0 right-0 h-20" style={{ background: "linear-gradient(to bottom, rgba(8,5,3,0.20), transparent)" }} />

        {/* CTA content */}
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
          <p className="text-[10px] font-montserrat font-bold uppercase tracking-[0.35em] text-[#e9c349] mb-4">
            Begin Your Journey
          </p>
          <h2
            className="font-playfair text-3xl md:text-5xl font-medium text-white mb-8 leading-tight"
          >
            Your Story Awaits
          </h2>

          {/* Gold divider */}
          <div className="flex items-center gap-4 mb-8">
            <div className="h-px w-16" style={{ background: "linear-gradient(to right, transparent, #e9c349)" }} />
            <span style={{ color: "#e9c349", fontSize: 10 }}>◆</span>
            <div className="h-px w-16" style={{ background: "linear-gradient(to left, transparent, #e9c349)" }} />
          </div>

          <Link
            href="/templates"
            className="shimmer-btn"
            style={{
              background: "linear-gradient(135deg, #ffe088 0%, #e9c349 100%)",
              color: "#241a00",
              padding: "13px 36px",
              fontSize: 10,
              fontFamily: "var(--font-montserrat)",
              fontWeight: 700,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              textDecoration: "none",
              display: "inline-block",
              borderRadius: 3,
              boxShadow: "0 8px 28px rgba(233,195,73,0.35)",
            }}
          >
            Explore Templates
          </Link>
        </div>
      </div>

      {/* ── Footer Body ─────────────────────────────────────────────────── */}
      <div style={{ background: "#111009", borderTop: "1px solid rgba(255,255,255,0.06)" }}>

        {/* Main grid */}
        <div className="max-w-6xl mx-auto px-6 md:px-20 py-16 grid grid-cols-1 md:grid-cols-12 gap-12">

          {/* Brand column */}
          <div className="md:col-span-5">
            <Link
              href="/"
              className="font-playfair text-2xl font-semibold"
              style={{
                background: "linear-gradient(135deg, #c9a84c 0%, #f0d080 40%, #c9a84c 80%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                textDecoration: "none",
                display: "inline-block",
              }}
            >
              Forever Story
            </Link>
            <p className="mt-5 text-sm font-montserrat font-light leading-relaxed max-w-xs"
              style={{ color: "rgba(255,255,255,0.35)" }}>
              Luxury digital wedding invitations crafted for couples who believe their love story deserves an equally extraordinary introduction.
            </p>

            {/* Social links */}
            <div className="flex gap-5 mt-8">
              {SOCIAL_LINKS.map((s) => (
                <Link
                  key={s.label}
                  href={s.href}
                  className="text-[9px] font-montserrat font-bold uppercase tracking-[0.18em] transition-colors duration-200"
                  style={{ color: "rgba(255,255,255,0.25)", textDecoration: "none" }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "#e9c349"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.25)"; }}
                >
                  {s.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Studio links */}
          <div className="md:col-span-3">
            <p className="text-[9px] font-montserrat font-bold uppercase tracking-[0.22em] mb-6"
              style={{ color: "#e9c349" }}>
              Studio
            </p>
            <div className="flex flex-col gap-3">
              {STUDIO_LINKS.map((l) => (
                <Link
                  key={l.label}
                  href={l.href}
                  className="text-sm font-montserrat font-light transition-colors duration-200"
                  style={{ color: "rgba(255,255,255,0.4)", textDecoration: "none" }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.85)"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.4)"; }}
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Support links */}
          <div className="md:col-span-4">
            <p className="text-[9px] font-montserrat font-bold uppercase tracking-[0.22em] mb-6"
              style={{ color: "#e9c349" }}>
              Support
            </p>
            <div className="flex flex-col gap-3">
              {SUPPORT_LINKS.map((l) => (
                <Link
                  key={l.label}
                  href={l.href}
                  className="text-sm font-montserrat font-light transition-colors duration-200"
                  style={{ color: "rgba(255,255,255,0.4)", textDecoration: "none" }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.85)"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.4)"; }}
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="max-w-6xl mx-auto px-6 md:px-20 pb-10 flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderTop: "1px solid rgba(255,255,255,0.07)", paddingTop: 28 }}>
          <p className="text-xs font-montserrat font-light"
            style={{ color: "rgba(255,255,255,0.2)" }}>
            © {new Date().getFullYear()} Forever Story. A Legacy of Love.
          </p>
          <div className="flex items-center gap-2">
            <span style={{ color: "#e9c349", fontSize: 10 }}>◆</span>
            <span className="text-[9px] font-montserrat font-bold uppercase tracking-[0.2em]"
              style={{ color: "rgba(255,255,255,0.15)" }}>
              Crafted with elegance
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
