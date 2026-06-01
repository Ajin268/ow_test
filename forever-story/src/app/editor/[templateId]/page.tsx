"use client";

import { use, useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import QRCode from "react-qr-code";
import InvitationCard, { type CardState as EditorState } from "@/components/InvitationCard";
import { getTemplateById, templates, type Template } from "@/lib/templates";

const MUSIC_TRACKS: Record<string, string> = {
  Classical: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  Jazz:      "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3",
  Romantic:  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
  Cinematic: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
  Instrumental: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3",
};

const FONT_OPTIONS = [
  { label: "Classic Serif", value: "'Playfair Display', serif", style: "normal", weight: "500" },
  { label: "Royal Script", value: "'Playfair Display', serif", style: "italic", weight: "500" },
  { label: "Modern Minimal", value: "'Montserrat', sans-serif", style: "normal", weight: "300" },
];

const WEDDING_PAGES = [
  { id: "cover", label: "Cover" },
  { id: "invite", label: "Main Invite" },
  { id: "save", label: "Save the Date" },
  { id: "reception", label: "Reception" },
  { id: "gallery", label: "Gallery" },
  { id: "rsvp", label: "RSVP" },
  { id: "thanks", label: "Thank You" },
];

const AI_ACTIONS = [
  { label: "Rewrite Elegantly", icon: "✦" },
  { label: "Generate Royal Theme", icon: "♛" },
  { label: "Make Minimal", icon: "◻" },
  { label: "Add Floral Design", icon: "❀" },
  { label: "Suggest Typography", icon: "T" },
  { label: "Cinematic Style", icon: "◈" },
];

const BACKDROP_PRESETS = [
  { label: "Dark Velvet", value: "#0a0908" },
  { label: "Deep Emerald", value: "#0b1a13" },
  { label: "Midnight Navy", value: "#080c18" },
  { label: "Warm Charcoal", value: "#141210" },
  { label: "Champagne Dusk", value: "#1e1810" },
];

const MUSIC_GENRES = ["Classical", "Jazz", "Romantic", "Cinematic", "Instrumental", "Custom"];

const EFFECT_OPTIONS = [
  { label: "Gold Foil", icon: "✦" },
  { label: "Floral Overlay", icon: "❀" },
  { label: "Falling Petals", icon: "❋" },
  { label: "Shimmer Glow", icon: "◈" },
  { label: "Vintage Filter", icon: "◑" },
  { label: "Bokeh Lights", icon: "○" },
];

function stateFromTemplate(tpl: Template): EditorState {
  return {
    brideName: tpl.defaultContent.brideName,
    groomName: tpl.defaultContent.groomName,
    date: tpl.defaultContent.dateDisplay,
    time: tpl.defaultContent.time,
    venue: tpl.defaultContent.venue,
    address: tpl.defaultContent.address,
    familyLine: tpl.defaultContent.familyLine,
    tagline: tpl.defaultContent.tagline,
    rsvpDate: tpl.defaultContent.rsvpDate,
    fontFamily: FONT_OPTIONS.find((f) => f.label === tpl.typography)?.value ?? FONT_OPTIONS[0].value,
    fontStyle: FONT_OPTIONS.find((f) => f.label === tpl.typography)?.style ?? "normal",
    cardBg: tpl.colorPalette.cardBg,
    textColor: tpl.colorPalette.text,
    accentColor: tpl.colorPalette.accent,
    borderColor: tpl.colorPalette.border,
    bgColor: tpl.colorPalette.bg,
    couplePhoto: null,
    decorations: {
      showCorners: true,
      showTopMotif: true,
      showDividers: true,
      borderStyle: "thick" as const,
    },
  };
}

// ─── Luxury Input Field ───────────────────────────────────────────
function LuxuryField({
  label, value, onChange, multiline = false,
}: {
  label: string; value: string; onChange: (v: string) => void; multiline?: boolean;
}) {
  const base: React.CSSProperties = {
    width: "100%",
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.09)",
    borderRadius: "8px",
    padding: "9px 12px",
    color: "#f5f0e8",
    fontSize: "12px",
    fontWeight: 300,
    letterSpacing: "0.03em",
    outline: "none",
    resize: "none",
    fontFamily: "inherit",
    transition: "all 0.2s ease",
  };
  const sharedProps = {
    value,
    style: base,
    onFocus: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      e.currentTarget.style.border = "1px solid rgba(201,168,76,0.45)";
      e.currentTarget.style.background = "rgba(201,168,76,0.05)";
      e.currentTarget.style.boxShadow = "0 0 0 3px rgba(201,168,76,0.1)";
    },
    onBlur: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      e.currentTarget.style.border = "1px solid rgba(255,255,255,0.09)";
      e.currentTarget.style.background = "rgba(255,255,255,0.04)";
      e.currentTarget.style.boxShadow = "none";
    },
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
      <label style={{
        fontSize: 9, fontWeight: 700, textTransform: "uppercase",
        letterSpacing: "0.2em", color: "rgba(255,255,255,0.3)",
      }}>
        {label}
      </label>
      {multiline ? (
        <textarea
          rows={2}
          {...sharedProps}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : (
        <input
          type="text"
          {...sharedProps}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
    </div>
  );
}

// ─── Luxury Color Swatch ──────────────────────────────────────────
function LuxuryColorSwatch({
  label, value, onChange,
}: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <label style={{
        position: "relative", width: 28, height: 28, borderRadius: "50%",
        cursor: "pointer", overflow: "hidden", flexShrink: 0,
        background: value,
        border: "2px solid rgba(255,255,255,0.15)",
        boxShadow: "0 2px 10px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.1)",
        transition: "transform 0.2s, box-shadow 0.2s",
      }}>
        <input
          type="color" value={value}
          onChange={(e) => onChange(e.target.value)}
          style={{ position: "absolute", inset: 0, opacity: 0, width: "100%", height: "100%", cursor: "pointer" }}
        />
      </label>
      <span style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", fontWeight: 300, flex: 1 }}>{label}</span>
      <span style={{ fontSize: 10, color: "rgba(255,255,255,0.2)", fontFamily: "monospace" }}>
        {value.toUpperCase()}
      </span>
    </div>
  );
}

// ─── Accordion Section ────────────────────────────────────────────
function AccordionSection({
  label, icon, isOpen, onToggle, children,
}: {
  id?: string; label: string; icon: string; isOpen: boolean;
  onToggle: () => void; children: React.ReactNode;
}) {
  return (
    <div style={{
      borderRadius: 12,
      border: isOpen ? "1px solid rgba(201,168,76,0.25)" : "1px solid rgba(255,255,255,0.07)",
      background: isOpen ? "rgba(201,168,76,0.04)" : "rgba(255,255,255,0.02)",
      overflow: "hidden",
      transition: "all 0.25s ease",
    }}>
      <button
        onClick={onToggle}
        style={{
          width: "100%", display: "flex", alignItems: "center", gap: 10,
          padding: "13px 14px", textAlign: "left", background: "none", border: "none",
          cursor: "pointer",
        }}
      >
        <span style={{ fontSize: 13, color: isOpen ? "#c9a84c" : "rgba(255,255,255,0.3)", minWidth: 16, textAlign: "center" }}>
          {icon}
        </span>
        <span style={{
          fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.18em",
          color: isOpen ? "#f5f0e8" : "rgba(255,255,255,0.4)",
          transition: "color 0.2s",
        }}>
          {label}
        </span>
        <span style={{
          marginLeft: "auto", fontSize: 10, color: "rgba(255,255,255,0.25)",
          transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
          transition: "transform 0.3s ease",
          display: "inline-block",
        }}>
          ▾
        </span>
      </button>

      {isOpen && (
        <div style={{
          padding: "0 14px 14px",
          borderTop: "1px solid rgba(255,255,255,0.07)",
          paddingTop: 14,
          animation: "accordionOpen 0.2s ease-out",
        }}>
          {children}
        </div>
      )}
    </div>
  );
}

// ─── Navbar Button ────────────────────────────────────────────
function NavBtn({ icon, label, onClick, active = false }: {
  icon: string; label: string; onClick: () => void; active?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      style={{
        display: "flex", alignItems: "center", gap: 6,
        padding: "7px 14px", borderRadius: 8,
        background: active ? "rgba(201,168,76,0.12)" : "transparent",
        border: active ? "1px solid rgba(201,168,76,0.3)" : "1px solid transparent",
        color: active ? "rgba(201,168,76,0.9)" : "rgba(255,255,255,0.35)",
        fontSize: 11, fontWeight: 400, letterSpacing: "0.06em",
        cursor: "pointer", transition: "all 0.2s ease",
      }}
      onMouseEnter={(e) => {
        if (!active) {
          e.currentTarget.style.color = "rgba(255,255,255,0.75)";
          e.currentTarget.style.background = "rgba(255,255,255,0.07)";
          e.currentTarget.style.border = "1px solid rgba(255,255,255,0.12)";
        }
      }}
      onMouseLeave={(e) => {
        if (!active) {
          e.currentTarget.style.color = "rgba(255,255,255,0.35)";
          e.currentTarget.style.background = "transparent";
          e.currentTarget.style.border = "1px solid transparent";
        }
      }}
    >
      <span style={{ fontSize: 12 }}>{icon}</span>
      {label}
    </button>
  );
}

// ─── Toggle Switch ────────────────────────────────────────────────
function ToggleSwitch({ on, onToggle }: { on: boolean; onToggle: () => void }) {
  return (
    <div
      onClick={onToggle}
      style={{
        width: 32, height: 18, borderRadius: 9,
        background: on ? "rgba(201,168,76,0.5)" : "rgba(255,255,255,0.1)",
        position: "relative", cursor: "pointer",
        transition: "background 0.2s",
        flexShrink: 0,
      }}
    >
      <div style={{
        width: 12, height: 12, borderRadius: "50%",
        background: on ? "#c9a84c" : "rgba(255,255,255,0.3)",
        position: "absolute", top: 3,
        left: on ? 17 : 3,
        transition: "all 0.2s ease",
        boxShadow: "0 1px 4px rgba(0,0,0,0.4)",
      }} />
    </div>
  );
}

// ─── Page Thumbnail ───────────────────────────────────────────────
function PageThumb({ label, isActive, onClick }: {
  label: string; isActive: boolean; onClick: () => void;
}) {
  return (
    <button onClick={onClick} style={{ width: "100%", background: "none", border: "none", cursor: "pointer", padding: 0 }}>
      <div style={{
        width: "100%", aspectRatio: "3/4", borderRadius: 8,
        border: isActive ? "1.5px solid rgba(201,168,76,0.6)" : "1.5px solid rgba(255,255,255,0.07)",
        background: isActive ? "rgba(201,168,76,0.06)" : "rgba(255,255,255,0.02)",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
        gap: 4, padding: "10px 8px",
        transition: "all 0.2s ease",
        boxShadow: isActive ? "0 0 20px rgba(201,168,76,0.15)" : "none",
        position: "relative",
      }}>
        {isActive && (
          <div style={{
            position: "absolute", top: 6, right: 6, width: 6, height: 6, borderRadius: "50%",
            background: "#c9a84c",
          }} />
        )}
        <div style={{ width: "60%", height: 2, borderRadius: 2, background: isActive ? "rgba(201,168,76,0.4)" : "rgba(255,255,255,0.15)" }} />
        <div style={{ width: "80%", height: 1, borderRadius: 1, background: "rgba(255,255,255,0.08)" }} />
        <div style={{ width: "50%", height: 1, borderRadius: 1, background: "rgba(255,255,255,0.08)" }} />
        <div style={{ width: "70%", height: 12, borderRadius: 2, background: "rgba(255,255,255,0.05)", marginTop: 4 }} />
        <div style={{ width: "80%", height: 1, borderRadius: 1, background: "rgba(255,255,255,0.05)", marginTop: 4 }} />
        <div style={{ width: "60%", height: 1, borderRadius: 1, background: "rgba(255,255,255,0.05)" }} />
      </div>
      <p style={{
        fontSize: 8, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.15em",
        marginTop: 5, textAlign: "center",
        color: isActive ? "rgba(201,168,76,0.7)" : "rgba(255,255,255,0.2)",
        transition: "color 0.2s",
      }}>
        {label}
      </p>
    </button>
  );
}

// ─── Main Editor Page ─────────────────────────────────────────────
export default function EditorPage({
  params,
}: {
  params: Promise<{ templateId: string }>;
}) {
  const { templateId } = use(params);
  const router = useRouter();
  const template = getTemplateById(templateId);

  useEffect(() => {
    if (!template) router.replace("/templates");
  }, [template, router]);

  const resolvedTemplate = template ?? templates[0];

  const DRAFT_KEY = `forever-story-draft-${templateId}`;

  const [state, setState] = useState<EditorState>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem(`forever-story-draft-${templateId}`);
      if (saved) {
        try { return JSON.parse(saved) as EditorState; } catch { /* fall through */ }
      }
    }
    return stateFromTemplate(resolvedTemplate);
  });
  const [openSection, setOpenSection] = useState<string>("content");
  const [leftTab, setLeftTab] = useState<"content"|"design"|"photos"|"decorations"|"fonts"|"colors"|"ai">("content");
  const [decorations, setDecorations] = useState({
    showCorners: true,
    showTopMotif: true,
    showDividers: true,
    borderStyle: "thick" as "thick"|"thin"|"double"|"none",
  });
  const [activePage, setActivePage] = useState("invite");
  const [downloading, setDownloading] = useState(false);
  const [toast, setToast] = useState("");
  const [zoom, setZoom] = useState(85);
  const [effects, setEffects] = useState<Record<string, boolean>>({});
  const [previewOpen, setPreviewOpen] = useState(false);
  const [mobileMode, setMobileMode] = useState(false);
  const [mobileTab, setMobileTab] = useState<"edit" | "preview">("edit");
  const [isMobile, setIsMobile] = useState(false);
  const [draftSaved, setDraftSaved] = useState(false);
  const [selectedMusic, setSelectedMusic] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [qrOrigin, setQrOrigin] = useState("");
  const previewRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const draftTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const set = useCallback(
    <K extends keyof EditorState>(key: K, value: EditorState[K]) =>
      setState((prev) => ({ ...prev, [key]: value })),
    []
  );

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3000);
  };

  // Auto-save to localStorage with 800ms debounce
  useEffect(() => {
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    saveTimerRef.current = setTimeout(() => {
      try {
        localStorage.setItem(DRAFT_KEY, JSON.stringify(state));
        setDraftSaved(true);
        if (draftTimerRef.current) clearTimeout(draftTimerRef.current);
        draftTimerRef.current = setTimeout(() => setDraftSaved(false), 2000);
      } catch { /* storage full */ }
    }, 800);
    return () => { if (saveTimerRef.current) clearTimeout(saveTimerRef.current); };
  }, [state, DRAFT_KEY]);

  const clearDraft = () => {
    localStorage.removeItem(DRAFT_KEY);
    setState(stateFromTemplate(resolvedTemplate));
    showToast("✦ Draft cleared — reset to defaults");
  };

  // Detect mobile viewport
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // When templateId changes, load that template's draft or defaults
  useEffect(() => {
    if (!resolvedTemplate) return;
    const saved = localStorage.getItem(DRAFT_KEY);
    if (saved) {
      try {
        setState(JSON.parse(saved) as EditorState);
        return;
      } catch { /* fall through */ }
    }
    setState(stateFromTemplate(resolvedTemplate));
  }, [templateId]); // eslint-disable-line react-hooks/exhaustive-deps

  // Capture origin for QR URL (runs only in browser)
  useEffect(() => { setQrOrigin(window.location.origin); }, []);

  // Sync audio src when music selection changes
  useEffect(() => {
    if (!selectedMusic) {
      audioRef.current?.pause();
      setIsPlaying(false);
      return;
    }
    if (!audioRef.current) audioRef.current = new Audio();
    audioRef.current.src = MUSIC_TRACKS[selectedMusic] ?? "";
    audioRef.current.loop = true;
    audioRef.current.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    return () => { audioRef.current?.pause(); };
  }, [selectedMusic]);

  const togglePlayPause = () => {
    if (!audioRef.current || !selectedMusic) return;
    if (isPlaying) { audioRef.current.pause(); setIsPlaying(false); }
    else { audioRef.current.play().then(() => setIsPlaying(true)).catch(() => {}); }
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => set("couplePhoto", ev.target?.result as string);
    reader.readAsDataURL(file);
  };

  const handleDownloadPNG = async () => {
    if (!previewRef.current) return;
    setDownloading(true);
    try {
      const { default: html2canvas } = await import("html2canvas");
      const canvas = await html2canvas(previewRef.current, { scale: 2, useCORS: true, backgroundColor: state.cardBg });
      const link = document.createElement("a");
      link.download = `${state.brideName}-${state.groomName}-invitation.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
      showToast("✦ PNG downloaded!");
    } catch {
      showToast("Download failed. Try again.");
    } finally {
      setDownloading(false);
    }
  };

  const handleDownloadPDF = async () => {
    if (!previewRef.current) return;
    setDownloading(true);
    try {
      const { default: html2canvas } = await import("html2canvas");
      const { default: jsPDF } = await import("jspdf");
      const canvas = await html2canvas(previewRef.current, { scale: 2, useCORS: true, backgroundColor: state.cardBg });
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
      const w = pdf.internal.pageSize.getWidth();
      const h = (canvas.height / canvas.width) * w;
      pdf.addImage(imgData, "PNG", 0, (pdf.internal.pageSize.getHeight() - h) / 2, w, h);
      pdf.save(`${state.brideName}-${state.groomName}-invitation.pdf`);
      showToast("✦ PDF downloaded!");
    } catch {
      showToast("Download failed. Try again.");
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div style={{ height: "100vh", display: "flex", flexDirection: "column", background: "#0a0908", fontFamily: "'Inter', 'Montserrat', sans-serif", overflow: "hidden" }}>

      {/* ── TOAST ── */}
      {toast && (
        <div style={{
          position: "fixed", bottom: 24, right: 24, zIndex: 9999,
          display: "flex", alignItems: "center", gap: 10,
          padding: "12px 20px", borderRadius: 12,
          background: "rgba(12,11,9,0.97)",
          border: "1px solid rgba(201,168,76,0.3)",
          backdropFilter: "blur(20px)",
          boxShadow: "0 20px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(201,168,76,0.1)",
          color: "#f5f0e8", fontSize: 13, fontWeight: 300, letterSpacing: "0.02em",
        }}>
          <span style={{ color: "#c9a84c" }}>✦</span>
          {toast}
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════
          TOP NAVBAR — Luxury minimal glass
      ═══════════════════════════════════════════════════════ */}
      <nav style={{
        height: 60, flexShrink: 0, display: "flex", alignItems: "center",
        padding: "0 24px", position: "sticky", top: 0, zIndex: 40,
        background: "rgba(10,9,8,0.92)",
        backdropFilter: "blur(24px)",
        borderBottom: "1px solid rgba(255,255,255,0.07)",
        boxShadow: "0 1px 0 rgba(201,168,76,0.05), 0 4px 24px rgba(0,0,0,0.3)",
      }}>
        {/* Logo */}
        <Link href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 8, marginRight: 20 }}>
          <span style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 18, fontWeight: 600,
            background: "linear-gradient(135deg, #c9a84c 0%, #f0d080 40%, #c9a84c 80%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            letterSpacing: "-0.01em",
          }}>
            Forever Story
          </span>
        </Link>

        {/* Divider */}
        <div style={{ width: 1, height: 20, background: "rgba(255,255,255,0.1)", marginRight: 16 }} />

        {/* Breadcrumb */}
        <div style={{ display: "flex", alignItems: "center", gap: 6, flex: 1 }}>
          <Link href="/templates" style={{
            textDecoration: "none", fontSize: 11, fontWeight: 400, letterSpacing: "0.08em",
            color: "rgba(255,255,255,0.3)",
            transition: "color 0.2s",
          }}>
            Templates
          </Link>
          <span style={{ color: "rgba(255,255,255,0.12)", fontSize: 10 }}>›</span>
          <span style={{ fontSize: 11, fontWeight: 400, color: "rgba(201,168,76,0.7)", letterSpacing: "0.05em" }}>
            {resolvedTemplate.name}
          </span>

          {/* Draft saved indicator */}
          <span style={{
            marginLeft: 8,
            fontSize: 9, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase",
            color: "#c9a84c", opacity: draftSaved ? 1 : 0,
            transition: "opacity 0.4s ease",
          }}>
            ✦ Saved
          </span>

          {/* Clear draft button */}
          <button
            onClick={clearDraft}
            title="Reset to template defaults"
            style={{
              marginLeft: 4, background: "none", border: "none",
              fontSize: 9, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase",
              color: "rgba(255,255,255,0.18)", cursor: "pointer",
              padding: "2px 6px", borderRadius: 4,
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.color = "rgba(255,100,80,0.6)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(255,255,255,0.18)"; }}
          >
            Clear
          </button>
        </div>

        {/* Action Buttons */}
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          {/* Preview */}
          <NavBtn
            icon="◎"
            label="Preview"
            active={previewOpen}
            onClick={() => setPreviewOpen(true)}
          />

          {/* Share */}
          <NavBtn
            icon="⊕"
            label="Share"
            onClick={() => {
              navigator.clipboard.writeText(window.location.href).catch(() => {});
              showToast("✦ Link copied to clipboard!");
            }}
          />

          {/* Mobile preview toggle */}
          <NavBtn
            icon="▤"
            label="Mobile"
            active={mobileMode}
            onClick={() => {
              setMobileMode(m => {
                const next = !m;
                setZoom(next ? 52 : 85);
                showToast(next ? "✦ Mobile preview on" : "✦ Desktop view restored");
                return next;
              });
            }}
          />

          <div style={{ width: 1, height: 20, background: "rgba(255,255,255,0.1)", margin: "0 2px" }} />

          {/* PNG */}
          <button
            onClick={handleDownloadPNG}
            disabled={downloading}
            style={{
              padding: "7px 14px", borderRadius: 8,
              background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)",
              color: "rgba(255,255,255,0.5)", fontSize: 11, fontWeight: 500,
              letterSpacing: "0.08em", cursor: downloading ? "not-allowed" : "pointer",
              opacity: downloading ? 0.4 : 1, transition: "all 0.2s",
            }}
            onMouseEnter={(e) => { if (!downloading) { e.currentTarget.style.color = "rgba(255,255,255,0.85)"; e.currentTarget.style.background = "rgba(255,255,255,0.12)"; } }}
            onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(255,255,255,0.5)"; e.currentTarget.style.background = "rgba(255,255,255,0.06)"; }}
          >
            PNG
          </button>

          {/* PDF — gold CTA */}
          <button
            onClick={handleDownloadPDF}
            disabled={downloading}
            className="shimmer-btn"
            style={{
              padding: "8px 20px", borderRadius: 8,
              background: "linear-gradient(135deg, #c9a84c 0%, #d4b866 100%)",
              border: "none",
              color: "#0a0908", fontSize: 11, fontWeight: 700,
              letterSpacing: "0.1em", cursor: downloading ? "not-allowed" : "pointer",
              opacity: downloading ? 0.5 : 1,
              boxShadow: "0 4px 20px rgba(201,168,76,0.25)",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => { if (!downloading) e.currentTarget.style.boxShadow = "0 6px 28px rgba(201,168,76,0.45)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.boxShadow = "0 4px 20px rgba(201,168,76,0.25)"; }}
          >
            {downloading ? "Exporting…" : "↓ Download PDF"}
          </button>
        </div>
      </nav>

      {/* ── FULLSCREEN PREVIEW MODAL ── */}
      {previewOpen && (
        <div
          onClick={() => setPreviewOpen(false)}
          style={{
            position: "fixed", inset: 0, zIndex: 9000,
            background: "rgba(5,4,3,0.92)",
            backdropFilter: "blur(16px)",
            display: "flex", alignItems: "center", justifyContent: "center",
            cursor: "zoom-out",
          }}
        >
          <div onClick={(e) => e.stopPropagation()} style={{ position: "relative", cursor: "default" }}>
            {/* Close button */}
            <button
              onClick={() => setPreviewOpen(false)}
              style={{
                position: "absolute", top: -40, right: 0,
                background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)",
                color: "rgba(255,255,255,0.6)", borderRadius: 8,
                padding: "5px 14px", fontSize: 11, fontWeight: 500,
                letterSpacing: "0.1em", cursor: "pointer",
              }}
            >
              ✕ Close
            </button>
            {/* Card at full size */}
            <div style={{ width: 560, boxShadow: "0 60px 120px rgba(0,0,0,0.7), 0 0 80px rgba(201,168,76,0.1)" }}>
              <InvitationCard state={{ ...state, decorations }} template={resolvedTemplate} />
            </div>
          </div>
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════
          MAIN LAYOUT (3-col desktop / tabbed mobile)
      ═══════════════════════════════════════════════════════ */}
      <div style={{ display: "flex", flex: 1, overflow: "hidden", minHeight: 0, flexDirection: "column" }}>
      <div style={{ display: "flex", flex: 1, overflow: "hidden", minHeight: 0 }}>

        {/* ═══════════════════════════════════════════════════
            LEFT SIDEBAR — Luxury editing controls
        ═══════════════════════════════════════════════════ */}
        <div style={{
          width: isMobile ? "100%" : 300,
          flexShrink: 0, display: isMobile && mobileTab !== "edit" ? "none" : "flex",
          flexDirection: "column",
          background: "rgba(10,9,8,0.99)",
          borderRight: isMobile ? "none" : "1px solid rgba(255,255,255,0.07)",
          overflow: "hidden",
          height: "100%",
        }}>

          {/* Template switcher strip */}
          <div style={{
            padding: "12px 14px", borderBottom: "1px solid rgba(255,255,255,0.07)",
            flexShrink: 0,
          }}>
            <p style={{
              fontSize: 8, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.22em",
              color: "rgba(255,255,255,0.2)", marginBottom: 8,
            }}>
              Templates
            </p>
            <div style={{ display: "flex", gap: 6, overflowX: "auto", paddingBottom: 4 }}>
              {templates.map((tpl) => (
                <Link
                  key={tpl.id}
                  href={`/editor/${tpl.id}`}
                  title={tpl.name}
                  style={{
                    flexShrink: 0, width: 38, height: 52, borderRadius: 6, overflow: "hidden",
                    display: "block", textDecoration: "none",
                    outline: tpl.id === templateId ? "2px solid #c9a84c" : "2px solid transparent",
                    outlineOffset: 1,
                    opacity: tpl.id === templateId ? 1 : 0.45,
                    transition: "all 0.2s",
                    boxShadow: tpl.id === templateId ? "0 0 12px rgba(201,168,76,0.3)" : "none",
                  }}
                >
                  <Image src={tpl.previewImage} alt={tpl.name} width={38} height={52} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </Link>
              ))}
            </div>
          </div>

          {/* ── TAB BAR ── */}
          {(() => {
            const TABS: { id: "content"|"design"|"photos"|"decorations"|"fonts"|"colors"|"ai"; icon: string; label: string }[] = [
              { id: "content",      icon: "✎",  label: "Content"  },
              { id: "design",       icon: "◉",  label: "Design"   },
              { id: "photos",       icon: "◫",  label: "Photos"   },
              { id: "decorations",  icon: "✦",  label: "Decor"    },
              { id: "fonts",        icon: "Aa", label: "Fonts"    },
              { id: "colors",       icon: "◐",  label: "Colors"   },
              { id: "ai",           icon: "✧",  label: "AI"       },
            ];
            return (
              <div style={{
                flexShrink: 0,
                background: "rgba(255,255,255,0.03)",
                borderBottom: "1px solid rgba(255,255,255,0.07)",
                display: "flex", flexWrap: "wrap",
                padding: "4px 4px 0",
              }}>
                {TABS.map((tab) => {
                  const active = leftTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setLeftTab(tab.id)}
                      style={{
                        flex: "1 1 0",
                        minWidth: 36,
                        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
                        gap: 2, padding: "7px 2px 6px",
                        background: "none", border: "none",
                        borderBottom: active ? "2px solid #c9a84c" : "2px solid transparent",
                        color: active ? "#c9a84c" : "rgba(255,255,255,0.3)",
                        cursor: "pointer", transition: "all 0.18s ease",
                      }}
                    >
                      <span style={{ fontSize: 12, lineHeight: 1 }}>{tab.icon}</span>
                      <span style={{ fontSize: 8, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>
                        {tab.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            );
          })()}

          {/* ── TAB CONTENT ── */}
          <div style={{ flex: 1, overflowY: "auto", padding: "12px 10px", display: "flex", flexDirection: "column", gap: 6 }}>

            {/* ── TAB: CONTENT ────────────────────────────── */}
            {leftTab === "content" && (
              <AccordionSection id="content" label="Content" icon="✏" isOpen={openSection === "content"} onToggle={() => setOpenSection(s => s === "content" ? "" : "content")}>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                    <LuxuryField label="Bride Name" value={state.brideName} onChange={(v) => set("brideName", v)} />
                    <LuxuryField label="Groom Name" value={state.groomName} onChange={(v) => set("groomName", v)} />
                  </div>
                  <LuxuryField label="Tagline / Header" value={state.tagline} onChange={(v) => set("tagline", v)} />
                  <LuxuryField label="Family Line" value={state.familyLine} onChange={(v) => set("familyLine", v)} multiline />
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                    <LuxuryField label="Wedding Date" value={state.date} onChange={(v) => set("date", v)} />
                    <LuxuryField label="Time" value={state.time} onChange={(v) => set("time", v)} />
                  </div>
                  <LuxuryField label="Venue Name" value={state.venue} onChange={(v) => set("venue", v)} />
                  <LuxuryField label="Address" value={state.address} onChange={(v) => set("address", v)} />
                  <LuxuryField label="RSVP By" value={state.rsvpDate} onChange={(v) => set("rsvpDate", v)} />
                </div>
              </AccordionSection>
            )}

            {/* ── TAB: DESIGN ─────────────────────────────── */}
            {leftTab === "design" && (<>
              {/* Backdrop presets */}
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <p style={{ fontSize: 8, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.2em", color: "rgba(255,255,255,0.2)", marginBottom: 4 }}>
                  Backdrop
                </p>
                {BACKDROP_PRESETS.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => set("bgColor", opt.value)}
                    style={{
                      width: "100%", display: "flex", alignItems: "center", gap: 10,
                      padding: "8px 12px", borderRadius: 9,
                      border: state.bgColor === opt.value ? "1px solid rgba(201,168,76,0.45)" : "1px solid rgba(255,255,255,0.07)",
                      background: state.bgColor === opt.value ? "rgba(201,168,76,0.06)" : "transparent",
                      cursor: "pointer", transition: "all 0.2s",
                    }}
                  >
                    <span style={{ width: 22, height: 22, borderRadius: 5, background: opt.value, border: "1px solid rgba(255,255,255,0.15)", flexShrink: 0, display: "inline-block" }} />
                    <span style={{ fontSize: 11, color: "rgba(255,255,255,0.45)", fontWeight: 300 }}>{opt.label}</span>
                    {state.bgColor === opt.value && <span style={{ marginLeft: "auto", color: "#c9a84c", fontSize: 11 }}>✓</span>}
                  </button>
                ))}
                {/* Card Background swatch */}
                <div style={{ marginTop: 8, paddingTop: 8, borderTop: "1px solid rgba(255,255,255,0.07)" }}>
                  <LuxuryColorSwatch label="Card Background" value={state.cardBg} onChange={(v) => set("cardBg", v)} />
                </div>
              </div>

              {/* QR Code */}
              <AccordionSection id="qr" label="QR Code" icon="▦" isOpen={openSection === "qr"} onToggle={() => setOpenSection(s => s === "qr" ? "" : "qr")}>
                <div style={{ display: "flex", flexDirection: "column", gap: 12, alignItems: "center" }}>
                  <p style={{ fontSize: 11, color: "rgba(255,255,255,0.25)", fontWeight: 300, lineHeight: 1.6, width: "100%" }}>
                    Guests scan this QR to open the RSVP form.
                  </p>
                  <div style={{ padding: 16, background: "#fff", borderRadius: 8, boxShadow: "0 4px 20px rgba(0,0,0,0.4)" }}>
                    <QRCode value={`${qrOrigin}/rsvp/${templateId}`} size={140} bgColor="#ffffff" fgColor="#1a1a1a" />
                  </div>
                  <p style={{ fontSize: 10, color: "rgba(255,255,255,0.2)", textAlign: "center", wordBreak: "break-all" }}>
                    {qrOrigin}/rsvp/{templateId}
                  </p>
                  <div style={{ display: "flex", gap: 8, width: "100%" }}>
                    <a href={`/rsvp/${templateId}`} target="_blank" rel="noreferrer" style={{ flex: 1, padding: "9px 12px", borderRadius: 8, textAlign: "center", background: "rgba(201,168,76,0.10)", border: "1px solid rgba(201,168,76,0.3)", color: "#c9a84c", fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", textDecoration: "none", textTransform: "uppercase" }}>
                      Preview RSVP
                    </a>
                    <a href={`/rsvp/${templateId}/manage`} target="_blank" rel="noreferrer" style={{ flex: 1, padding: "9px 12px", borderRadius: 8, textAlign: "center", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.4)", fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", textDecoration: "none", textTransform: "uppercase" }}>
                      Manage RSVPs
                    </a>
                  </div>
                </div>
              </AccordionSection>

              {/* Music */}
              <AccordionSection id="music" label="Music" icon="♪" isOpen={openSection === "music"} onToggle={() => setOpenSection(s => s === "music" ? "" : "music")}>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <p style={{ fontSize: 11, color: "rgba(255,255,255,0.25)", fontWeight: 300, lineHeight: 1.6, marginBottom: 2 }}>
                    Background music plays when guests open the invitation.
                  </p>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 5 }}>
                    {Object.keys(MUSIC_TRACKS).map((genre) => {
                      const active = selectedMusic === genre;
                      return (
                        <button
                          key={genre}
                          onClick={() => setSelectedMusic(active ? null : genre)}
                          style={{
                            padding: "8px 10px", borderRadius: 8,
                            border: active ? "1px solid rgba(201,168,76,0.5)" : "1px solid rgba(255,255,255,0.07)",
                            background: active ? "rgba(201,168,76,0.10)" : "rgba(255,255,255,0.02)",
                            fontSize: 11, color: active ? "#c9a84c" : "rgba(255,255,255,0.35)", fontWeight: active ? 500 : 300,
                            cursor: "pointer", transition: "all 0.2s", textAlign: "left",
                            display: "flex", alignItems: "center", gap: 6,
                          }}
                        >
                          <span style={{ fontSize: 9 }}>{active && isPlaying ? "▶" : "♪"}</span>
                          {genre}
                        </button>
                      );
                    })}
                  </div>
                  {selectedMusic && (
                    <div style={{ marginTop: 4, padding: "10px 12px", borderRadius: 10, background: "rgba(201,168,76,0.06)", border: "1px solid rgba(201,168,76,0.18)", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
                      <span style={{ fontSize: 11, color: "rgba(255,255,255,0.5)", fontWeight: 300 }}>♪ {selectedMusic}</span>
                      <div style={{ display: "flex", gap: 8 }}>
                        <button onClick={togglePlayPause} style={{ width: 30, height: 30, borderRadius: "50%", background: "rgba(201,168,76,0.2)", border: "1px solid rgba(201,168,76,0.4)", color: "#c9a84c", fontSize: 12, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                          {isPlaying ? "⏸" : "▶"}
                        </button>
                        <button onClick={() => setSelectedMusic(null)} style={{ width: 30, height: 30, borderRadius: "50%", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.3)", fontSize: 14, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                          ✕
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </AccordionSection>
            </>)}

            {/* ── TAB: PHOTOS ─────────────────────────────── */}
            {leftTab === "photos" && (
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <div
                  onClick={() => fileInputRef.current?.click()}
                  style={{
                    border: state.couplePhoto ? "2px dashed rgba(201,168,76,0.35)" : "2px dashed rgba(255,255,255,0.12)",
                    borderRadius: 12, padding: 20, cursor: "pointer",
                    display: "flex", flexDirection: "column", alignItems: "center", gap: 8,
                    textAlign: "center", transition: "all 0.2s",
                    background: "rgba(255,255,255,0.01)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.border = "2px dashed rgba(201,168,76,0.5)";
                    e.currentTarget.style.background = "rgba(201,168,76,0.04)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.border = state.couplePhoto ? "2px dashed rgba(201,168,76,0.35)" : "2px dashed rgba(255,255,255,0.12)";
                    e.currentTarget.style.background = "rgba(255,255,255,0.01)";
                  }}
                >
                  {state.couplePhoto ? (
                    <img src={state.couplePhoto} alt="Couple" style={{ width: "100%", maxHeight: 120, objectFit: "cover", borderRadius: 8 }} />
                  ) : (
                    <>
                      <span style={{ fontSize: 24, color: "rgba(255,255,255,0.15)" }}>◫</span>
                      <p style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", fontWeight: 300 }}>Click to upload couple photo</p>
                      <p style={{ fontSize: 10, color: "rgba(255,255,255,0.15)" }}>PNG, JPG up to 10 MB</p>
                    </>
                  )}
                </div>
                <input ref={fileInputRef} type="file" accept="image/*" style={{ display: "none" }} onChange={handlePhotoUpload} />
                {state.couplePhoto && (
                  <button
                    onClick={() => set("couplePhoto", null)}
                    style={{ fontSize: 10, color: "rgba(220,80,80,0.5)", background: "none", border: "none", cursor: "pointer", textAlign: "left", letterSpacing: "0.05em" }}
                  >
                    × Remove Photo
                  </button>
                )}
              </div>
            )}

            {/* ── TAB: DECORATIONS ────────────────────────── */}
            {leftTab === "decorations" && (<>
              {/* Toggle switches */}
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <p style={{ fontSize: 8, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.2em", color: "rgba(255,255,255,0.2)", marginBottom: 4 }}>
                  Decoration Toggles
                </p>
                {([
                  { key: "showCorners",   label: "Corner Ornaments" },
                  { key: "showTopMotif",  label: "Top Motif" },
                  { key: "showDividers",  label: "Dividers" },
                ] as const).map(({ key, label }) => (
                  <div key={key} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "9px 12px", borderRadius: 9, border: "1px solid rgba(255,255,255,0.07)", background: decorations[key] ? "rgba(201,168,76,0.05)" : "rgba(255,255,255,0.02)", transition: "all 0.2s" }}>
                    <span style={{ fontSize: 11, color: decorations[key] ? "rgba(255,255,255,0.6)" : "rgba(255,255,255,0.35)", fontWeight: 300 }}>{label}</span>
                    <ToggleSwitch on={decorations[key]} onToggle={() => setDecorations(prev => ({ ...prev, [key]: !prev[key] }))} />
                  </div>
                ))}
              </div>

              {/* Border style pills */}
              <div style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: 4 }}>
                <p style={{ fontSize: 8, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.2em", color: "rgba(255,255,255,0.2)", marginBottom: 4 }}>
                  Border Style
                </p>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  {(["thick", "thin", "double", "none"] as const).map((style) => {
                    const active = decorations.borderStyle === style;
                    return (
                      <button
                        key={style}
                        onClick={() => setDecorations(prev => ({ ...prev, borderStyle: style }))}
                        style={{
                          padding: "6px 14px", borderRadius: 20,
                          border: active ? "1px solid rgba(201,168,76,0.5)" : "1px solid rgba(255,255,255,0.1)",
                          background: active ? "rgba(201,168,76,0.12)" : "rgba(255,255,255,0.03)",
                          color: active ? "#c9a84c" : "rgba(255,255,255,0.35)",
                          fontSize: 10, fontWeight: active ? 600 : 300,
                          textTransform: "capitalize", letterSpacing: "0.05em",
                          cursor: "pointer", transition: "all 0.2s",
                        }}
                      >
                        {style.charAt(0).toUpperCase() + style.slice(1)}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Effects */}
              <AccordionSection id="effects" label="Effects" icon="✦" isOpen={openSection === "effects"} onToggle={() => setOpenSection(s => s === "effects" ? "" : "effects")}>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  {EFFECT_OPTIONS.map((effect) => (
                    <div key={effect.label} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "9px 12px", borderRadius: 9, border: "1px solid rgba(255,255,255,0.07)", background: effects[effect.label] ? "rgba(201,168,76,0.05)" : "rgba(255,255,255,0.02)", transition: "all 0.2s" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <span style={{ fontSize: 13, color: effects[effect.label] ? "#c9a84c" : "rgba(255,255,255,0.25)" }}>{effect.icon}</span>
                        <span style={{ fontSize: 11, color: effects[effect.label] ? "rgba(255,255,255,0.6)" : "rgba(255,255,255,0.35)", fontWeight: 300 }}>{effect.label}</span>
                      </div>
                      <ToggleSwitch on={!!effects[effect.label]} onToggle={() => setEffects(prev => ({ ...prev, [effect.label]: !prev[effect.label] }))} />
                    </div>
                  ))}
                </div>
              </AccordionSection>
            </>)}

            {/* ── TAB: FONTS ──────────────────────────────── */}
            {leftTab === "fonts" && (
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {FONT_OPTIONS.map((f) => {
                  const isActive = state.fontFamily === f.value && state.fontStyle === f.style;
                  return (
                    <button
                      key={f.label}
                      onClick={() => { set("fontFamily", f.value); set("fontStyle", f.style); }}
                      style={{
                        width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between",
                        padding: "10px 12px", borderRadius: 10,
                        border: isActive ? "1px solid rgba(201,168,76,0.45)" : "1px solid rgba(255,255,255,0.07)",
                        background: isActive ? "rgba(201,168,76,0.07)" : "rgba(255,255,255,0.02)",
                        cursor: "pointer", transition: "all 0.2s",
                      }}
                    >
                      <span style={{ fontFamily: f.value, fontStyle: f.style, fontWeight: parseInt(f.weight), color: "#f5f0e8", fontSize: 16 }}>
                        {state.brideName || "Bride"} & {state.groomName || "Groom"}
                      </span>
                      <span style={{ fontSize: 8, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.15em", color: isActive ? "#c9a84c" : "rgba(255,255,255,0.25)" }}>
                        {f.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* ── TAB: COLORS ─────────────────────────────── */}
            {leftTab === "colors" && (
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <LuxuryColorSwatch label="Accent Color" value={state.accentColor} onChange={(v) => set("accentColor", v)} />
                <LuxuryColorSwatch label="Text Color" value={state.textColor} onChange={(v) => set("textColor", v)} />
                <LuxuryColorSwatch label="Card Background" value={state.cardBg} onChange={(v) => set("cardBg", v)} />
                <LuxuryColorSwatch label="Border Color" value={state.borderColor} onChange={(v) => set("borderColor", v)} />
              </div>
            )}

            {/* ── TAB: AI ─────────────────────────────────── */}
            {leftTab === "ai" && (
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <div style={{ padding: "10px 12px", borderRadius: 10, background: "linear-gradient(135deg, rgba(201,168,76,0.06), rgba(201,168,76,0.02))", border: "1px solid rgba(201,168,76,0.15)", marginBottom: 4 }}>
                  <p style={{ fontSize: 10, color: "rgba(201,168,76,0.65)", fontWeight: 300, lineHeight: 1.6 }}>
                    ✧ AI-powered suggestions to elevate your invitation
                  </p>
                </div>
                {AI_ACTIONS.map((action) => (
                  <button
                    key={action.label}
                    style={{ width: "100%", display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 9, textAlign: "left", border: "1px solid rgba(255,255,255,0.07)", background: "rgba(255,255,255,0.02)", fontSize: 11, color: "rgba(255,255,255,0.4)", fontWeight: 300, letterSpacing: "0.03em", cursor: "pointer", transition: "all 0.2s" }}
                    onMouseEnter={(e) => { e.currentTarget.style.border = "1px solid rgba(201,168,76,0.35)"; e.currentTarget.style.color = "rgba(255,255,255,0.75)"; e.currentTarget.style.background = "rgba(201,168,76,0.06)"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.border = "1px solid rgba(255,255,255,0.07)"; e.currentTarget.style.color = "rgba(255,255,255,0.4)"; e.currentTarget.style.background = "rgba(255,255,255,0.02)"; }}
                  >
                    <span style={{ color: "rgba(201,168,76,0.5)", fontSize: 12 }}>{action.icon}</span>
                    {action.label}
                  </button>
                ))}
              </div>
            )}

          </div>
        </div>

        {/* ═══════════════════════════════════════════════════
            CENTER CANVAS — Luxury immersive preview
        ═══════════════════════════════════════════════════ */}
        <div style={{
          flex: 1, position: "relative", overflow: "hidden",
          display: isMobile && mobileTab !== "preview" ? "none" : undefined,
          background: `
            radial-gradient(ellipse 55% 65% at 50% 38%, rgba(201,168,76,0.07) 0%, transparent 68%),
            radial-gradient(ellipse 75% 55% at 18% 80%, rgba(26,58,42,0.25) 0%, transparent 58%),
            radial-gradient(ellipse 60% 45% at 82% 15%, rgba(12,10,8,0.6) 0%, transparent 65%),
            linear-gradient(160deg, #141210 0%, #0a0908 45%, #0c1009 70%, #0a0908 100%)
          `,
        }}>

          {/* Marble vein texture overlay */}
          <div style={{
            position: "absolute", inset: 0, pointerEvents: "none", opacity: 0.04,
            backgroundImage: `
              repeating-linear-gradient(
                43deg, transparent, transparent 140px,
                rgba(201,168,76,0.8) 140px, rgba(201,168,76,0.8) 141px
              ),
              repeating-linear-gradient(
                -17deg, transparent, transparent 220px,
                rgba(255,255,255,0.6) 220px, rgba(255,255,255,0.6) 221px
              ),
              repeating-linear-gradient(
                72deg, transparent, transparent 80px,
                rgba(201,168,76,0.4) 80px, rgba(201,168,76,0.4) 80.5px
              )
            `,
          }} />

          {/* Cinematic spotlight */}
          <div style={{
            position: "absolute", inset: 0, pointerEvents: "none",
            background: "radial-gradient(ellipse 45% 65% at 50% 38%, rgba(232,205,148,0.08) 0%, transparent 72%)",
          }} />

          {/* Grain texture */}
          <div style={{
            position: "absolute", inset: 0, pointerEvents: "none",
            opacity: 0.025,
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='400' height='400' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
            backgroundSize: "300px 300px",
          }} />

          {/* Invitation card — absolutely centered */}
          <div style={{
            position: "absolute",
            top: "50%", left: "50%",
            zIndex: 10,
            width: 448,
            transform: `translate(-50%, -50%) scale(${zoom / 100})`,
            transformOrigin: "center center",
            transition: "transform 0.15s ease",
          }}>
            {/* Ambient glow around card */}
            <div style={{
              position: "absolute",
              inset: -40,
              borderRadius: 24,
              pointerEvents: "none",
              background: "radial-gradient(ellipse at center, rgba(201,168,76,0.09) 0%, transparent 72%)",
              filter: "blur(20px)",
            }} />

            {/* Realistic card shadow */}
            <div style={{
              position: "absolute",
              bottom: -20,
              left: "10%",
              right: "10%",
              height: 40,
              borderRadius: "50%",
              background: "rgba(0,0,0,0.55)",
              filter: "blur(18px)",
              pointerEvents: "none",
            }} />

            {/* Secondary soft shadow */}
            <div style={{
              position: "absolute",
              bottom: -8,
              left: "20%",
              right: "20%",
              height: 20,
              borderRadius: "50%",
              background: "rgba(0,0,0,0.35)",
              filter: "blur(8px)",
              pointerEvents: "none",
            }} />

            {/* The card itself */}
            <div className="luxury-card-hover">
              <InvitationCard state={{ ...state, decorations }} template={resolvedTemplate} previewRef={previewRef} />
            </div>
          </div>

          {/* Zoom controls */}
          <div style={{
            position: "absolute", bottom: 20, left: "50%", transform: "translateX(-50%)",
            display: "flex", alignItems: "center", gap: 4,
            padding: "6px 12px", borderRadius: 12,
            background: "rgba(10,9,8,0.88)",
            backdropFilter: "blur(16px)",
            border: "1px solid rgba(255,255,255,0.1)",
            boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
          }}>
            <button
              onClick={() => setZoom(z => Math.max(40, z - 10))}
              style={{
                width: 28, height: 28, borderRadius: 7, display: "flex", alignItems: "center", justifyContent: "center",
                background: "none", border: "none", color: "rgba(255,255,255,0.4)", fontSize: 16,
                cursor: "pointer", transition: "all 0.2s",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.color = "rgba(255,255,255,0.8)"; e.currentTarget.style.background = "rgba(255,255,255,0.08)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(255,255,255,0.4)"; e.currentTarget.style.background = "none"; }}
            >
              −
            </button>
            <span style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", width: 40, textAlign: "center", fontFamily: "monospace" }}>
              {zoom}%
            </span>
            <button
              onClick={() => setZoom(z => Math.min(140, z + 10))}
              style={{
                width: 28, height: 28, borderRadius: 7, display: "flex", alignItems: "center", justifyContent: "center",
                background: "none", border: "none", color: "rgba(255,255,255,0.4)", fontSize: 16,
                cursor: "pointer", transition: "all 0.2s",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.color = "rgba(255,255,255,0.8)"; e.currentTarget.style.background = "rgba(255,255,255,0.08)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(255,255,255,0.4)"; e.currentTarget.style.background = "none"; }}
            >
              +
            </button>
            <div style={{ width: 1, height: 16, background: "rgba(255,255,255,0.1)", margin: "0 2px" }} />
            <button
              onClick={() => setZoom(85)}
              style={{
                padding: "0 8px", height: 28, borderRadius: 7, display: "flex", alignItems: "center",
                background: "none", border: "none", color: "rgba(255,255,255,0.3)", fontSize: 9,
                fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase",
                cursor: "pointer", transition: "color 0.2s",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.color = "rgba(255,255,255,0.6)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(255,255,255,0.3)"; }}
            >
              FIT
            </button>
            <div style={{ width: 1, height: 16, background: "rgba(255,255,255,0.1)", margin: "0 2px" }} />
            <button
              style={{
                padding: "0 8px", height: 28, borderRadius: 7, display: "flex", alignItems: "center",
                background: "none", border: "none", color: "rgba(255,255,255,0.25)", fontSize: 9,
                fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase",
                cursor: "pointer", transition: "color 0.2s",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.color = "rgba(255,255,255,0.6)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(255,255,255,0.25)"; }}
            >
              ⛶ FULL
            </button>
          </div>
        </div>

        {/* ═══════════════════════════════════════════════════
            RIGHT SIDEBAR — Page Navigation (hidden on mobile)
        ═══════════════════════════════════════════════════ */}
        <div style={{
          width: 155, flexShrink: 0, display: isMobile ? "none" : "flex", flexDirection: "column",
          background: "rgba(10,9,8,0.99)",
          borderLeft: "1px solid rgba(255,255,255,0.07)",
          padding: "14px 10px",
          overflowY: "auto",
          height: "100%",
        }}>
          <p style={{
            fontSize: 8, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.22em",
            color: "rgba(255,255,255,0.18)", marginBottom: 10, paddingLeft: 4,
          }}>
            Pages
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {WEDDING_PAGES.map((page) => (
              <PageThumb
                key={page.id}
                label={page.label}
                isActive={activePage === page.id}
                onClick={() => setActivePage(page.id)}
              />
            ))}

            {/* Add page */}
            <button style={{
              width: "100%", aspectRatio: "3/4", borderRadius: 8,
              border: "2px dashed rgba(255,255,255,0.07)",
              background: "transparent",
              display: "flex", alignItems: "center", justifyContent: "center",
              color: "rgba(255,255,255,0.15)", fontSize: 20, cursor: "pointer",
              transition: "all 0.2s",
            }}
              onMouseEnter={(e) => {
                e.currentTarget.style.border = "2px dashed rgba(255,255,255,0.2)";
                e.currentTarget.style.color = "rgba(255,255,255,0.4)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.border = "2px dashed rgba(255,255,255,0.07)";
                e.currentTarget.style.color = "rgba(255,255,255,0.15)";
              }}
            >
              +
            </button>
          </div>
        </div>

      </div>

        {/* ── MOBILE BOTTOM TAB BAR ── */}
        {isMobile && (
          <div style={{
            flexShrink: 0, height: 56, display: "flex",
            background: "rgba(10,9,8,0.98)",
            borderTop: "1px solid rgba(255,255,255,0.1)",
          }}>
            {(["edit", "preview"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setMobileTab(tab)}
                style={{
                  flex: 1, height: "100%", border: "none", background: "none",
                  color: mobileTab === tab ? "#c9a84c" : "rgba(255,255,255,0.3)",
                  fontSize: 11, fontWeight: 700, letterSpacing: "0.14em",
                  textTransform: "uppercase", cursor: "pointer",
                  borderTop: mobileTab === tab ? "2px solid #c9a84c" : "2px solid transparent",
                  transition: "all 0.2s",
                }}
              >
                {tab === "edit" ? "✏ Edit" : "◎ Preview"}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
