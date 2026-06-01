"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { templates, categories, type TemplateCategory } from "@/lib/templates";

export default function TemplatesPage() {
  const [active, setActive] = useState<TemplateCategory | "All">("All");

  const filtered =
    active === "All" ? templates : templates.filter((t) => t.category === active);

  return (
    <>
      <Navbar />

      {/* Header */}
      <div className="pt-32 pb-16 px-6 md:px-20 bg-[#fdf9f5] border-b border-[#e6e2de]">
        <span className="text-[11px] font-montserrat font-bold uppercase tracking-[0.25em] text-[#735c00] mb-3 block">
          Browse
        </span>
        <h1 className="font-playfair text-5xl md:text-6xl font-semibold text-[#1a1a1a] mb-4">
          Template Library
        </h1>
        <p className="text-[#333] font-montserrat max-w-xl">
          {templates.length} premium wedding invitation templates across{" "}
          {categories.length} categories. Click any template to start editing.
        </p>
      </div>

      {/* Filter bar */}
      <div className="sticky top-20 z-40 bg-[#fdf9f5]/95 backdrop-blur border-b border-[#e6e2de] px-6 md:px-20 py-4 flex gap-6 overflow-x-auto">
        {(["All", ...categories] as const).map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat as TemplateCategory | "All")}
            className={`whitespace-nowrap text-[11px] font-montserrat font-bold uppercase tracking-widest pb-1 transition-colors
              ${active === cat
                ? "text-[#1a1a1a] border-b-2 border-[#1a1a1a]"
                : "text-[#747878] hover:text-[#1a1a1a]"
              }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <main className="py-20 px-6 md:px-20 bg-[#fdf9f5] min-h-screen">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filtered.map((tpl) => (
            <Link key={tpl.id} href={`/editor/${tpl.id}`} className="group">
              {/* Card */}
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
              <p className="text-[11px] font-montserrat font-bold uppercase tracking-widest text-[#747878] mb-2">
                {tpl.category}
              </p>
              <p className="text-sm text-[#555] font-montserrat leading-snug">
                {tpl.description}
              </p>
              <div className="mt-4 flex items-center gap-2">
                {[tpl.colorPalette.primary, tpl.colorPalette.accent, tpl.colorPalette.cardBg].map((c, i) => (
                  <span
                    key={i}
                    className="w-5 h-5 rounded-full border border-[#c4c7c7]/50 inline-block"
                    style={{ background: c }}
                  />
                ))}
                <span className="ml-auto text-[10px] font-montserrat font-bold uppercase tracking-wider text-[#e9c349] opacity-0 group-hover:opacity-100 transition-opacity">
                  Customize →
                </span>
              </div>
            </Link>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-24 text-[#747878] font-montserrat">
            No templates found in this category yet.
          </div>
        )}
      </main>

      <Footer />
    </>
  );
}
