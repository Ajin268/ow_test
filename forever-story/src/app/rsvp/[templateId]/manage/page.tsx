"use client";

import { use, useEffect, useState, useCallback } from "react";
import Link from "next/link";

// ─── Types ────────────────────────────────────────────────────────────────────

interface RsvpSubmission {
  id: number;
  name: string;
  email: string;
  attendance: "accept" | "decline" | "maybe";
  guests: number;
  dietary: string;
  message: string;
  submittedAt: string;
}

// ─── Helper: load from localStorage ──────────────────────────────────────────

function loadSubmissions(templateId: string): RsvpSubmission[] {
  try {
    const raw = localStorage.getItem(`rsvp_submissions_${templateId}`);
    if (!raw) return [];
    return JSON.parse(raw) as RsvpSubmission[];
  } catch {
    return [];
  }
}

// ─── Stat Card ────────────────────────────────────────────────────────────────

function StatCard({
  label,
  value,
  accent = false,
}: {
  label: string;
  value: number | string;
  accent?: boolean;
}) {
  return (
    <div
      style={{
        flex: "1 1 120px",
        background: accent ? "rgba(233,195,73,0.07)" : "rgba(255,255,255,0.03)",
        border: accent ? "1px solid rgba(233,195,73,0.25)" : "1px solid rgba(255,255,255,0.07)",
        borderRadius: "14px",
        padding: "20px 18px",
        textAlign: "center",
        minWidth: "100px",
      }}
    >
      <p
        style={{
          fontSize: "clamp(22px, 4vw, 32px)",
          fontWeight: 600,
          color: accent ? "#e9c349" : "#fdf9f5",
          fontFamily: "var(--font-playfair), 'Playfair Display', serif",
          margin: "0 0 6px",
          lineHeight: 1.1,
        }}
      >
        {value}
      </p>
      <p
        style={{
          fontSize: "10px",
          fontWeight: 700,
          textTransform: "uppercase",
          letterSpacing: "0.18em",
          color: "rgba(255,255,255,0.3)",
          margin: 0,
          fontFamily: "var(--font-montserrat), 'Montserrat', sans-serif",
        }}
      >
        {label}
      </p>
    </div>
  );
}

// ─── Attendance badge ─────────────────────────────────────────────────────────

function AttendanceBadge({ value }: { value: RsvpSubmission["attendance"] }) {
  const config: Record<
    RsvpSubmission["attendance"],
    { label: string; bg: string; color: string; border: string }
  > = {
    accept: {
      label: "Accepted",
      bg: "rgba(34,197,94,0.12)",
      color: "rgba(74,222,128,0.9)",
      border: "rgba(34,197,94,0.25)",
    },
    decline: {
      label: "Declined",
      bg: "rgba(239,68,68,0.12)",
      color: "rgba(252,165,165,0.9)",
      border: "rgba(239,68,68,0.25)",
    },
    maybe: {
      label: "Maybe",
      bg: "rgba(234,179,8,0.12)",
      color: "rgba(253,224,71,0.9)",
      border: "rgba(234,179,8,0.25)",
    },
  };
  const c = config[value];
  return (
    <span
      style={{
        display: "inline-block",
        padding: "4px 10px",
        borderRadius: "20px",
        fontSize: "11px",
        fontWeight: 600,
        letterSpacing: "0.06em",
        background: c.bg,
        color: c.color,
        border: `1px solid ${c.border}`,
        whiteSpace: "nowrap",
        fontFamily: "var(--font-montserrat), 'Montserrat', sans-serif",
      }}
    >
      {c.label}
    </span>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function ManageRsvpPage({
  params,
}: {
  params: Promise<{ templateId: string }>;
}) {
  const { templateId } = use(params);
  const [submissions, setSubmissions] = useState<RsvpSubmission[]>([]);
  const [clearConfirm, setClearConfirm] = useState(false);

  const refresh = useCallback(() => {
    setSubmissions(loadSubmissions(templateId));
  }, [templateId]);

  // Initial load + polling every 5 s
  useEffect(() => {
    refresh();
    const id = setInterval(refresh, 5000);
    return () => clearInterval(id);
  }, [refresh]);

  // ── Derived stats ───────────────────────────────────────────────────────────
  const total = submissions.length;
  const accepted = submissions.filter((s) => s.attendance === "accept").length;
  const declined = submissions.filter((s) => s.attendance === "decline").length;
  const maybe = submissions.filter((s) => s.attendance === "maybe").length;
  const totalGuests = submissions.reduce((sum, s) => sum + (s.guests ?? 0), 0);

  // ── Clear all ───────────────────────────────────────────────────────────────
  function handleClear() {
    if (!clearConfirm) {
      setClearConfirm(true);
      setTimeout(() => setClearConfirm(false), 4000);
      return;
    }
    localStorage.removeItem(`rsvp_submissions_${templateId}`);
    setSubmissions([]);
    setClearConfirm(false);
  }

  // ── Export CSV ──────────────────────────────────────────────────────────────
  function handleExportCsv() {
    const header = ["ID", "Name", "Email", "Attendance", "Guests", "Dietary", "Message", "Submitted At"];
    const rows = submissions.map((s) => [
      String(s.id),
      `"${s.name.replace(/"/g, '""')}"`,
      `"${s.email.replace(/"/g, '""')}"`,
      s.attendance,
      String(s.guests),
      `"${(s.dietary ?? "").replace(/"/g, '""')}"`,
      `"${(s.message ?? "").replace(/"/g, '""').replace(/\n/g, " ")}"`,
      new Date(s.submittedAt).toLocaleString(),
    ]);

    const csv = [header, ...rows].map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `rsvp-${templateId}-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  // ── Format date ─────────────────────────────────────────────────────────────
  function fmtDate(iso: string): string {
    try {
      return new Date(iso).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return iso;
    }
  }

  const mono: React.CSSProperties = {
    fontFamily: "var(--font-montserrat), 'Montserrat', sans-serif",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f0d0a",
        ...mono,
      }}
    >
      {/* ── Top navbar ────────────────────────────────────────────────────────── */}
      <nav
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          height: "60px",
          display: "flex",
          alignItems: "center",
          padding: "0 28px",
          background: "rgba(15,13,10,0.95)",
          backdropFilter: "blur(16px)",
          borderBottom: "1px solid rgba(233,195,73,0.1)",
          boxShadow: "0 4px 24px rgba(0,0,0,0.4)",
          gap: "16px",
        }}
      >
        {/* Brand */}
        <Link href="/" style={{ textDecoration: "none", flexShrink: 0 }}>
          <span
            style={{
              fontFamily: "var(--font-playfair), 'Playfair Display', serif",
              fontSize: "18px",
              fontWeight: 600,
              background: "linear-gradient(135deg, #c9a84c 0%, #f0d080 45%, #c9a84c 85%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              letterSpacing: "-0.01em",
            }}
          >
            Forever Story
          </span>
        </Link>

        <div style={{ width: 1, height: 18, background: "rgba(255,255,255,0.1)" }} />

        {/* Breadcrumb */}
        <div style={{ display: "flex", alignItems: "center", gap: "6px", flex: 1, overflow: "hidden" }}>
          <Link
            href={`/editor/${templateId}`}
            style={{
              fontSize: "11px",
              color: "rgba(255,255,255,0.3)",
              textDecoration: "none",
              letterSpacing: "0.08em",
              whiteSpace: "nowrap",
            }}
          >
            ← Back to Editor
          </Link>
          <span style={{ color: "rgba(255,255,255,0.12)", fontSize: "10px" }}>›</span>
          <span
            style={{
              fontSize: "11px",
              color: "rgba(233,195,73,0.65)",
              letterSpacing: "0.06em",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            RSVP Manager
          </span>
        </div>

        {/* Action buttons */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px", flexShrink: 0 }}>
          <button
            onClick={handleExportCsv}
            disabled={total === 0}
            style={{
              padding: "8px 16px",
              borderRadius: "8px",
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.1)",
              color: total === 0 ? "rgba(255,255,255,0.2)" : "rgba(255,255,255,0.6)",
              fontSize: "11px",
              fontWeight: 500,
              letterSpacing: "0.08em",
              cursor: total === 0 ? "not-allowed" : "pointer",
              transition: "all 0.2s",
              ...mono,
            }}
            onMouseEnter={(e) => { if (total > 0) { e.currentTarget.style.color = "#fff"; e.currentTarget.style.background = "rgba(255,255,255,0.1)"; } }}
            onMouseLeave={(e) => { e.currentTarget.style.color = total === 0 ? "rgba(255,255,255,0.2)" : "rgba(255,255,255,0.6)"; e.currentTarget.style.background = "rgba(255,255,255,0.06)"; }}
          >
            ↓ Export CSV
          </button>

          <button
            onClick={handleClear}
            disabled={total === 0}
            style={{
              padding: "8px 16px",
              borderRadius: "8px",
              background: clearConfirm ? "rgba(239,68,68,0.15)" : "rgba(255,255,255,0.04)",
              border: clearConfirm ? "1px solid rgba(239,68,68,0.4)" : "1px solid rgba(255,255,255,0.08)",
              color: clearConfirm ? "rgba(252,165,165,0.9)" : (total === 0 ? "rgba(255,255,255,0.2)" : "rgba(255,100,80,0.5)"),
              fontSize: "11px",
              fontWeight: 500,
              letterSpacing: "0.08em",
              cursor: total === 0 ? "not-allowed" : "pointer",
              transition: "all 0.2s",
              ...mono,
            }}
          >
            {clearConfirm ? "Confirm Clear?" : "Clear All"}
          </button>
        </div>
      </nav>

      {/* ── Main content ──────────────────────────────────────────────────────── */}
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "40px 24px 60px",
        }}
      >
        {/* Page title */}
        <div style={{ marginBottom: "32px" }}>
          <h1
            style={{
              fontFamily: "var(--font-playfair), 'Playfair Display', serif",
              fontSize: "clamp(26px, 4vw, 36px)",
              fontWeight: 600,
              color: "#fdf9f5",
              margin: "0 0 8px",
              letterSpacing: "-0.01em",
            }}
          >
            RSVP Dashboard
          </h1>
          <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.3)", fontWeight: 300, margin: 0 }}>
            Invitation ID:{" "}
            <code
              style={{
                fontFamily: "monospace",
                color: "rgba(233,195,73,0.5)",
                background: "rgba(233,195,73,0.07)",
                padding: "1px 6px",
                borderRadius: "4px",
                fontSize: "12px",
              }}
            >
              {templateId}
            </code>
            {" · "}
            <span style={{ color: "rgba(255,255,255,0.18)", fontSize: "11px" }}>
              Refreshes every 5 seconds
            </span>
          </p>
        </div>

        {/* ── Stats row ──────────────────────────────────────────────────────── */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "12px",
            marginBottom: "36px",
          }}
        >
          <StatCard label="Total RSVPs" value={total} accent />
          <StatCard label="Accepted" value={accepted} />
          <StatCard label="Declined" value={declined} />
          <StatCard label="Maybe" value={maybe} />
          <StatCard label="Total Guests" value={totalGuests} />
        </div>

        {/* ── Table or empty state ─────────────────────────────────────────── */}
        {total === 0 ? (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "80px 40px",
              background: "rgba(255,255,255,0.02)",
              border: "1px solid rgba(255,255,255,0.06)",
              borderRadius: "18px",
              textAlign: "center",
            }}
          >
            <div
              style={{
                width: "60px",
                height: "60px",
                borderRadius: "50%",
                background: "rgba(233,195,73,0.06)",
                border: "1px solid rgba(233,195,73,0.15)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: "20px",
                fontSize: "22px",
              }}
            >
              ✦
            </div>
            <h3
              style={{
                fontFamily: "var(--font-playfair), 'Playfair Display', serif",
                fontSize: "22px",
                fontWeight: 600,
                color: "#fdf9f5",
                margin: "0 0 10px",
              }}
            >
              No RSVPs yet
            </h3>
            <p
              style={{
                fontSize: "14px",
                color: "rgba(255,255,255,0.3)",
                fontWeight: 300,
                maxWidth: "320px",
                lineHeight: 1.7,
                margin: "0 0 28px",
              }}
            >
              Once your guests submit their RSVPs, they will appear here in real time.
            </p>
            <Link
              href={`/rsvp/${templateId}`}
              style={{
                padding: "10px 24px",
                borderRadius: "10px",
                background: "rgba(233,195,73,0.1)",
                border: "1px solid rgba(233,195,73,0.25)",
                color: "rgba(233,195,73,0.8)",
                fontSize: "12px",
                fontWeight: 600,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                textDecoration: "none",
                transition: "all 0.2s",
              }}
            >
              Preview RSVP Form →
            </Link>
          </div>
        ) : (
          <div
            style={{
              background: "rgba(255,255,255,0.02)",
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: "18px",
              overflow: "hidden",
            }}
          >
            {/* Table header */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "minmax(140px,1.6fr) minmax(160px,1.6fr) 110px 60px minmax(120px,1fr) minmax(120px,1fr) 130px",
                gap: "0",
                padding: "14px 20px",
                background: "rgba(255,255,255,0.03)",
                borderBottom: "1px solid rgba(255,255,255,0.07)",
              }}
            >
              {["Name", "Email", "Attendance", "Guests", "Dietary", "Message", "Submitted"].map((h) => (
                <span
                  key={h}
                  style={{
                    fontSize: "9px",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.2em",
                    color: "rgba(255,255,255,0.25)",
                    padding: "0 8px",
                  }}
                >
                  {h}
                </span>
              ))}
            </div>

            {/* Table rows */}
            {submissions.map((s, idx) => (
              <div
                key={s.id}
                style={{
                  display: "grid",
                  gridTemplateColumns: "minmax(140px,1.6fr) minmax(160px,1.6fr) 110px 60px minmax(120px,1fr) minmax(120px,1fr) 130px",
                  gap: "0",
                  padding: "16px 20px",
                  borderBottom: idx < submissions.length - 1 ? "1px solid rgba(255,255,255,0.05)" : "none",
                  alignItems: "flex-start",
                  transition: "background 0.15s",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.025)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
              >
                {/* Name */}
                <div style={{ padding: "0 8px" }}>
                  <p style={{ fontSize: "14px", fontWeight: 500, color: "#fdf9f5", margin: 0, lineHeight: 1.4 }}>{s.name}</p>
                </div>

                {/* Email */}
                <div style={{ padding: "0 8px" }}>
                  <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.45)", margin: 0, wordBreak: "break-all", fontWeight: 300 }}>{s.email}</p>
                </div>

                {/* Attendance badge */}
                <div style={{ padding: "0 8px" }}>
                  <AttendanceBadge value={s.attendance} />
                </div>

                {/* Guests */}
                <div style={{ padding: "0 8px" }}>
                  <p style={{ fontSize: "14px", color: s.guests > 0 ? "rgba(255,255,255,0.6)" : "rgba(255,255,255,0.2)", margin: 0, fontWeight: 300 }}>
                    {s.guests > 0 ? s.guests : "—"}
                  </p>
                </div>

                {/* Dietary */}
                <div style={{ padding: "0 8px" }}>
                  <p style={{ fontSize: "13px", color: s.dietary ? "rgba(255,255,255,0.5)" : "rgba(255,255,255,0.15)", margin: 0, fontWeight: 300, lineHeight: 1.5 }}>
                    {s.dietary || "—"}
                  </p>
                </div>

                {/* Message */}
                <div style={{ padding: "0 8px" }}>
                  <p
                    style={{
                      fontSize: "13px",
                      color: s.message ? "rgba(255,255,255,0.45)" : "rgba(255,255,255,0.15)",
                      margin: 0,
                      fontWeight: 300,
                      lineHeight: 1.5,
                      display: "-webkit-box",
                      WebkitLineClamp: 3,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                    }}
                  >
                    {s.message || "—"}
                  </p>
                </div>

                {/* Date */}
                <div style={{ padding: "0 8px" }}>
                  <p style={{ fontSize: "11px", color: "rgba(255,255,255,0.25)", margin: 0, fontWeight: 300, lineHeight: 1.5 }}>
                    {fmtDate(s.submittedAt)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Quick link to the RSVP form */}
        {total > 0 && (
          <div style={{ marginTop: "24px", display: "flex", gap: "12px", flexWrap: "wrap", alignItems: "center" }}>
            <Link
              href={`/rsvp/${templateId}`}
              style={{
                fontSize: "12px",
                color: "rgba(233,195,73,0.5)",
                textDecoration: "none",
                letterSpacing: "0.06em",
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                padding: "8px 16px",
                borderRadius: "8px",
                border: "1px solid rgba(233,195,73,0.15)",
                background: "rgba(233,195,73,0.04)",
                transition: "all 0.2s",
              }}
            >
              View RSVP Form →
            </Link>
            <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.15)", margin: 0, fontWeight: 300 }}>
              Share the RSVP form link with your guests
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
