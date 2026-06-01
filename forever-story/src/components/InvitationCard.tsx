"use client";

import React from "react";
import type { Template } from "@/lib/templates";

export type CardState = {
  brideName: string;
  groomName: string;
  date: string;
  time: string;
  venue: string;
  address: string;
  familyLine: string;
  tagline: string;
  rsvpDate: string;
  fontFamily: string;
  fontStyle: string;
  cardBg: string;
  textColor: string;
  accentColor: string;
  borderColor: string;
  bgColor: string;
  couplePhoto: string | null;
  decorations: {
    showCorners: boolean;
    showTopMotif: boolean;
    showDividers: boolean;
    borderStyle: "thick" | "thin" | "double" | "none";
  };
};

type Props = {
  state: CardState;
  template: Template;
  previewRef?: React.Ref<HTMLDivElement>;
};

// ─── Shared helpers ───────────────────────────────────────────────────────────

const M = { fontFamily: "'Montserrat',sans-serif" } as const;

function fw(ff: string) { return ff.includes("Montserrat") ? "300" : "500"; }

function label(text: string, color: string, extra: React.CSSProperties = {}) {
  return (
    <p style={{ color, ...M, fontSize: 8, letterSpacing: "0.28em", textTransform: "uppercase", fontWeight: 700, ...extra }}>
      {text}
    </p>
  );
}

function MusicBadge({ music, bg }: { music: string; bg: string }) {
  return (
    <div className="absolute bottom-3 right-3 flex items-center gap-1 px-2.5 py-1.5 text-white"
      style={{ background: bg + "cc", ...M, fontSize: 7, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" }}>
      ♪ {music}
    </div>
  );
}

function Photo({ src, ring, size = 76 }: { src: string; ring: string; size?: number }) {
  return (
    <div className="rounded-full overflow-hidden flex-shrink-0 mx-auto"
      style={{ width: size, height: size, border: `3px solid ${ring}`, boxShadow: `0 0 0 1px ${ring}66` }}>
      <img src={src} alt="" className="w-full h-full object-cover" />
    </div>
  );
}

// ─── Border helper ────────────────────────────────────────────────────────────

function getBorderStyle(
  style: CardState["decorations"]["borderStyle"],
  accent: string
): React.CSSProperties {
  switch (style) {
    case "thick":  return { border: `11px solid ${accent}` };
    case "thin":   return { border: `1.5px solid ${accent}` };
    case "double": return { border: `8px solid ${accent}`, outline: `1px solid ${accent}`, outlineOffset: "-11px" };
    case "none":   return {};
  }
}

// ─── SVG components — new premium designs ────────────────────────────────────

// ── Ganesh silhouette ──
function GaneshSilhouette({ c }: { c: string }) {
  return (
    <svg viewBox="0 0 120 110" width="100" height="92" fill="none">
      <ellipse cx="60" cy="18" rx="22" ry="8" fill={c} opacity="0.9" />
      <rect x="38" y="10" width="44" height="8" rx="2" fill={c} opacity="0.85" />
      <polygon points="42,10 45,0 48,10" fill={c} opacity="0.9" />
      <polygon points="54,10 57,0 60,10" fill={c} opacity="0.9" />
      <polygon points="60,10 63,0 66,10" fill={c} opacity="0.9" />
      <polygon points="72,10 75,0 78,10" fill={c} opacity="0.9" />
      <circle cx="45" cy="2" r="2" fill={c} />
      <circle cx="57" cy="1" r="2" fill={c} />
      <circle cx="63" cy="1" r="2" fill={c} />
      <circle cx="75" cy="2" r="2" fill={c} />
      <ellipse cx="60" cy="40" rx="26" ry="24" fill={c} opacity="0.88" />
      <ellipse cx="30" cy="42" rx="16" ry="18" fill={c} opacity="0.6" />
      <ellipse cx="30" cy="42" rx="10" ry="12" fill={c} opacity="0.35" />
      <ellipse cx="90" cy="42" rx="16" ry="18" fill={c} opacity="0.6" />
      <ellipse cx="90" cy="42" rx="10" ry="12" fill={c} opacity="0.35" />
      <ellipse cx="52" cy="34" rx="4" ry="4.5" fill={c} opacity="0.95" />
      <ellipse cx="68" cy="34" rx="4" ry="4.5" fill={c} opacity="0.95" />
      <circle cx="52" cy="34" r="2" fill="#5e1520" opacity="0.8" />
      <circle cx="68" cy="34" r="2" fill="#5e1520" opacity="0.8" />
      <circle cx="60" cy="28" r="3" fill={c} opacity="0.9" />
      <circle cx="60" cy="28" r="1.5" fill="#5e1520" opacity="0.7" />
      <path d="M60 52 Q55 62 50 68 Q44 75 50 80 Q56 85 62 78 Q68 72 65 68"
        stroke={c} strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.88" />
      <circle cx="63" cy="70" r="4" fill={c} opacity="0.7" />
      <path d="M48 52 Q36 58 34 68" stroke={c} strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.8" />
      <circle cx="34" cy="68" r="3.5" fill={c} opacity="0.75" />
      <path d="M72 52 Q82 56 86 64" stroke={c} strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.7" />
      <ellipse cx="60" cy="88" rx="26" ry="20" fill={c} opacity="0.75" />
      <ellipse cx="60" cy="84" rx="16" ry="10" fill={c} opacity="0.45" />
      <circle cx="60" cy="88" r="5" fill={c} opacity="0.5" />
      <path d="M34 72 Q22 68 20 78 Q18 86 28 88" stroke={c} strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.7" />
      <path d="M86 72 Q98 68 100 78 Q102 86 92 88" stroke={c} strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.7" />
      <circle cx="25" cy="90" r="5" fill={c} opacity="0.6" />
      <path d="M92 90 Q96 86 98 90 Q96 94 92 90Z" fill={c} opacity="0.6" />
      <circle cx="48" cy="106" r="2" fill={c} opacity="0.55" />
      <circle cx="60" cy="107" r="2" fill={c} opacity="0.55" />
      <circle cx="72" cy="106" r="2" fill={c} opacity="0.55" />
    </svg>
  );
}

// ── Paisley corner ──
function PaisleyCorner({ c, r = 0 }: { c: string; r?: number }) {
  return (
    <svg viewBox="0 0 64 64" width="56" height="56" fill="none"
      style={{ transform: `rotate(${r}deg)`, display: "block" }}>
      <path d="M8 8 Q8 32 20 40 Q32 48 40 40 Q48 32 40 20 Q32 8 20 10 Q14 11 8 8Z"
        stroke={c} strokeWidth="1.5" fill={c} fillOpacity="0.12" opacity="0.9" />
      <path d="M22 22 Q22 30 28 32 Q34 34 36 28 Q38 22 32 20 Q26 18 22 22Z"
        stroke={c} strokeWidth="1" fill="none" opacity="0.75" />
      <path d="M26 26 Q26 29 29 30 Q32 31 33 28 Q34 25 31 24 Q28 23 26 26Z"
        stroke={c} strokeWidth="0.8" fill="none" opacity="0.6" />
      <path d="M8 8 Q4 14 6 22 Q8 28 14 28" stroke={c} strokeWidth="1.2" fill="none" opacity="0.7" />
      <circle cx="12" cy="16" r="1.2" fill={c} opacity="0.7" />
      <circle cx="16" cy="10" r="1" fill={c} opacity="0.6" />
      <circle cx="24" cy="8" r="1.2" fill={c} opacity="0.7" />
      <circle cx="32" cy="10" r="1" fill={c} opacity="0.6" />
      <circle cx="38" cy="16" r="1" fill={c} opacity="0.6" />
      <circle cx="40" cy="28" r="1.2" fill={c} opacity="0.7" />
      <circle cx="34" cy="36" r="1" fill={c} opacity="0.6" />
      <circle cx="24" cy="40" r="1.2" fill={c} opacity="0.7" />
      <ellipse cx="10" cy="38" rx="3" ry="6" fill={c} opacity="0.35" transform="rotate(30 10 38)" />
      <ellipse cx="38" cy="8" rx="3" ry="6" fill={c} opacity="0.35" transform="rotate(60 38 8)" />
      <path d="M2 2 L2 18 M2 2 L18 2" stroke={c} strokeWidth="2" strokeLinecap="square" opacity="0.8" />
      <circle cx="2" cy="2" r="2.5" fill={c} opacity="0.9" />
    </svg>
  );
}

// ── Lotus divider (rich) ──
function LotusDividerRich({ c }: { c: string }) {
  return (
    <div className="flex items-center gap-2 w-full" style={{ margin: "5px 0" }}>
      <div className="flex-1 h-px" style={{ background: `linear-gradient(to right,transparent,${c}88)` }} />
      <svg viewBox="0 0 60 28" width="56" height="26" fill="none">
        <ellipse cx="30" cy="18" rx="5.5" ry="10" fill={c} opacity="0.85" />
        <ellipse cx="30" cy="18" rx="5.5" ry="10" fill={c} opacity="0.7" transform="rotate(-30 30 18)" />
        <ellipse cx="30" cy="18" rx="5.5" ry="10" fill={c} opacity="0.7" transform="rotate(30 30 18)" />
        <ellipse cx="30" cy="20" rx="4" ry="7" fill={c} opacity="0.45" transform="rotate(-55 30 20)" />
        <ellipse cx="30" cy="20" rx="4" ry="7" fill={c} opacity="0.45" transform="rotate(55 30 20)" />
        <circle cx="30" cy="14" r="2.5" fill={c} opacity="0.95" />
        <circle cx="30" cy="14" r="1.2" fill="white" opacity="0.5" />
        <ellipse cx="14" cy="22" rx="2.5" ry="5" fill={c} opacity="0.4" transform="rotate(-45 14 22)" />
        <ellipse cx="46" cy="22" rx="2.5" ry="5" fill={c} opacity="0.4" transform="rotate(45 46 22)" />
      </svg>
      <div className="flex-1 h-px" style={{ background: `linear-gradient(to left,transparent,${c}88)` }} />
    </div>
  );
}

// ─── 1. RoyalGaneshCard ───────────────────────────────────────────────────────
function RoyalGaneshCard({ state, template, previewRef }: Props) {
  const a = state.accentColor;
  const dec = state.decorations;
  const bdrCss = getBorderStyle(dec.borderStyle, a);
  return (
    <div ref={previewRef} className="w-full max-w-md aspect-[3/4] relative overflow-hidden"
      style={{ background: state.bgColor, boxShadow: "0 40px 80px -20px rgba(0,0,0,0.7)", ...bdrCss }}>
      {/* L1: rosette texture */}
      <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id="rg-rosette" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
            <g opacity="0.07" fill={a}>
              <circle cx="20" cy="20" r="3" />
              {[0,45,90,135,180,225,270,315].map((deg, i) => {
                const rad = deg * Math.PI / 180;
                const x = 20 + Math.cos(rad) * 9, y = 20 + Math.sin(rad) * 9;
                return <ellipse key={i} cx={x} cy={y} rx="3.5" ry="6"
                  transform={`rotate(${deg} ${x} ${y})`} />;
              })}
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#rg-rosette)" />
      </svg>
      {/* L3: inner ivory card */}
      <div className="absolute" style={{ inset: 24, background: state.cardBg, border: `1px solid ${a}70` }} />
      {/* L4: paisley corners */}
      {dec.showCorners && (<>
        <div className="absolute" style={{ top: 20, left: 20 }}><PaisleyCorner c={a} r={0} /></div>
        <div className="absolute" style={{ top: 20, right: 20 }}><PaisleyCorner c={a} r={90} /></div>
        <div className="absolute" style={{ bottom: 20, left: 20 }}><PaisleyCorner c={a} r={270} /></div>
        <div className="absolute" style={{ bottom: 20, right: 20 }}><PaisleyCorner c={a} r={180} /></div>
      </>)}
      {/* L5: Ganesh motif */}
      {dec.showTopMotif && (
        <div className="absolute" style={{ top: 30, left: "50%", transform: "translateX(-50%)" }}>
          <GaneshSilhouette c={a} />
        </div>
      )}
      {/* L6+7: content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center"
        style={{ paddingLeft: 48, paddingRight: 48, paddingTop: dec.showTopMotif ? 112 : 44, paddingBottom: 32, gap: 4 }}>
        {state.couplePhoto && <Photo src={state.couplePhoto} ring={a} size={64} />}
        <p style={{ color: a, fontFamily: "serif", fontSize: 22, lineHeight: 1, margin: "0 0 2px" }}>ॐ</p>
        {label(state.tagline, a, { letterSpacing: "0.22em" })}
        {dec.showDividers && <LotusDividerRich c={a} />}
        <div style={{ fontFamily: state.fontFamily, fontStyle: state.fontStyle, fontWeight: fw(state.fontFamily), color: state.textColor, fontSize: 28, lineHeight: 1.28 }}>
          {state.brideName}<br /><span style={{ color: a, fontSize: 18 }}>&amp;</span><br />{state.groomName}
        </div>
        {dec.showDividers && <LotusDividerRich c={a} />}
        {label(state.date, state.textColor, { opacity: 0.75, letterSpacing: "0.18em", marginTop: 4 })}
        <p style={{ color: state.textColor, ...M, fontSize: 7, opacity: 0.55 }}>{state.time}</p>
        <p style={{ color: state.textColor, ...M, fontSize: 10, fontWeight: 600, marginTop: 4 }}>{state.venue}</p>
        <p style={{ color: state.textColor, ...M, fontSize: 8, opacity: 0.55 }}>{state.address}</p>
        <p style={{ color: state.textColor, ...M, fontSize: 8, fontStyle: "italic", opacity: 0.6, marginTop: 2 }}>{state.familyLine}</p>
        {label(`RSVP · ${state.rsvpDate}`, a, { marginTop: 6 })}
      </div>
      <MusicBadge music={template.defaultContent.music} bg={state.bgColor} />
    </div>
  );
}

// ─── 2. NikahArchCard ─────────────────────────────────────────────────────────

function ArabesqueCorner({ c, r = 0 }: { c: string; r?: number }) {
  return (
    <svg viewBox="0 0 60 60" width="52" height="52" fill="none"
      style={{ transform: `rotate(${r}deg)`, display: "block" }}>
      <path d="M2 2 L2 28 M2 2 L28 2" stroke={c} strokeWidth="2.5" strokeLinecap="square" opacity="0.95" />
      <path d="M2 28 Q2 36 10 36 Q18 36 18 28 Q18 20 26 20 Q34 20 34 12 Q34 4 26 4"
        stroke={c} strokeWidth="1.2" fill="none" opacity="0.75" />
      <path d="M28 2 Q36 2 36 10 Q36 18 28 18 Q20 18 20 26 Q20 34 28 34 Q36 34 36 28"
        stroke={c} strokeWidth="1" fill="none" opacity="0.55" />
      <ellipse cx="26" cy="4" rx="3" ry="5" fill={c} opacity="0.55" transform="rotate(-20 26 4)" />
      <ellipse cx="36" cy="28" rx="3" ry="5" fill={c} opacity="0.45" transform="rotate(70 36 28)" />
      <ellipse cx="2" cy="28" rx="5" ry="3" fill={c} opacity="0.55" />
      <circle cx="14" cy="14" r="6" stroke={c} strokeWidth="0.8" opacity="0.45" />
      <circle cx="14" cy="14" r="3.5" stroke={c} strokeWidth="0.5" opacity="0.3" />
      <circle cx="14" cy="14" r="1.5" fill={c} opacity="0.6" />
      <circle cx="2" cy="2" r="3" fill={c} opacity="0.95" />
      <circle cx="10" cy="2" r="1.2" fill={c} opacity="0.5" />
      <circle cx="18" cy="2" r="1" fill={c} opacity="0.35" />
      <circle cx="2" cy="10" r="1.2" fill={c} opacity="0.5" />
      <circle cx="2" cy="18" r="1" fill={c} opacity="0.35" />
      <ellipse cx="30" cy="6" rx="2" ry="3.5" fill={c} opacity="0.4" transform="rotate(-35 30 6)" />
      <ellipse cx="6" cy="30" rx="2" ry="3.5" fill={c} opacity="0.4" transform="rotate(55 6 30)" />
    </svg>
  );
}

function MughalArch({ c }: { c: string }) {
  return (
    <svg viewBox="0 0 140 100" width="130" height="92" fill="none">
      <path d="M10 95 L10 50 Q10 10 40 6 Q55 4 70 4 Q85 4 100 6 Q130 10 130 50 L130 95"
        stroke={c} strokeWidth="2.5" fill="none" opacity="0.9" />
      <path d="M10 50 Q10 38 20 32 Q30 26 30 20" stroke={c} strokeWidth="1.5" fill="none" opacity="0.6" />
      <path d="M130 50 Q130 38 120 32 Q110 26 110 20" stroke={c} strokeWidth="1.5" fill="none" opacity="0.6" />
      <path d="M20 95 L20 52 Q20 18 44 14 Q57 12 70 12 Q83 12 96 14 Q120 18 120 52 L120 95"
        stroke={c} strokeWidth="1" fill="none" opacity="0.5" />
      {[0,0.12,0.25,0.38,0.5,0.62,0.75,0.88,1].map((t, i) => {
        const angle = Math.PI * t;
        const cx = 70 + Math.cos(Math.PI - angle) * 62;
        const cy = 50 - Math.sin(angle) * 46;
        return <circle key={i} cx={cx} cy={cy} r="2" fill={c} opacity="0.65" />;
      })}
      <path d="M60 44 A16 16 0 1 1 60 44.1 A11 11 0 1 0 60 44Z" fill={c} opacity="0.88" transform="translate(10,0)" />
      <g transform="translate(70,64)">
        {[0,22.5,45,67.5,90,112.5,135,157.5].map((deg, i) => {
          const a1 = (deg - 90) * Math.PI / 180;
          return <line key={i} x1={Math.cos(a1)*7} y1={Math.sin(a1)*7}
            x2={Math.cos(a1)*14} y2={Math.sin(a1)*14} stroke={c} strokeWidth="1.5" opacity="0.8" />;
        })}
        <polygon points="0,-14 3.5,-5 12,-5 5.5,1 8,10 0,5 -8,10 -5.5,1 -12,-5 -3.5,-5" fill={c} opacity="0.85" />
      </g>
      <circle cx="10" cy="95" r="4" fill={c} opacity="0.7" />
      <circle cx="130" cy="95" r="4" fill={c} opacity="0.7" />
      <path d="M68 4 L70 0 L72 4" fill={c} opacity="0.8" />
      <circle cx="70" cy="0" r="2.5" fill={c} />
    </svg>
  );
}

function DiamondArabesque({ c }: { c: string }) {
  return (
    <div className="flex items-center gap-2 w-full" style={{ margin: "5px 0" }}>
      <div className="flex-1 h-px" style={{ background: c, opacity: 0.4 }} />
      <svg viewBox="0 0 44 20" width="40" height="18" fill="none">
        <polygon points="22,2 30,10 22,18 14,10" stroke={c} strokeWidth="1.2" fill={c} fillOpacity="0.15" />
        <polygon points="22,5 28,10 22,15 16,10" fill={c} opacity="0.45" />
        <circle cx="22" cy="10" r="2.5" fill={c} opacity="0.9" />
        {[0,45,90,135].map((deg, i) => {
          const rad = deg * Math.PI / 180;
          return <ellipse key={i} cx={22 + Math.cos(rad) * 5} cy={10 + Math.sin(rad) * 5}
            rx="1.5" ry="3" fill={c} opacity="0.45"
            transform={`rotate(${deg} ${22 + Math.cos(rad)*5} ${10 + Math.sin(rad)*5})`} />;
        })}
        <circle cx="6" cy="10" r="1.5" fill={c} opacity="0.5" />
        <circle cx="38" cy="10" r="1.5" fill={c} opacity="0.5" />
      </svg>
      <div className="flex-1 h-px" style={{ background: c, opacity: 0.4 }} />
    </div>
  );
}

function NikahArchCard({ state, template, previewRef }: Props) {
  const a = state.accentColor;
  const dec = state.decorations;
  const bdrCss = getBorderStyle(dec.borderStyle, a);
  return (
    <div ref={previewRef} className="w-full max-w-md aspect-[3/4] relative overflow-hidden"
      style={{ background: state.bgColor, boxShadow: "0 40px 80px -20px rgba(0,0,0,0.75)", ...bdrCss }}>
      {/* L1: Islamic star pattern */}
      <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id="na-star" x="0" y="0" width="36" height="36" patternUnits="userSpaceOnUse">
            <g stroke={a} strokeWidth="0.6" opacity="0.06" fill="none">
              <polygon points="18,4 22,14 32,18 22,22 18,32 14,22 4,18 14,14" />
              <rect x="10" y="10" width="16" height="16" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#na-star)" />
      </svg>
      {/* L3: inner ivory card */}
      <div className="absolute" style={{ inset: 22, background: state.cardBg, border: `1px solid ${a}65` }} />
      {/* L4: arabesque corners */}
      {dec.showCorners && (<>
        <div className="absolute" style={{ top: 18, left: 18 }}><ArabesqueCorner c={a} r={0} /></div>
        <div className="absolute" style={{ top: 18, right: 18 }}><ArabesqueCorner c={a} r={90} /></div>
        <div className="absolute" style={{ bottom: 18, left: 18 }}><ArabesqueCorner c={a} r={270} /></div>
        <div className="absolute" style={{ bottom: 18, right: 18 }}><ArabesqueCorner c={a} r={180} /></div>
      </>)}
      {/* L5: Mughal arch */}
      {dec.showTopMotif && (
        <div className="absolute" style={{ top: 26, left: "50%", transform: "translateX(-50%)" }}>
          <MughalArch c={a} />
        </div>
      )}
      {/* L6+7: content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center"
        style={{ paddingLeft: 44, paddingRight: 44, paddingTop: dec.showTopMotif ? 118 : 38, paddingBottom: 28, gap: 4 }}>
        <p style={{ color: a, fontFamily: "serif", fontSize: 13, letterSpacing: "0.04em", opacity: 0.95 }}>
          بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
        </p>
        {label(state.tagline, a, { marginTop: 3, letterSpacing: "0.2em" })}
        {dec.showDividers && <DiamondArabesque c={a} />}
        <p style={{ color: state.textColor, ...M, fontSize: 8, opacity: 0.6, fontStyle: "italic" }}>{state.familyLine}</p>
        {state.couplePhoto && <Photo src={state.couplePhoto} ring={a} size={62} />}
        <div style={{ fontFamily: state.fontFamily, fontStyle: state.fontStyle, fontWeight: fw(state.fontFamily), color: state.textColor, fontSize: 27, lineHeight: 1.28 }}>
          {state.brideName}<br /><span style={{ color: a, fontSize: 17 }}>&amp;</span><br />{state.groomName}
        </div>
        {dec.showDividers && <DiamondArabesque c={a} />}
        {label(state.date, state.textColor, { opacity: 0.75, letterSpacing: "0.16em", marginTop: 4 })}
        <p style={{ color: state.textColor, ...M, fontSize: 7, opacity: 0.5 }}>{state.time}</p>
        <p style={{ color: state.textColor, ...M, fontSize: 10, fontWeight: 600, marginTop: 4 }}>{state.venue}</p>
        <p style={{ color: state.textColor, ...M, fontSize: 8, opacity: 0.5 }}>{state.address}</p>
        {label(`RSVP · ${state.rsvpDate}`, a, { marginTop: 6 })}
      </div>
      <MusicBadge music={template.defaultContent.music} bg={state.bgColor} />
    </div>
  );
}

// ─── 3. IvoryChapelCard ───────────────────────────────────────────────────────

function BotanicalCornerChapel({ r = 0 }: { r?: number }) {
  const rose = "#c8596a", deep = "#8b2035", leaf = "#7a9e7e", cream = "#f0d8b0";
  return (
    <svg viewBox="0 0 100 100" width="90" height="90" fill="none"
      style={{ transform: `rotate(${r}deg)`, display: "block" }}>
      <path d="M2 98 Q20 60 50 40 Q70 28 98 2" stroke={leaf} strokeWidth="1.2" opacity="0.55" fill="none" />
      <path d="M2 90 Q18 65 42 48 Q60 36 88 8" stroke={leaf} strokeWidth="0.8" opacity="0.35" fill="none" />
      {/* Main rose */}
      <circle cx="18" cy="18" r="15" fill={rose} opacity="0.25" />
      <circle cx="18" cy="18" r="11" fill={rose} opacity="0.4" />
      <circle cx="18" cy="18" r="7.5" fill={rose} opacity="0.65" />
      <circle cx="18" cy="18" r="4" fill={deep} opacity="0.55" />
      <ellipse cx="18" cy="5" rx="5" ry="8" fill={rose} opacity="0.4" />
      <ellipse cx="31" cy="18" rx="8" ry="5" fill={rose} opacity="0.4" />
      <ellipse cx="18" cy="31" rx="5" ry="8" fill={rose} opacity="0.35" />
      <ellipse cx="5" cy="18" rx="8" ry="5" fill={rose} opacity="0.35" />
      <ellipse cx="26" cy="8" rx="4" ry="7" fill={rose} opacity="0.35" transform="rotate(45 26 8)" />
      <ellipse cx="8" cy="26" rx="4" ry="7" fill={rose} opacity="0.35" transform="rotate(-45 8 26)" />
      {/* Peony */}
      <circle cx="46" cy="24" r="12" fill={rose} opacity="0.15" />
      <circle cx="46" cy="24" r="9" fill={rose} opacity="0.32" />
      <circle cx="46" cy="24" r="5.5" fill={rose} opacity="0.55" />
      <circle cx="46" cy="24" r="2.5" fill={deep} opacity="0.5" />
      {[0,40,80,120,160,200,240,280,320].map((deg, i) => {
        const rad = deg * Math.PI / 180;
        const px = 46 + Math.cos(rad) * 10, py = 24 + Math.sin(rad) * 10;
        return <ellipse key={i} cx={px} cy={py} rx="3.5" ry="6" fill={rose} opacity="0.28"
          transform={`rotate(${deg} ${px} ${py})`} />;
      })}
      {/* Third rose */}
      <circle cx="68" cy="12" r="9" fill={rose} opacity="0.3" />
      <circle cx="68" cy="12" r="6" fill={rose} opacity="0.5" />
      <circle cx="68" cy="12" r="3" fill={deep} opacity="0.5" />
      {/* Eucalyptus */}
      <ellipse cx="36" cy="42" rx="4" ry="7" fill={leaf} opacity="0.7" transform="rotate(-25 36 42)" />
      <ellipse cx="28" cy="50" rx="4" ry="7" fill={leaf} opacity="0.65" transform="rotate(-45 28 50)" />
      <ellipse cx="52" cy="36" rx="4" ry="7" fill={leaf} opacity="0.7" transform="rotate(15 52 36)" />
      <ellipse cx="62" cy="28" rx="3.5" ry="6" fill={leaf} opacity="0.6" transform="rotate(35 62 28)" />
      <ellipse cx="20" cy="56" rx="3.5" ry="6" fill={leaf} opacity="0.6" transform="rotate(-60 20 56)" />
      <ellipse cx="76" cy="18" rx="3" ry="5.5" fill={leaf} opacity="0.55" transform="rotate(55 76 18)" />
      {/* Small roses */}
      <circle cx="40" cy="56" r="6" fill={rose} opacity="0.35" />
      <circle cx="40" cy="56" r="3.5" fill={rose} opacity="0.55" />
      <circle cx="58" cy="44" r="5" fill={rose} opacity="0.3" />
      <circle cx="58" cy="44" r="3" fill={rose} opacity="0.5" />
      {/* Berries */}
      <circle cx="30" cy="38" r="2.5" fill={deep} opacity="0.45" />
      <circle cx="34" cy="34" r="2" fill={deep} opacity="0.4" />
      <circle cx="22" cy="44" r="2.5" fill={deep} opacity="0.45" />
      <circle cx="48" cy="50" r="2" fill={deep} opacity="0.35" />
      <circle cx="70" cy="30" r="2" fill={cream} opacity="0.55" />
      <circle cx="80" cy="10" r="2.5" fill={cream} opacity="0.5" />
      {/* Daisy */}
      {[0,60,120,180,240,300].map((deg, i) => {
        const rad = deg * Math.PI / 180;
        return <ellipse key={i} cx={72 + Math.cos(rad)*6} cy={42 + Math.sin(rad)*6}
          rx="2" ry="3.5" fill={cream} opacity="0.45"
          transform={`rotate(${deg} ${72 + Math.cos(rad)*6} ${42 + Math.sin(rad)*6})`} />;
      })}
      <circle cx="72" cy="42" r="2.5" fill={rose} opacity="0.55" />
    </svg>
  );
}

function CrossWreath({ c }: { c: string }) {
  const leaf = "#7a9e7e", rose = "#c8596a";
  return (
    <svg viewBox="0 0 100 100" width="88" height="88" fill="none">
      <rect x="46" y="14" width="8" height="48" rx="3" fill={c} opacity="0.82" />
      <rect x="30" y="28" width="40" height="8" rx="3" fill={c} opacity="0.82" />
      {Array.from({ length: 12 }, (_, i) => {
        const deg = i * 30, rad = deg * Math.PI / 180;
        const cx = 50 + Math.cos(rad) * 36, cy = 50 + Math.sin(rad) * 36;
        return (
          <g key={i}>
            {i % 3 === 0
              ? <circle cx={cx} cy={cy} r="5.5" fill={rose} opacity="0.55" />
              : <ellipse cx={cx} cy={cy} rx="3.5" ry="6" fill={leaf} opacity="0.65"
                  transform={`rotate(${deg + 90} ${cx} ${cy})`} />}
          </g>
        );
      })}
      {Array.from({ length: 12 }, (_, i) => {
        const deg = i * 30 + 15, rad = deg * Math.PI / 180;
        return <circle key={i} cx={50 + Math.cos(rad)*36} cy={50 + Math.sin(rad)*36}
          r="1.8" fill={c} opacity="0.3" />;
      })}
    </svg>
  );
}

function FloralDividerSmall({ c }: { c: string }) {
  return (
    <div className="flex items-center gap-2 w-full" style={{ margin: "5px 0" }}>
      <div className="flex-1 h-px" style={{ background: `linear-gradient(to right,transparent,${c}70)` }} />
      <svg viewBox="0 0 24 20" width="20" height="18" fill="none">
        {[0,72,144,216,288].map((deg, i) => {
          const rad = deg * Math.PI / 180;
          return <ellipse key={i} cx={12 + Math.cos(rad)*6} cy={10 + Math.sin(rad)*6}
            rx="2.5" ry="4.5" fill={c} opacity="0.6"
            transform={`rotate(${deg} ${12 + Math.cos(rad)*6} ${10 + Math.sin(rad)*6})`} />;
        })}
        <circle cx="12" cy="10" r="2.5" fill={c} opacity="0.85" />
      </svg>
      <div className="flex-1 h-px" style={{ background: `linear-gradient(to left,transparent,${c}70)` }} />
    </div>
  );
}

function IvoryChapelCard({ state, template, previewRef }: Props) {
  const a = state.accentColor;
  const dec = state.decorations;
  const bdrCss = getBorderStyle(dec.borderStyle, state.borderColor);
  return (
    <div ref={previewRef} className="w-full max-w-md aspect-[3/4] relative overflow-hidden"
      style={{ background: state.cardBg, boxShadow: "0 40px 80px -20px rgba(0,0,0,0.3)", ...bdrCss }}>
      {/* L3: inner frame line */}
      <div className="absolute pointer-events-none" style={{ inset: 10, border: `1px solid ${state.borderColor}55` }} />
      {/* L4: botanical corners */}
      {dec.showCorners && (<>
        <div className="absolute" style={{ top: -6, left: -6 }}><BotanicalCornerChapel r={0} /></div>
        <div className="absolute" style={{ top: -6, right: -6 }}><BotanicalCornerChapel r={90} /></div>
        <div className="absolute" style={{ bottom: -6, left: -6 }}><BotanicalCornerChapel r={270} /></div>
        <div className="absolute" style={{ bottom: -6, right: -6 }}><BotanicalCornerChapel r={180} /></div>
      </>)}
      {/* L5: cross wreath */}
      {dec.showTopMotif && (
        <div className="absolute" style={{ top: 24, left: "50%", transform: "translateX(-50%)" }}>
          <CrossWreath c={a} />
        </div>
      )}
      {/* L6+7: content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center"
        style={{ paddingLeft: 48, paddingRight: 48, paddingTop: dec.showTopMotif ? 116 : 44, paddingBottom: 36, gap: 4 }}>
        {state.couplePhoto && <Photo src={state.couplePhoto} ring={a} size={62} />}
        {label(state.tagline, a, { letterSpacing: "0.28em", marginBottom: 2 })}
        {dec.showDividers && <FloralDividerSmall c={a} />}
        <div style={{ fontFamily: state.fontFamily, fontStyle: state.fontStyle, fontWeight: fw(state.fontFamily), color: state.textColor, fontSize: 29, lineHeight: 1.3 }}>
          {state.brideName}<br /><span style={{ color: a, fontSize: 18 }}>&amp;</span><br />{state.groomName}
        </div>
        {dec.showDividers && <FloralDividerSmall c={a} />}
        {label(state.date, state.textColor, { opacity: 0.72, letterSpacing: "0.18em", marginTop: 4 })}
        <p style={{ color: state.textColor, ...M, fontSize: 7, opacity: 0.5 }}>{state.time}</p>
        <p style={{ color: state.textColor, ...M, fontSize: 10, fontWeight: 600, marginTop: 4 }}>{state.venue}</p>
        <p style={{ color: state.textColor, ...M, fontSize: 8, opacity: 0.55 }}>{state.address}</p>
        <p style={{ color: state.textColor, ...M, fontSize: 8, fontStyle: "italic", opacity: 0.6, marginTop: 2 }}>{state.familyLine}</p>
        {label(`RSVP · ${state.rsvpDate}`, a, { marginTop: 6 })}
      </div>
      <MusicBadge music={template.defaultContent.music} bg={state.textColor} />
    </div>
  );
}

// ─── 4. EditorialNoirCard ─────────────────────────────────────────────────────

function ArtDecoCornerBracket({ r = 0 }: { r?: number }) {
  return (
    <svg viewBox="0 0 36 36" width="32" height="32" fill="none"
      style={{ transform: `rotate(${r}deg)`, display: "block" }}>
      <line x1="2" y1="2" x2="2" y2="22" stroke="#111111" strokeWidth="1.5" strokeLinecap="square" />
      <line x1="2" y1="2" x2="22" y2="2" stroke="#111111" strokeWidth="1.5" strokeLinecap="square" />
      <line x1="7" y1="7" x2="7" y2="18" stroke="#111111" strokeWidth="0.8" strokeLinecap="square" opacity="0.5" />
      <line x1="7" y1="7" x2="18" y2="7" stroke="#111111" strokeWidth="0.8" strokeLinecap="square" opacity="0.5" />
      <rect x="1" y="1" width="4" height="4" fill="#111111" />
      <rect x="0" y="20" width="3" height="3" fill="#111111" opacity="0.6" />
      <rect x="20" y="0" width="3" height="3" fill="#111111" opacity="0.6" />
    </svg>
  );
}

function ThinGoldLine({ c }: { c: string }) {
  return <div style={{ width: "100%", height: 1, background: c, opacity: 0.5, margin: "6px 0" }} />;
}

function EditorialNoirCard({ state, template, previewRef }: Props) {
  const a = state.accentColor;
  const dec = state.decorations;
  const bdrCss = getBorderStyle(dec.borderStyle, state.borderColor);
  return (
    <div ref={previewRef} className="w-full max-w-md aspect-[3/4] relative overflow-hidden"
      style={{ background: state.cardBg, boxShadow: "0 40px 80px -20px rgba(0,0,0,0.2)", ...bdrCss }}>
      {/* L3: second hairline inset 12 */}
      <div className="absolute pointer-events-none" style={{ inset: 12, border: "1px solid #11111118" }} />
      {/* L4: art deco corner brackets */}
      {dec.showCorners && (<>
        <div className="absolute" style={{ top: 16, left: 16 }}><ArtDecoCornerBracket r={0} /></div>
        <div className="absolute" style={{ top: 16, right: 16 }}><ArtDecoCornerBracket r={90} /></div>
        <div className="absolute" style={{ bottom: 16, left: 16 }}><ArtDecoCornerBracket r={270} /></div>
        <div className="absolute" style={{ bottom: 16, right: 16 }}><ArtDecoCornerBracket r={180} /></div>
      </>)}
      {/* L5: editorial rule top motif */}
      {dec.showTopMotif && (
        <div className="absolute flex items-center gap-2" style={{ top: 28, left: 28, right: 28 }}>
          <div className="flex-1 h-px" style={{ background: "#111111", opacity: 0.3 }} />
          <svg viewBox="0 0 16 10" width="14" height="8" fill="none">
            <polygon points="8,1 12,5 8,9 4,5" fill="#111111" opacity="0.35" />
          </svg>
          <div className="flex-1 h-px" style={{ background: "#111111", opacity: 0.3 }} />
        </div>
      )}
      {/* L6+7: content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center"
        style={{ paddingLeft: 40, paddingRight: 40, paddingTop: 52, paddingBottom: 36, gap: 3 }}>
        {state.couplePhoto && <Photo src={state.couplePhoto} ring={state.textColor + "30"} size={58} />}
        <p style={{ color: state.textColor, ...M, fontSize: 7, letterSpacing: "0.45em", textTransform: "uppercase", opacity: 0.4, marginBottom: 4 }}>
          {state.tagline}
        </p>
        {dec.showDividers && <ThinGoldLine c={a} />}
        <div style={{ fontFamily: state.fontFamily || "var(--font-playfair)", fontStyle: "italic", color: state.textColor, fontSize: 46, lineHeight: 1.15 }}>
          {state.brideName}
        </div>
        <div style={{ color: a, fontSize: 38, fontFamily: "var(--font-playfair)", lineHeight: 1, fontStyle: "italic" }}>&amp;</div>
        <div style={{ fontFamily: state.fontFamily || "var(--font-playfair)", fontStyle: "italic", color: state.textColor, fontSize: 46, lineHeight: 1.15 }}>
          {state.groomName}
        </div>
        {dec.showDividers && <ThinGoldLine c={a} />}
        <p style={{ color: state.textColor, ...M, fontSize: 7, letterSpacing: "0.35em", textTransform: "uppercase", opacity: 0.55, marginTop: 6 }}>{state.date}</p>
        <p style={{ color: state.textColor, ...M, fontSize: 7, letterSpacing: "0.25em", textTransform: "uppercase", opacity: 0.4 }}>{state.time}</p>
        {dec.showDividers && (
          <div className="flex items-center gap-2 w-full" style={{ margin: "4px 0" }}>
            <div className="flex-1 h-px" style={{ background: "#11111133" }} />
            <svg viewBox="0 0 24 12" width="20" height="10" fill="none">
              <polygon points="12,1 16,6 12,11 8,6" stroke={a} strokeWidth="1.2" fill={a} fillOpacity="0.2" />
            </svg>
            <div className="flex-1 h-px" style={{ background: "#11111133" }} />
          </div>
        )}
        <p style={{ color: state.textColor, ...M, fontSize: 9, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", marginTop: 2 }}>{state.venue}</p>
        <p style={{ color: state.textColor, ...M, fontSize: 7, opacity: 0.45, letterSpacing: "0.2em", textTransform: "uppercase" }}>{state.address}</p>
        <p style={{ color: state.textColor, ...M, fontSize: 7, opacity: 0.35, letterSpacing: "0.2em", textTransform: "uppercase", marginTop: 2 }}>{state.familyLine}</p>
        {label(`RSVP · ${state.rsvpDate}`, a, { marginTop: 8, letterSpacing: "0.35em" })}
      </div>
      <MusicBadge music={template.defaultContent.music} bg={state.textColor} />
    </div>
  );
}

// ─── 5. BotanicalBloomCard ────────────────────────────────────────────────────

function ElaborateBotanicalCorner({ r = 0 }: { r?: number }) {
  const rose = "#c8596a", deep = "#8b2035", sage = "#7a9e7e", light = "#a8c4a0", cream = "#f5e6c8";
  return (
    <svg viewBox="0 0 110 110" width="100" height="100" fill="none"
      style={{ transform: `rotate(${r}deg)`, display: "block" }}>
      <path d="M0 110 Q25 75 55 55 Q80 38 110 0" stroke={sage} strokeWidth="1.4" opacity="0.45" fill="none" />
      <path d="M0 100 Q20 72 48 54 Q72 40 100 6" stroke={sage} strokeWidth="0.9" opacity="0.25" fill="none" />
      {/* Large main rose */}
      <circle cx="20" cy="20" r="18" fill={rose} opacity="0.15" />
      <circle cx="20" cy="20" r="14" fill={rose} opacity="0.28" />
      <circle cx="20" cy="20" r="9.5" fill={rose} opacity="0.55" />
      <circle cx="20" cy="20" r="5.5" fill={deep} opacity="0.6" />
      <circle cx="20" cy="20" r="2.5" fill={cream} opacity="0.7" />
      {[0,45,90,135,180,225,270,315].map((deg, i) => {
        const rad = deg * Math.PI / 180;
        const px = 20 + Math.cos(rad)*15, py = 20 + Math.sin(rad)*15;
        return <ellipse key={i} cx={px} cy={py} rx="4" ry="8" fill={rose} opacity="0.32"
          transform={`rotate(${deg} ${px} ${py})`} />;
      })}
      {[22.5,67.5,112.5,157.5,202.5,247.5,292.5,337.5].map((deg, i) => {
        const rad = deg * Math.PI / 180;
        const px = 20 + Math.cos(rad)*10, py = 20 + Math.sin(rad)*10;
        return <ellipse key={i} cx={px} cy={py} rx="3" ry="6" fill={rose} opacity="0.4"
          transform={`rotate(${deg} ${px} ${py})`} />;
      })}
      {/* Peony 1 */}
      <circle cx="54" cy="28" r="14" fill={rose} opacity="0.15" />
      <circle cx="54" cy="28" r="10" fill={rose} opacity="0.32" />
      <circle cx="54" cy="28" r="6.5" fill={rose} opacity="0.55" />
      <circle cx="54" cy="28" r="3.5" fill={deep} opacity="0.55" />
      {[0,36,72,108,144,180,216,252,288,324].map((deg, i) => {
        const rad = deg * Math.PI / 180;
        const px = 54 + Math.cos(rad)*11, py = 28 + Math.sin(rad)*11;
        return <ellipse key={i} cx={px} cy={py} rx="3.5" ry="7" fill={rose} opacity="0.28"
          transform={`rotate(${deg} ${px} ${py})`} />;
      })}
      {/* Peony 2 */}
      <circle cx="26" cy="56" r="12" fill={rose} opacity="0.18" />
      <circle cx="26" cy="56" r="8.5" fill={rose} opacity="0.35" />
      <circle cx="26" cy="56" r="5" fill={rose} opacity="0.55" />
      <circle cx="26" cy="56" r="2.5" fill={deep} opacity="0.55" />
      {[0,40,80,120,160,200,240,280,320].map((deg, i) => {
        const rad = deg * Math.PI / 180;
        const px = 26 + Math.cos(rad)*9, py = 56 + Math.sin(rad)*9;
        return <ellipse key={i} cx={px} cy={py} rx="3" ry="6" fill={rose} opacity="0.3"
          transform={`rotate(${deg} ${px} ${py})`} />;
      })}
      {/* Third rose upper */}
      <circle cx="72" cy="14" r="9" fill={rose} opacity="0.3" />
      <circle cx="72" cy="14" r="6" fill={rose} opacity="0.5" />
      <circle cx="72" cy="14" r="3" fill={deep} opacity="0.5" />
      {/* Eucalyptus leaves */}
      {[[-10,38,-30],[8,44,-50],[40,42,15],[48,56,-20],[60,38,40],[80,22,60],[90,10,70],[18,72,-60],[34,72,-35]].map(([cx,cy,rot],i) => (
        <ellipse key={i} cx={cx} cy={cy} rx="3.5" ry="7" fill={sage} opacity="0.7"
          transform={`rotate(${rot} ${cx} ${cy})`} />
      ))}
      {/* Light green leaves */}
      {[[44,16,20],[16,44,-40],[66,24,50],[24,64,-55]].map(([cx,cy,rot],i) => (
        <ellipse key={i} cx={cx} cy={cy} rx="3" ry="5.5" fill={light} opacity="0.65"
          transform={`rotate(${rot} ${cx} ${cy})`} />
      ))}
      {/* Daisy */}
      {[0,60,120,180,240,300].map((deg,i) => {
        const rad = deg * Math.PI / 180;
        return <ellipse key={i} cx={80 + Math.cos(rad)*7} cy={40 + Math.sin(rad)*7}
          rx="2.5" ry="4.5" fill={cream} opacity="0.6"
          transform={`rotate(${deg} ${80+Math.cos(rad)*7} ${40+Math.sin(rad)*7})`} />;
      })}
      <circle cx="80" cy="40" r="3" fill={rose} opacity="0.7" />
      {/* Berries */}
      {[[36,32,0.55],[30,40,0.5],[48,40,0.45],[60,48,0.5],[20,80,0.4],[38,80,0.45]].map(([cx,cy,op],i) => (
        <circle key={i} cx={cx} cy={cy} r="2.5" fill={deep} opacity={op} />
      ))}
      {[[46,64,0.5],[56,62,0.4],[70,52,0.45]].map(([cx,cy,op],i) => (
        <circle key={i} cx={cx} cy={cy} r="2" fill={cream} opacity={op} />
      ))}
    </svg>
  );
}

function FloralSprigTop({ c }: { c: string }) {
  const sage = "#7a9e7e";
  return (
    <svg viewBox="0 0 80 46" width="72" height="42" fill="none">
      <path d="M40 42 Q40 30 40 18" stroke={sage} strokeWidth="1.2" opacity="0.6" fill="none" />
      <path d="M40 32 Q28 22 20 14" stroke={sage} strokeWidth="1" opacity="0.55" fill="none" />
      <path d="M40 32 Q52 22 60 14" stroke={sage} strokeWidth="1" opacity="0.55" fill="none" />
      {[0,60,120,180,240,300].map((deg,i) => {
        const rad = deg * Math.PI / 180;
        return <ellipse key={i} cx={40+Math.cos(rad)*7} cy={18+Math.sin(rad)*7}
          rx="3" ry="5.5" fill={c} opacity="0.55"
          transform={`rotate(${deg} ${40+Math.cos(rad)*7} ${18+Math.sin(rad)*7})`} />;
      })}
      <circle cx="40" cy="18" r="3.5" fill={c} opacity="0.8" />
      {[0,72,144,216,288].map((deg,i) => {
        const rad = deg * Math.PI / 180;
        return <ellipse key={i} cx={20+Math.cos(rad)*5.5} cy={14+Math.sin(rad)*5.5}
          rx="2.5" ry="4.5" fill={c} opacity="0.5"
          transform={`rotate(${deg} ${20+Math.cos(rad)*5.5} ${14+Math.sin(rad)*5.5})`} />;
      })}
      <circle cx="20" cy="14" r="3" fill={c} opacity="0.75" />
      {[0,72,144,216,288].map((deg,i) => {
        const rad = deg * Math.PI / 180;
        return <ellipse key={i} cx={60+Math.cos(rad)*5.5} cy={14+Math.sin(rad)*5.5}
          rx="2.5" ry="4.5" fill={c} opacity="0.5"
          transform={`rotate(${deg} ${60+Math.cos(rad)*5.5} ${14+Math.sin(rad)*5.5})`} />;
      })}
      <circle cx="60" cy="14" r="3" fill={c} opacity="0.75" />
      <ellipse cx="32" cy="26" rx="3" ry="5.5" fill={sage} opacity="0.65" transform="rotate(-35 32 26)" />
      <ellipse cx="48" cy="26" rx="3" ry="5.5" fill={sage} opacity="0.65" transform="rotate(35 48 26)" />
    </svg>
  );
}

function BotanicalDivider({ c }: { c: string }) {
  const sage = "#7a9e7e";
  return (
    <div className="flex items-center gap-2 w-full" style={{ margin: "5px 0" }}>
      <div className="flex-1 h-px" style={{ background: `linear-gradient(to right,transparent,${c}50)` }} />
      <svg viewBox="0 0 44 18" width="40" height="16" fill="none">
        <ellipse cx="22" cy="9" rx="3" ry="5.5" fill={sage} opacity="0.7" />
        <ellipse cx="14" cy="10" rx="2.8" ry="5" fill={sage} opacity="0.6" transform="rotate(-30 14 10)" />
        <ellipse cx="30" cy="10" rx="2.8" ry="5" fill={sage} opacity="0.6" transform="rotate(30 30 10)" />
        <ellipse cx="6" cy="12" rx="2.5" ry="4.5" fill={sage} opacity="0.5" transform="rotate(-45 6 12)" />
        <ellipse cx="38" cy="12" rx="2.5" ry="4.5" fill={sage} opacity="0.5" transform="rotate(45 38 12)" />
        <circle cx="22" cy="9" r="2" fill={c} opacity="0.6" />
      </svg>
      <div className="flex-1 h-px" style={{ background: `linear-gradient(to left,transparent,${c}50)` }} />
    </div>
  );
}

function BotanicalBloomCard({ state, template, previewRef }: Props) {
  const a = state.accentColor;
  const dec = state.decorations;
  return (
    <div ref={previewRef} className="w-full max-w-md aspect-[3/4] relative overflow-hidden"
      style={{
        background: state.cardBg,
        backgroundImage: "radial-gradient(ellipse 60% 40% at 50% 50%, rgba(212,165,165,0.12) 0%, transparent 70%)",
        boxShadow: "0 40px 80px -20px rgba(0,0,0,0.25)",
      }}>
      {/* L4: elaborate corner bouquets */}
      {dec.showCorners && (<>
        <div className="absolute" style={{ top: -4, left: -4 }}><ElaborateBotanicalCorner r={0} /></div>
        <div className="absolute" style={{ top: -4, right: -4 }}><ElaborateBotanicalCorner r={90} /></div>
        <div className="absolute" style={{ bottom: -4, left: -4 }}><ElaborateBotanicalCorner r={270} /></div>
        <div className="absolute" style={{ bottom: -4, right: -4 }}><ElaborateBotanicalCorner r={180} /></div>
        {/* Connecting vine */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" fill="none" preserveAspectRatio="none">
          <path d="M80 80 Q200 60 320 80" stroke="#7a9e7e" strokeWidth="1" opacity="0.2" />
          <path d="M80 320 Q200 300 320 320" stroke="#7a9e7e" strokeWidth="1" opacity="0.18" />
          <path d="M80 80 Q60 200 80 320" stroke="#7a9e7e" strokeWidth="1" opacity="0.18" />
          <path d="M320 80 Q300 200 320 320" stroke="#7a9e7e" strokeWidth="1" opacity="0.18" />
        </svg>
      </>)}
      {/* L5: floral sprig */}
      {dec.showTopMotif && (
        <div className="absolute" style={{ top: 22, left: "50%", transform: "translateX(-50%)" }}>
          <FloralSprigTop c={a} />
        </div>
      )}
      {/* L6+7: content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center"
        style={{ paddingLeft: 52, paddingRight: 52, paddingTop: dec.showTopMotif ? 72 : 44, paddingBottom: 44, gap: 4 }}>
        {state.couplePhoto && <Photo src={state.couplePhoto} ring={a} size={60} />}
        {label(state.tagline, a, { letterSpacing: "0.28em", marginBottom: 2 })}
        {dec.showDividers && <BotanicalDivider c={a} />}
        <div style={{ fontFamily: state.fontFamily, fontStyle: "italic", fontWeight: fw(state.fontFamily), color: state.textColor, fontSize: 30, lineHeight: 1.28 }}>
          {state.brideName}<br /><span style={{ color: a, fontSize: 20, fontStyle: "italic" }}>&amp;</span><br />{state.groomName}
        </div>
        {dec.showDividers && <BotanicalDivider c={a} />}
        {label(state.date, state.textColor, { opacity: 0.7, letterSpacing: "0.18em", marginTop: 4 })}
        <p style={{ color: state.textColor, ...M, fontSize: 7, opacity: 0.5 }}>{state.time}</p>
        <p style={{ color: state.textColor, ...M, fontSize: 10, fontWeight: 600, marginTop: 4 }}>{state.venue}</p>
        <p style={{ color: state.textColor, ...M, fontSize: 8, opacity: 0.55 }}>{state.address}</p>
        <p style={{ color: state.textColor, ...M, fontSize: 8, fontStyle: "italic", opacity: 0.6, marginTop: 2 }}>{state.familyLine}</p>
        {label(`RSVP · ${state.rsvpDate}`, a, { marginTop: 6 })}
      </div>
      <MusicBadge music={template.defaultContent.music} bg="#4a1c24" />
    </div>
  );
}

// ─── 6. PhotoLuxeCard ─────────────────────────────────────────────────────────

function CameraIconSvg({ c }: { c: string }) {
  return (
    <svg viewBox="0 0 80 60" width="64" height="48" fill="none">
      <rect x="4" y="16" width="72" height="40" rx="6" stroke={c} strokeWidth="2" opacity="0.5" />
      <circle cx="40" cy="36" r="14" stroke={c} strokeWidth="1.8" opacity="0.5" />
      <circle cx="40" cy="36" r="9" stroke={c} strokeWidth="1.2" opacity="0.4" />
      <circle cx="40" cy="36" r="5" fill={c} opacity="0.3" />
      <path d="M26 16 L30 8 L50 8 L54 16" stroke={c} strokeWidth="2" opacity="0.4" />
      <circle cx="62" cy="24" r="3" fill={c} opacity="0.4" />
    </svg>
  );
}

function GoldCrest({ c }: { c: string }) {
  return (
    <svg viewBox="0 0 80 40" width="68" height="34" fill="none">
      {[-40,-25,-12,0,12,25,40].map((angle, i) => {
        const rad = (angle - 90) * Math.PI / 180;
        return <line key={i} x1="40" y1="20"
          x2={40 + Math.cos(rad)*22} y2={20 + Math.sin(rad)*22}
          stroke={c} strokeWidth="1.5" opacity={i === 3 ? 0.95 : 0.6} />;
      })}
      {[-40,-25,-12,0,12,25,40].map((angle, i) => {
        const rad = (angle - 90) * Math.PI / 180;
        return <circle key={i} cx={40 + Math.cos(rad)*22} cy={20 + Math.sin(rad)*22}
          r="2.5" fill={c} opacity="0.75" />;
      })}
      <circle cx="40" cy="20" r="5" fill={c} opacity="0.85" />
      <circle cx="40" cy="20" r="2.8" fill="white" opacity="0.35" />
      <path d="M18 20 Q40 34 62 20" stroke={c} strokeWidth="1.2" fill="none" opacity="0.55" />
    </svg>
  );
}

function GoldLBracket({ c, r = 0, sz = 18 }: { c: string; r?: number; sz?: number }) {
  return (
    <svg viewBox="0 0 20 20" width={sz} height={sz} fill="none"
      style={{ transform: `rotate(${r}deg)`, display: "block" }}>
      <line x1="1" y1="1" x2="1" y2="14" stroke={c} strokeWidth="2" strokeLinecap="square" />
      <line x1="1" y1="1" x2="14" y2="1" stroke={c} strokeWidth="2" strokeLinecap="square" />
    </svg>
  );
}

function PhotoLuxeCard({ state, template, previewRef }: Props) {
  const a = state.accentColor;
  const dec = state.decorations;
  const bdrCss = getBorderStyle(dec.borderStyle, a);
  return (
    <div ref={previewRef} className="w-full max-w-md aspect-[3/4] relative overflow-hidden"
      style={{ background: state.cardBg, boxShadow: "0 40px 80px -20px rgba(0,0,0,0.6)", ...bdrCss }}>
      {/* L1: photo area top 45% */}
      <div className="absolute" style={{ top: 0, left: 0, right: 0, height: "45%" }}>
        {state.couplePhoto
          ? <img src={state.couplePhoto} alt="" className="w-full h-full object-cover" />
          : <div className="w-full h-full flex items-center justify-center"
              style={{ background: "linear-gradient(135deg,#2a2a2a,#1a1a1a)" }}>
              <CameraIconSvg c={a} />
            </div>
        }
        <div className="absolute inset-0"
          style={{ background: "linear-gradient(to bottom,transparent 50%,rgba(26,26,26,0.92) 100%)" }} />
      </div>
      {/* L5: gold crest */}
      {dec.showTopMotif && (
        <div className="absolute" style={{ top: 8, left: "50%", transform: "translateX(-50%)" }}>
          <GoldCrest c={a} />
        </div>
      )}
      {/* L4: corner L-brackets */}
      {dec.showCorners && (<>
        <div className="absolute" style={{ top: 10, left: 10 }}><GoldLBracket c={a} r={0} /></div>
        <div className="absolute" style={{ top: 10, right: 10 }}><GoldLBracket c={a} r={90} /></div>
        <div className="absolute" style={{ bottom: 10, left: 10 }}><GoldLBracket c={a} r={270} /></div>
        <div className="absolute" style={{ bottom: 10, right: 10 }}><GoldLBracket c={a} r={180} /></div>
      </>)}
      {/* L7: text area bottom 55% */}
      <div className="absolute flex flex-col items-center justify-start text-center"
        style={{ top: "45%", left: 0, right: 0, bottom: 0, background: state.cardBg,
          paddingLeft: 32, paddingRight: 32, paddingTop: 16, paddingBottom: 20, gap: 4 }}>
        {label(state.tagline, a, { letterSpacing: "0.22em" })}
        {dec.showDividers && (
          <div style={{ width: "60%", height: 1, background: a, opacity: 0.4, margin: "4px 0" }} />
        )}
        <div style={{ fontFamily: state.fontFamily, fontStyle: state.fontStyle, fontWeight: fw(state.fontFamily), color: state.textColor, fontSize: 30, lineHeight: 1.25 }}>
          {state.brideName}<br /><span style={{ color: a, fontSize: 19 }}>&amp;</span><br />{state.groomName}
        </div>
        {dec.showDividers && (
          <div style={{ width: "60%", height: 1, background: a, opacity: 0.4, margin: "4px 0" }} />
        )}
        {label(state.date, state.textColor, { opacity: 0.7, letterSpacing: "0.2em" })}
        <p style={{ color: state.textColor, ...M, fontSize: 7, opacity: 0.5 }}>{state.time}</p>
        <p style={{ color: state.textColor, ...M, fontSize: 10, fontWeight: 600, marginTop: 4 }}>{state.venue}</p>
        <p style={{ color: state.textColor, ...M, fontSize: 8, opacity: 0.5 }}>{state.address}</p>
        <p style={{ color: state.textColor, ...M, fontSize: 8, fontStyle: "italic", opacity: 0.55, marginTop: 2 }}>{state.familyLine}</p>
        {label(`RSVP · ${state.rsvpDate}`, a, { marginTop: 5 })}
      </div>
      <MusicBadge music={template.defaultContent.music} bg="#1a1a1a" />
    </div>
  );
}

// ─── 7. BoldDateCard ──────────────────────────────────────────────────────────

function ArtDecoFanCorner({ c, r = 0 }: { c: string; r?: number }) {
  return (
    <svg viewBox="0 0 60 60" width="52" height="52" fill="none"
      style={{ transform: `rotate(${r}deg)`, display: "block" }}>
      {[0,5,11,17,23,29,35,40].map((angle, i) => {
        const rad = angle * Math.PI / 180;
        const len = 38 + (i % 2 === 0 ? 2 : 0);
        return (
          <g key={i}>
            <line x1="0" y1="0" x2={Math.cos(rad)*len} y2={Math.sin(rad)*len}
              stroke={c} strokeWidth="1.2" opacity={0.7 + i * 0.02} />
            <circle cx={Math.cos(rad)*len} cy={Math.sin(rad)*len} r="1.5" fill={c} opacity="0.6" />
          </g>
        );
      })}
      <path d="M38 0 Q28 14 0 40" stroke={c} strokeWidth="1" fill="none" opacity="0.7" />
      <path d="M28 0 Q20 10 0 28" stroke={c} strokeWidth="0.8" fill="none" opacity="0.45" />
      <circle cx="0" cy="0" r="3.5" fill={c} opacity="0.9" />
    </svg>
  );
}

function DoubleRuleDivider({ c }: { c: string }) {
  return (
    <div style={{ width: "100%", margin: "6px 0" }}>
      <div style={{ height: 2, background: c, opacity: 0.7 }} />
      <div style={{ height: 4 }} />
      <div style={{ height: 1, background: c, opacity: 0.4 }} />
    </div>
  );
}

function BoldDateCard({ state, template, previewRef }: Props) {
  const a = state.accentColor;
  const dec = state.decorations;
  const dayMatch = state.date.match(/\b(\d{1,2})\b/);
  const dayNumber = dayMatch ? dayMatch[1] : "01";
  return (
    <div ref={previewRef} className="w-full max-w-md aspect-[3/4] relative overflow-hidden"
      style={{ background: state.cardBg, boxShadow: "0 40px 80px -20px rgba(0,0,0,0.8)" }}>
      {/* L2: Art deco SVG frame — absolute lines */}
      <div className="absolute pointer-events-none" style={{ inset: 8, border: `1px solid ${a}`, opacity: 0.9 }} />
      <div className="absolute pointer-events-none" style={{ inset: 16, border: `0.8px solid ${a}`, opacity: 0.4 }} />
      {/* Side ornaments */}
      {[
        { style: { top: "50%", left: 4, transform: "translateY(-50%)" } },
        { style: { top: "50%", right: 4, transform: "translateY(-50%) rotate(180deg)" } },
      ].map((p, i) => (
        <div key={i} className="absolute" style={p.style}>
          <svg viewBox="0 0 14 24" width="14" height="24" fill="none">
            <line x1="7" y1="0" x2="7" y2="7" stroke={a} strokeWidth="1.5" opacity="0.7" />
            <line x1="7" y1="17" x2="7" y2="24" stroke={a} strokeWidth="1.5" opacity="0.7" />
            <line x1="3" y1="8" x2="11" y2="8" stroke={a} strokeWidth="1" opacity="0.6" />
            <line x1="1" y1="11" x2="13" y2="11" stroke={a} strokeWidth="1" opacity="0.5" />
            <line x1="3" y1="14" x2="11" y2="14" stroke={a} strokeWidth="1" opacity="0.6" />
            <circle cx="7" cy="12" r="2.5" fill={a} opacity="0.7" />
          </svg>
        </div>
      ))}
      {[
        { style: { left: "50%", top: 4, transform: "translateX(-50%)" } },
        { style: { left: "50%", bottom: 4, transform: "translateX(-50%) rotate(180deg)" } },
      ].map((p, i) => (
        <div key={i} className="absolute" style={p.style}>
          <svg viewBox="0 0 24 14" width="24" height="14" fill="none">
            <line x1="0" y1="7" x2="7" y2="7" stroke={a} strokeWidth="1.5" opacity="0.7" />
            <line x1="17" y1="7" x2="24" y2="7" stroke={a} strokeWidth="1.5" opacity="0.7" />
            <line x1="8" y1="3" x2="8" y2="11" stroke={a} strokeWidth="1" opacity="0.6" />
            <line x1="11" y1="1" x2="11" y2="13" stroke={a} strokeWidth="1" opacity="0.5" />
            <line x1="14" y1="3" x2="14" y2="11" stroke={a} strokeWidth="1" opacity="0.6" />
            <circle cx="12" cy="7" r="2.5" fill={a} opacity="0.7" />
          </svg>
        </div>
      ))}
      {/* L4: fan corners */}
      {dec.showCorners && (<>
        <div className="absolute" style={{ top: 0, left: 0 }}><ArtDecoFanCorner c={a} r={0} /></div>
        <div className="absolute" style={{ top: 0, right: 0 }}><ArtDecoFanCorner c={a} r={90} /></div>
        <div className="absolute" style={{ bottom: 0, left: 0 }}><ArtDecoFanCorner c={a} r={270} /></div>
        <div className="absolute" style={{ bottom: 0, right: 0 }}><ArtDecoFanCorner c={a} r={180} /></div>
      </>)}
      {/* L5: Save The Date top motif */}
      {dec.showTopMotif && (
        <div className="absolute flex items-center gap-2" style={{ top: 24, left: 28, right: 28 }}>
          <div className="flex-1 h-px" style={{ background: a, opacity: 0.5 }} />
          <p style={{ color: a, ...M, fontSize: 7, letterSpacing: "0.35em", textTransform: "uppercase", fontWeight: 700, whiteSpace: "nowrap" }}>
            SAVE THE DATE
          </p>
          <div className="flex-1 h-px" style={{ background: a, opacity: 0.5 }} />
        </div>
      )}
      {/* L7: content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center"
        style={{ paddingLeft: 36, paddingRight: 36, gap: 0 }}>
        <div style={{ color: a, fontFamily: state.fontFamily, fontSize: 108, lineHeight: 1, fontWeight: 700, letterSpacing: "-0.02em" }}>
          {dayNumber}
        </div>
        <p style={{ color: state.textColor, ...M, fontSize: 7.5, letterSpacing: "0.32em", textTransform: "uppercase", opacity: 0.75, marginTop: 2 }}>
          {state.date}
        </p>
        {dec.showDividers && <DoubleRuleDivider c={a} />}
        <div style={{ fontFamily: state.fontFamily, fontStyle: state.fontStyle, color: state.textColor, fontSize: 22, lineHeight: 1.3, marginTop: 4 }}>
          {state.brideName}<br /><span style={{ color: a, fontSize: 15 }}>&amp;</span><br />{state.groomName}
        </div>
        {dec.showDividers && <DoubleRuleDivider c={a} />}
        <p style={{ color: state.textColor, ...M, fontSize: 7, opacity: 0.55 }}>{state.time}</p>
        <p style={{ color: state.textColor, ...M, fontSize: 9, fontWeight: 600, marginTop: 4 }}>{state.venue}</p>
        <p style={{ color: state.textColor, ...M, fontSize: 7.5, opacity: 0.5 }}>{state.address}</p>
        {label(`RSVP · ${state.rsvpDate}`, a, { marginTop: 6 })}
      </div>
      <MusicBadge music={template.defaultContent.music} bg="#1a1a1a" />
    </div>
  );
}

// ─── 8. ArtDecoGoldCard ───────────────────────────────────────────────────────

function ArtDecoSunburstCorner({ c, r = 0 }: { c: string; r?: number }) {
  return (
    <svg viewBox="0 0 72 72" width="62" height="62" fill="none"
      style={{ transform: `rotate(${r}deg)`, display: "block" }}>
      {Array.from({ length: 12 }, (_, i) => {
        const angle = i * 3.5, rad = angle * Math.PI / 180;
        return (
          <g key={i}>
            <line x1={Math.cos(rad)*4} y1={Math.sin(rad)*4}
              x2={Math.cos(rad)*55} y2={Math.sin(rad)*55}
              stroke={c} strokeWidth="1.2" opacity="0.75" />
            <circle cx={Math.cos(rad)*55} cy={Math.sin(rad)*55} r="1.8" fill={c} opacity="0.65" />
          </g>
        );
      })}
      <path d="M55 0 Q44 20 28 36 Q14 50 0 55" stroke={c} strokeWidth="1.2" fill="none" opacity="0.7" />
      <path d="M42 0 Q34 15 22 28 Q10 38 0 42" stroke={c} strokeWidth="0.8" fill="none" opacity="0.45" />
      <circle cx="55" cy="0" r="3" fill={c} opacity="0.8" />
      <circle cx="0" cy="55" r="3" fill={c} opacity="0.8" />
      <circle cx="0" cy="0" r="5" fill={c} opacity="0.9" />
      <circle cx="0" cy="0" r="2.5" fill="black" opacity="0.5" />
    </svg>
  );
}

function ArtDecoSunburstArch({ c }: { c: string }) {
  return (
    <svg viewBox="0 0 160 80" width="148" height="74" fill="none">
      {Array.from({ length: 16 }, (_, i) => {
        const angle = i * 11.5 - 87, rad = angle * Math.PI / 180;
        return <line key={i} x1="80" y1="75"
          x2={80 + Math.cos(rad)*58} y2={75 + Math.sin(rad)*58}
          stroke={c} strokeWidth="1.4" opacity="0.55" />;
      })}
      <path d="M20 75 Q20 20 80 20 Q140 20 140 75" stroke={c} strokeWidth="2" fill="none" opacity="0.85" />
      <path d="M30 75 Q30 28 80 28 Q130 28 130 75" stroke={c} strokeWidth="1" fill="none" opacity="0.5" />
      <circle cx="80" cy="24" r="5" fill={c} opacity="0.9" />
      <circle cx="80" cy="24" r="2.5" fill="black" opacity="0.4" />
      <polygon points="80,4 83,12 80,10 77,12" fill={c} opacity="0.85" />
      <circle cx="20" cy="75" r="4" fill={c} opacity="0.75" />
      <circle cx="140" cy="75" r="4" fill={c} opacity="0.75" />
      {Array.from({ length: 8 }, (_, i) => {
        const t = i / 7, angle = Math.PI * t;
        return <circle key={i} cx={80 + Math.cos(angle)*58} cy={75 - Math.sin(angle)*58}
          r="1.8" fill={c} opacity="0.5" />;
      })}
    </svg>
  );
}

function ArtDecoBarDivider({ c }: { c: string }) {
  return (
    <div className="flex items-center gap-1.5 w-full" style={{ margin: "6px 0" }}>
      <div className="flex-1 h-px" style={{ background: c, opacity: 0.6 }} />
      <svg viewBox="0 0 56 18" width="52" height="16" fill="none">
        <path d="M4 9 L8 5 L12 9 L8 13Z" stroke={c} strokeWidth="1" fill="none" opacity="0.7" />
        <path d="M44 9 L48 5 L52 9 L48 13Z" stroke={c} strokeWidth="1" fill="none" opacity="0.7" />
        <polygon points="28,3 33,9 28,15 23,9" stroke={c} strokeWidth="1.2" fill={c} fillOpacity="0.2" opacity="0.9" />
        <circle cx="28" cy="9" r="2.5" fill={c} opacity="0.85" />
        <line x1="14" y1="9" x2="21" y2="9" stroke={c} strokeWidth="1" opacity="0.5" />
        <line x1="35" y1="9" x2="42" y2="9" stroke={c} strokeWidth="1" opacity="0.5" />
      </svg>
      <div className="flex-1 h-px" style={{ background: c, opacity: 0.6 }} />
    </div>
  );
}

function ArtDecoGoldCard({ state, template, previewRef }: Props) {
  const a = state.accentColor;
  const dec = state.decorations;
  return (
    <div ref={previewRef} className="w-full max-w-md aspect-[3/4] relative overflow-hidden"
      style={{ background: state.cardBg, boxShadow: "0 40px 80px -20px rgba(0,0,0,0.9)" }}>
      {/* L1: diagonal crosshatch */}
      <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id="adg-hatch" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
            <line x1="0" y1="20" x2="20" y2="0" stroke={a} strokeWidth="0.5" opacity="0.04" />
            <line x1="0" y1="0" x2="20" y2="20" stroke={a} strokeWidth="0.5" opacity="0.04" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#adg-hatch)" />
      </svg>
      {/* L2: triple border */}
      <div className="absolute pointer-events-none" style={{ inset: 0, border: `8px solid ${a}` }} />
      <div className="absolute pointer-events-none" style={{ inset: 12, border: `1px solid ${a}80` }} />
      <div className="absolute pointer-events-none" style={{ inset: 18, border: `1px solid ${a}45` }} />
      {/* L4: sunburst corners */}
      {dec.showCorners && (<>
        <div className="absolute" style={{ top: 0, left: 0 }}><ArtDecoSunburstCorner c={a} r={0} /></div>
        <div className="absolute" style={{ top: 0, right: 0 }}><ArtDecoSunburstCorner c={a} r={90} /></div>
        <div className="absolute" style={{ bottom: 0, left: 0 }}><ArtDecoSunburstCorner c={a} r={270} /></div>
        <div className="absolute" style={{ bottom: 0, right: 0 }}><ArtDecoSunburstCorner c={a} r={180} /></div>
      </>)}
      {/* L5: sunburst arch */}
      {dec.showTopMotif && (
        <div className="absolute" style={{ top: 24, left: "50%", transform: "translateX(-50%)" }}>
          <ArtDecoSunburstArch c={a} />
        </div>
      )}
      {/* L6+7: content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center"
        style={{ paddingLeft: 44, paddingRight: 44, paddingTop: dec.showTopMotif ? 104 : 38, paddingBottom: 28, gap: 4 }}>
        {state.couplePhoto && <Photo src={state.couplePhoto} ring={a} size={60} />}
        {label(state.tagline, a, { letterSpacing: "0.25em", marginBottom: 2 })}
        {dec.showDividers && <ArtDecoBarDivider c={a} />}
        {/* Gold foil names */}
        <div style={{
          fontFamily: state.fontFamily, fontStyle: state.fontStyle, fontSize: 30, lineHeight: 1.28,
          background: `linear-gradient(135deg,#8b6914,${a},#f0d080,#c9a84c,#f0d080,#8b6914)`,
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
        }}>{state.brideName}</div>
        <div style={{
          fontSize: 20, fontFamily: state.fontFamily, fontStyle: "italic", lineHeight: 1.1,
          background: `linear-gradient(135deg,#8b6914,${a},#f0d080)`,
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
        }}>&amp;</div>
        <div style={{
          fontFamily: state.fontFamily, fontStyle: state.fontStyle, fontSize: 30, lineHeight: 1.28,
          background: `linear-gradient(135deg,#8b6914,${a},#f0d080,#c9a84c,#f0d080,#8b6914)`,
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
        }}>{state.groomName}</div>
        {dec.showDividers && <ArtDecoBarDivider c={a} />}
        {label(state.date, state.textColor, { opacity: 0.7, letterSpacing: "0.22em", marginTop: 4 })}
        <p style={{ color: state.textColor, ...M, fontSize: 7, opacity: 0.5 }}>{state.time}</p>
        <p style={{ color: a, ...M, fontSize: 10, fontWeight: 600, marginTop: 4 }}>{state.venue}</p>
        <p style={{ color: state.textColor, ...M, fontSize: 8, opacity: 0.55 }}>{state.address}</p>
        <p style={{ color: state.textColor, ...M, fontSize: 8, fontStyle: "italic", opacity: 0.55, marginTop: 2 }}>{state.familyLine}</p>
        {label(`RSVP · ${state.rsvpDate}`, a, { marginTop: 6 })}
      </div>
      <MusicBadge music={template.defaultContent.music} bg="#0d0d0d" />
    </div>
  );
}

// ─── Router ───────────────────────────────────────────────────────────────────

export default function InvitationCard({ state, template, previewRef }: Props) {
  const safeState: CardState = {
    ...state,
    decorations: state.decorations ?? {
      showCorners: true,
      showTopMotif: true,
      showDividers: true,
      borderStyle: "thick",
    },
  };
  switch (template.id) {
    case "royal-ganesh":    return <RoyalGaneshCard    state={safeState} template={template} previewRef={previewRef} />;
    case "nikah-arch":      return <NikahArchCard       state={safeState} template={template} previewRef={previewRef} />;
    case "ivory-chapel":    return <IvoryChapelCard     state={safeState} template={template} previewRef={previewRef} />;
    case "editorial-noir":  return <EditorialNoirCard   state={safeState} template={template} previewRef={previewRef} />;
    case "botanical-bloom": return <BotanicalBloomCard  state={safeState} template={template} previewRef={previewRef} />;
    case "photo-luxe":      return <PhotoLuxeCard       state={safeState} template={template} previewRef={previewRef} />;
    case "bold-date":       return <BoldDateCard        state={safeState} template={template} previewRef={previewRef} />;
    case "art-deco-gold":   return <ArtDecoGoldCard     state={safeState} template={template} previewRef={previewRef} />;
    default:                return <RoyalGaneshCard     state={safeState} template={template} previewRef={previewRef} />;
  }
}

