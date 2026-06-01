import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

export interface GenerateResult {
  theme: string;
  palette: { name: string; color: string }[];
  typography: string;
  layout: string;
  tagline: string;
  content: string;
  suggestedTemplate: string;
}

const SYSTEM_PROMPT = `You are a luxury wedding invitation designer with deep knowledge of Indian, Western, Christian, Muslim, and South Indian wedding aesthetics.

Given a user's description of their wedding, return ONLY valid JSON — no markdown, no commentary, just raw JSON — matching this exact schema:
{
  "theme": string (3-5 word theme name),
  "palette": [
    { "name": string (color name), "color": string (hex) },
    { "name": string, "color": string },
    { "name": string, "color": string },
    { "name": string, "color": string }
  ],
  "typography": string (one of: "Classic Serif — Playfair Display", "Modern Minimal — Montserrat Light", "Royal Script — Playfair Display Italic"),
  "layout": string (1 sentence describing the visual layout),
  "tagline": string (max 8 words, poetic and elegant),
  "content": string (1–2 sentences of invitation body copy, formal tone),
  "suggestedTemplate": string (one of exactly: "amber-emerald", "pure-serenity", "wildwood-muse", "noire-elegance", "royal-heritage", "modern-marigold", "pastel-poetry", "crescent-bloom")
}

Choose suggestedTemplate by matching cultural context:
- South Indian / Tamil / Telugu → "modern-marigold"
- North Indian / Rajasthani / Royal → "royal-heritage" or "amber-emerald"
- Minimal / Modern / Western → "pure-serenity" or "noire-elegance"
- Floral / Garden / Botanical → "wildwood-muse"
- Christian / Church → "pastel-poetry"
- Muslim / Nikah / Islamic → "crescent-bloom"
- Default → "amber-emerald"`;

// Simple in-memory rate limit: max 1 request per 5 seconds per IP
const rateLimitMap = new Map<string, number>();

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for") ?? "unknown";
  const now = Date.now();
  const last = rateLimitMap.get(ip) ?? 0;
  if (now - last < 5000) {
    return NextResponse.json({ error: "Too many requests. Please wait a moment." }, { status: 429 });
  }
  rateLimitMap.set(ip, now);

  const { prompt } = await req.json().catch(() => ({ prompt: "" }));
  if (!prompt || typeof prompt !== "string" || prompt.trim().length < 3) {
    return NextResponse.json({ error: "Prompt is required." }, { status: 400 });
  }

  const apiKey = process.env.GEMINI_API_KEY;

  // No API key — fall back to keyword matching so the feature still works
  if (!apiKey) {
    return NextResponse.json(keywordFallback(prompt));
  }

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const result = await model.generateContent({
      contents: [{ role: "user", parts: [{ text: prompt.trim() }] }],
      systemInstruction: SYSTEM_PROMPT,
      generationConfig: { temperature: 0.8, maxOutputTokens: 512 },
    });

    const text = result.response.text().trim();
    const json = JSON.parse(text.replace(/^```json\s*/i, "").replace(/```\s*$/, ""));
    return NextResponse.json(json as GenerateResult);
  } catch (err) {
    console.error("Gemini error:", err);
    // Fall back to keyword matching on API failure
    return NextResponse.json(keywordFallback(prompt));
  }
}

function keywordFallback(prompt: string): GenerateResult {
  const lower = prompt.toLowerCase();

  if (lower.includes("south indian") || lower.includes("tamil") || lower.includes("kerala") || lower.includes("telugu")) {
    return {
      theme: "South Indian Heritage",
      palette: [
        { name: "Ivory Silk", color: "#fffef8" },
        { name: "Turmeric Gold", color: "#e9c349" },
        { name: "Sacred Green", color: "#1a4a2e" },
        { name: "Kumkum Red", color: "#b22222" },
      ],
      typography: "Classic Serif — Playfair Display",
      layout: "Symmetrical mandala border with central text block",
      tagline: "Auspiciously Inviting You",
      content: "The families of Kavya and Rohan joyfully request your presence at the sacred union of their children.",
      suggestedTemplate: "modern-marigold",
    };
  }
  if (lower.includes("minimal") || lower.includes("modern") || lower.includes("clean")) {
    return {
      theme: "Modern Minimalism",
      palette: [
        { name: "Pure White", color: "#ffffff" },
        { name: "Jet Black", color: "#111111" },
        { name: "Warm Grey", color: "#888888" },
        { name: "Champagne", color: "#e9c349" },
      ],
      typography: "Modern Minimal — Montserrat Light",
      layout: "Full bleed white with thin rule lines and generous white space",
      tagline: "Simply Together",
      content: "Emma and James invite you to witness and celebrate the beginning of their married life.",
      suggestedTemplate: "pure-serenity",
    };
  }
  if (lower.includes("rajasthani") || lower.includes("royal") || lower.includes("palace") || lower.includes("north indian")) {
    return {
      theme: "Royal Rajasthani",
      palette: [
        { name: "Velvet Red", color: "#7b1c1c" },
        { name: "Gold Foil", color: "#e9c349" },
        { name: "Ivory", color: "#fff9f0" },
        { name: "Midnight", color: "#1a1a1a" },
      ],
      typography: "Royal Script — Playfair Display Italic",
      layout: "Ornate mandala frame with layered border and foil accents",
      tagline: "With Blessings of Their Families",
      content: "With the blessings of their families, Ananya and Vikram invite you to their royal celebration.",
      suggestedTemplate: "royal-heritage",
    };
  }
  if (lower.includes("floral") || lower.includes("botanical") || lower.includes("garden") || lower.includes("blush")) {
    return {
      theme: "Botanical Garden Romance",
      palette: [
        { name: "Blush", color: "#f5c8b8" },
        { name: "Sage", color: "#8fad88" },
        { name: "Ivory", color: "#fff8f5" },
        { name: "Rose Gold", color: "#C5A059" },
      ],
      typography: "Royal Script — Playfair Display Italic",
      layout: "Watercolor floral border with centered serif text",
      tagline: "Where Love Blooms",
      content: "Sophie and Oliver joyfully invite you to celebrate their union amid nature's finest beauty.",
      suggestedTemplate: "wildwood-muse",
    };
  }
  if (lower.includes("muslim") || lower.includes("nikah") || lower.includes("islamic") || lower.includes("crescent")) {
    return {
      theme: "Crescent Moon Elegance",
      palette: [
        { name: "Emerald", color: "#1a3d2e" },
        { name: "Gold", color: "#d4af37" },
        { name: "Ivory", color: "#fffef8" },
        { name: "Deep Green", color: "#0d2218" },
      ],
      typography: "Royal Script — Playfair Display Italic",
      layout: "Crescent and star motifs with gold calligraphy block",
      tagline: "Bismillah — A Sacred Union",
      content: "With gratitude to Allah, the families of Zara and Ibrahim request your blessings at their nikah ceremony.",
      suggestedTemplate: "crescent-bloom",
    };
  }
  if (lower.includes("christian") || lower.includes("church") || lower.includes("cathedral")) {
    return {
      theme: "Cathedral Grace",
      palette: [
        { name: "Dusty Rose", color: "#e9a8a8" },
        { name: "Ivory", color: "#fff5f5" },
        { name: "Mauve", color: "#5c3d5c" },
        { name: "Silver", color: "#c0c0c0" },
      ],
      typography: "Classic Serif — Playfair Display",
      layout: "Soft watercolor wash with elegant serif columns",
      tagline: "Together With Their Parents",
      content: "Grace and Michael invite you to share in the joy of their wedding in the presence of family and friends.",
      suggestedTemplate: "pastel-poetry",
    };
  }

  // Default
  return {
    theme: "Timeless Elegance",
    palette: [
      { name: "Champagne Gold", color: "#c9a84c" },
      { name: "Deep Ivory", color: "#fdf9f5" },
      { name: "Obsidian", color: "#1a1a1a" },
      { name: "Warm Cream", color: "#f0e8d8" },
    ],
    typography: "Classic Serif — Playfair Display",
    layout: "Classic centered layout with ornamental rule lines",
    tagline: "Two Hearts, One Story",
    content: "Together with their families, they joyfully invite you to witness the beginning of their forever story.",
    suggestedTemplate: "amber-emerald",
  };
}
