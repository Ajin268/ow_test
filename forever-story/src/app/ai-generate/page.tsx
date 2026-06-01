"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { templates } from "@/lib/templates";
import type { GenerateResult as AIResult } from "@/app/api/generate/route";

const EXAMPLE_PROMPTS = [
  "Luxury South Indian wedding with gold floral motifs on ivory",
  "Modern minimalist wedding in black and white, sans-serif typography",
  "Royal Rajasthani wedding with deep red velvet and gold embossing",
  "Botanical garden wedding with soft blush tones and watercolor florals",
  "Muslim nikah ceremony invitation with crescent moon and star motifs",
  "Christian church wedding with ivory, dusty rose and silver accents",
];

export default function AIGeneratePage() {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AIResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setResult(null);
    setError(null);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: prompt.trim() }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Generation failed");
      setResult(data as AIResult);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const suggestedTpl = result
    ? templates.find((t) => t.id === result.suggestedTemplate)
    : null;

  return (
    <>
      <Navbar />

      {/* Header */}
      <div className="pt-32 pb-16 px-6 md:px-20 bg-[#1a1a1a] text-white">
        <span className="text-[11px] font-montserrat font-bold uppercase tracking-[0.25em] text-[#e9c349] mb-3 block">
          AI-Powered
        </span>
        <h1 className="font-playfair text-5xl md:text-6xl font-medium mb-4">
          Wedding Card Generator
        </h1>
        <p className="text-white/70 font-montserrat max-w-xl">
          Describe your dream wedding invitation in plain words. Our AI will
          suggest a complete theme, palette, typography, and content.
        </p>
      </div>

      <main className="py-20 px-6 md:px-20 bg-[#fdf9f5] min-h-screen">
        <div className="max-w-3xl mx-auto">

          {/* Prompt Input */}
          <div className="mb-6">
            <label className="text-[11px] font-montserrat font-bold uppercase tracking-[0.15em] text-[#1a1a1a] mb-3 block">
              Describe Your Invitation
            </label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleGenerate(); } }}
              rows={3}
              placeholder="e.g. Luxury South Indian wedding with gold floral motifs on an ivory background..."
              className="w-full bg-white border border-[#c4c7c7] p-5 text-[#1a1a1a] font-montserrat text-base outline-none focus:border-[#e9c349] transition-colors resize-none placeholder:text-[#999]"
            />
          </div>

          {/* Example prompts */}
          <div className="mb-8">
            <p className="text-[10px] font-montserrat font-bold uppercase tracking-widest text-[#747878] mb-3">
              Try an example
            </p>
            <div className="flex flex-wrap gap-2">
              {EXAMPLE_PROMPTS.map((p) => (
                <button
                  key={p}
                  onClick={() => setPrompt(p)}
                  className="text-[11px] font-montserrat px-3 py-1.5 border border-[#c4c7c7] text-[#555] hover:border-[#e9c349] hover:text-[#1a1a1a] transition-colors"
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={loading || !prompt.trim()}
            className="w-full bg-[#1a1a1a] text-white py-5 text-[11px] font-montserrat font-bold uppercase tracking-[0.2em] hover:bg-[#333] transition-colors disabled:opacity-40 disabled:cursor-not-allowed shimmer-btn"
          >
            {loading ? "Generating Your Theme..." : "Generate Design →"}
          </button>

          {/* Error state */}
          {error && (
            <div className="mt-6 p-4 border border-red-200 bg-red-50 text-red-700 text-sm font-montserrat">
              {error}
            </div>
          )}

          {/* Loading state */}
          {loading && (
            <div className="mt-10 space-y-3">
              {["Analysing your vision", "Building colour palette", "Selecting typography", "Crafting invitation content"].map((step, i) => (
                <div key={step} className="flex items-center gap-3 text-sm font-montserrat text-[#555]">
                  <div
                    className="w-4 h-4 border-2 border-[#e9c349] border-t-transparent rounded-full animate-spin"
                    style={{ animationDelay: `${i * 0.2}s` }}
                  />
                  {step}…
                </div>
              ))}
            </div>
          )}

          {/* Result */}
          {result && (
            <div className="mt-12 space-y-8">
              <div className="border border-[#c4c7c7] p-8 bg-white">
                <h2 className="font-playfair text-2xl font-semibold text-[#1a1a1a] mb-6">
                  {result.theme}
                </h2>

                {/* Palette */}
                <div className="mb-6">
                  <p className="text-[10px] font-montserrat font-bold uppercase tracking-widest text-[#747878] mb-3">
                    Color Palette
                  </p>
                  <div className="flex gap-3 flex-wrap">
                    {result.palette.map((p) => (
                      <div key={p.name} className="flex flex-col items-center gap-1">
                        <div
                          className="w-14 h-14 border border-[#e6e2de]"
                          style={{ background: p.color }}
                        />
                        <span className="text-[10px] font-montserrat text-[#555]">
                          {p.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <p className="text-[10px] font-montserrat font-bold uppercase tracking-widest text-[#747878] mb-1">
                      Typography
                    </p>
                    <p className="text-sm font-montserrat text-[#1a1a1a]">
                      {result.typography}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-montserrat font-bold uppercase tracking-widest text-[#747878] mb-1">
                      Layout Style
                    </p>
                    <p className="text-sm font-montserrat text-[#1a1a1a]">
                      {result.layout}
                    </p>
                  </div>
                  <div className="md:col-span-2">
                    <p className="text-[10px] font-montserrat font-bold uppercase tracking-widest text-[#747878] mb-1">
                      Suggested Opening Line
                    </p>
                    <p className="font-playfair italic text-[#1a1a1a] text-lg">
                      "{result.content}"
                    </p>
                  </div>
                </div>
              </div>

              {/* Suggested template CTA */}
              {suggestedTpl && (
                <div className="bg-[#1a1a1a] text-white p-8 flex flex-col md:flex-row items-center gap-8">
                  <img
                    src={suggestedTpl.previewImage}
                    alt={suggestedTpl.name}
                    className="w-32 h-40 object-cover border-2 border-[#e9c349] flex-shrink-0"
                  />
                  <div className="flex-1">
                    <p className="text-[10px] font-montserrat font-bold uppercase tracking-widest text-[#e9c349] mb-2">
                      Closest Match
                    </p>
                    <h3 className="font-playfair text-2xl font-medium mb-2">
                      {suggestedTpl.name}
                    </h3>
                    <p className="text-white/60 text-sm font-montserrat mb-6">
                      {suggestedTpl.description}
                    </p>
                    <Link
                      href={`/editor/${suggestedTpl.id}`}
                      className="inline-block bg-[#e9c349] text-[#1a1a1a] px-8 py-3 text-[11px] font-montserrat font-bold uppercase tracking-[0.15em] hover:opacity-90 transition-opacity"
                    >
                      Customize This Template →
                    </Link>
                  </div>
                </div>
              )}

              <button
                onClick={() => { setResult(null); setPrompt(""); }}
                className="text-[11px] font-montserrat font-bold uppercase tracking-widest text-[#747878] hover:text-[#1a1a1a] transition-colors border-b border-[#c4c7c7] pb-0.5"
              >
                ← Try Another Prompt
              </button>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}
