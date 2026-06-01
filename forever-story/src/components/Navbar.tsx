"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 grid grid-cols-3 items-center px-6 md:px-20 h-20 transition-all duration-300
        bg-[#fdf9f5]/90 backdrop-blur-xl border-b border-[#c4c7c7]/30
        ${scrolled ? "shadow-lg" : ""}`}
    >
      <Link
        href="/"
        className="font-playfair text-2xl font-semibold text-[#1a1a1a] tracking-tighter"
      >
        Forever Story
      </Link>

      <div className="hidden md:flex items-center gap-10 justify-center">
        <Link
          href="/templates"
          className="text-[11px] font-montserrat font-bold uppercase tracking-widest text-[#1a1a1a] hover:text-[#735c00] transition-colors"
        >
          Templates
        </Link>
        <Link
          href="/ai-generate"
          className="text-[11px] font-montserrat font-bold uppercase tracking-widest text-[#1a1a1a] hover:text-[#735c00] transition-colors"
        >
          AI Generator
        </Link>
      </div>

      <div className="flex items-center gap-4 justify-self-end">
        <Link
          href="/templates"
          className="hidden md:block bg-[#1a1a1a] text-white px-8 py-3 text-[11px] font-montserrat font-bold uppercase tracking-[0.15em] hover:scale-95 transition-transform shimmer-btn"
        >
          Create Invitation
        </Link>
        {/* Mobile menu icon */}
        <button className="md:hidden flex flex-col gap-1.5 p-2" aria-label="Menu">
          <span className="w-5 h-0.5 bg-[#1a1a1a]" />
          <span className="w-5 h-0.5 bg-[#1a1a1a]" />
          <span className="w-5 h-0.5 bg-[#1a1a1a]" />
        </button>
      </div>
    </nav>
  );
}
