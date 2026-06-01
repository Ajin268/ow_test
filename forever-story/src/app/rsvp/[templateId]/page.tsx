"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";

// ─── Types ────────────────────────────────────────────────────────────────────

interface InvitationDetails {
  brideName: string;
  groomName: string;
  date: string;
  venue: string;
}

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

type AttendanceOption = "accept" | "decline" | "maybe";

// ─── Shared input style helpers ───────────────────────────────────────────────

const inputBase: React.CSSProperties = {
  width: "100%",
  background: "rgba(255,255,255,0.05)",
  border: "1px solid rgba(255,255,255,0.1)",
  borderRadius: "10px",
  padding: "12px 16px",
  color: "#ffffff",
  fontSize: "14px",
  fontWeight: 300,
  letterSpacing: "0.02em",
  outline: "none",
  fontFamily: "var(--font-montserrat), 'Montserrat', sans-serif",
  transition: "border 0.2s, background 0.2s, box-shadow 0.2s",
  boxSizing: "border-box",
};

function handleFocus(e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
  e.currentTarget.style.border = "1px solid #e9c349";
  e.currentTarget.style.background = "rgba(233,195,73,0.06)";
  e.currentTarget.style.boxShadow = "0 0 0 3px rgba(233,195,73,0.12)";
}

function handleBlur(e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
  e.currentTarget.style.border = "1px solid rgba(255,255,255,0.1)";
  e.currentTarget.style.background = "rgba(255,255,255,0.05)";
  e.currentTarget.style.boxShadow = "none";
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <label
      style={{
        display: "block",
        fontSize: "11px",
        fontWeight: 600,
        textTransform: "uppercase",
        letterSpacing: "0.18em",
        color: "rgba(255,255,255,0.4)",
        marginBottom: "8px",
        fontFamily: "var(--font-montserrat), 'Montserrat', sans-serif",
      }}
    >
      {children}
    </label>
  );
}

function GoldDivider() {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "14px",
        margin: "8px 0",
      }}
    >
      <div style={{ flex: 1, height: "1px", background: "linear-gradient(to right, transparent, rgba(233,195,73,0.3))" }} />
      <span style={{ color: "rgba(233,195,73,0.5)", fontSize: "10px" }}>✦</span>
      <div style={{ flex: 1, height: "1px", background: "linear-gradient(to left, transparent, rgba(233,195,73,0.3))" }} />
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function RsvpPage({
  params,
}: {
  params: Promise<{ templateId: string }>;
}) {
  const { templateId } = use(params);

  const [invitation, setInvitation] = useState<InvitationDetails>({
    brideName: "Bride",
    groomName: "Groom",
    date: "",
    venue: "",
  });

  // Form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [attendance, setAttendance] = useState<AttendanceOption>("accept");
  const [guests, setGuests] = useState(1);
  const [dietary, setDietary] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submittedName, setSubmittedName] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Load invitation details from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem(`forever-story-draft-${templateId}`);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<InvitationDetails>;
        setInvitation({
          brideName: parsed.brideName ?? "Bride",
          groomName: parsed.groomName ?? "Groom",
          date: parsed.date ?? "",
          venue: parsed.venue ?? "",
        });
      }
    } catch {
      // ignore parse errors
    }
  }, [templateId]);

  function validate(): boolean {
    const newErrors: Record<string, string> = {};
    if (!name.trim()) newErrors.name = "Full name is required.";
    if (!email.trim()) newErrors.email = "Email address is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      newErrors.email = "Please enter a valid email address.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    const submission: RsvpSubmission = {
      id: Date.now(),
      name: name.trim(),
      email: email.trim(),
      attendance,
      guests: attendance === "accept" ? guests : 0,
      dietary: dietary.trim(),
      message: message.trim(),
      submittedAt: new Date().toISOString(),
    };

    try {
      const key = `rsvp_submissions_${templateId}`;
      const existing: RsvpSubmission[] = JSON.parse(localStorage.getItem(key) ?? "[]");
      existing.push(submission);
      localStorage.setItem(key, JSON.stringify(existing));
    } catch {
      // storage full — still show success
    }

    setSubmittedName(name.trim());
    setSubmitted(true);
  }

  // ── Success screen ──────────────────────────────────────────────────────────
  if (submitted) {
    return (
      <div
        style={{
          minHeight: "100vh",
          background: "#0f0d0a",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "40px 20px",
          fontFamily: "var(--font-montserrat), 'Montserrat', sans-serif",
        }}
      >
        {/* Branding bar */}
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, height: 56, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(15,13,10,0.95)", backdropFilter: "blur(16px)", borderBottom: "1px solid rgba(233,195,73,0.12)", zIndex: 50 }}>
          <span
            style={{
              fontFamily: "var(--font-playfair), 'Playfair Display', serif",
              fontSize: "20px",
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
        </div>

        <div
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(233,195,73,0.2)",
            borderRadius: "24px",
            padding: "60px 48px",
            maxWidth: "480px",
            width: "100%",
            textAlign: "center",
            boxShadow: "0 40px 100px rgba(0,0,0,0.5), 0 0 60px rgba(233,195,73,0.05)",
          }}
        >
          {/* Gold checkmark */}
          <div
            style={{
              width: "72px",
              height: "72px",
              borderRadius: "50%",
              background: "linear-gradient(135deg, rgba(233,195,73,0.15), rgba(233,195,73,0.05))",
              border: "2px solid rgba(233,195,73,0.4)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 28px",
              boxShadow: "0 0 40px rgba(233,195,73,0.2)",
            }}
          >
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <path
                d="M7 16.5L13 22.5L25 10"
                stroke="#e9c349"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <h1
            style={{
              fontFamily: "var(--font-playfair), 'Playfair Display', serif",
              fontSize: "28px",
              fontWeight: 600,
              color: "#fdf9f5",
              margin: "0 0 14px",
              letterSpacing: "-0.01em",
              lineHeight: 1.3,
            }}
          >
            Thank you, {submittedName}!
          </h1>

          <p
            style={{
              fontSize: "15px",
              color: "rgba(255,255,255,0.5)",
              lineHeight: 1.7,
              marginBottom: "32px",
              fontWeight: 300,
            }}
          >
            Your RSVP has been received. We look forward to celebrating this special day with you.
          </p>

          <GoldDivider />

          <p
            style={{
              fontSize: "13px",
              color: "rgba(233,195,73,0.5)",
              marginTop: "28px",
              letterSpacing: "0.08em",
              fontWeight: 300,
            }}
          >
            — {invitation.brideName} &amp; {invitation.groomName}
          </p>
        </div>
      </div>
    );
  }

  // ── RSVP form ───────────────────────────────────────────────────────────────
  const attendanceOptions: { value: AttendanceOption; label: string; icon: string }[] = [
    { value: "accept", label: "Joyfully Accept", icon: "✦" },
    { value: "maybe", label: "Maybe", icon: "◈" },
    { value: "decline", label: "Regretfully Decline", icon: "✕" },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f0d0a",
        fontFamily: "var(--font-montserrat), 'Montserrat', sans-serif",
      }}
    >
      {/* ── Branding bar ─────────────────────────────────────────────────────── */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          height: 56,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "rgba(15,13,10,0.95)",
          backdropFilter: "blur(16px)",
          borderBottom: "1px solid rgba(233,195,73,0.12)",
          zIndex: 50,
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-playfair), 'Playfair Display', serif",
            fontSize: "20px",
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
      </div>

      {/* ── Page content ─────────────────────────────────────────────────────── */}
      <div
        style={{
          paddingTop: "80px",
          paddingBottom: "60px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: "96px 20px 60px",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: "520px",
          }}
        >
          {/* ── Invitation header ──────────────────────────────────────────── */}
          <div
            style={{
              textAlign: "center",
              marginBottom: "40px",
              padding: "40px 36px 32px",
              background: "rgba(255,255,255,0.02)",
              borderRadius: "20px",
              border: "1px solid rgba(233,195,73,0.15)",
              boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
            }}
          >
            <p
              style={{
                fontSize: "10px",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.3em",
                color: "rgba(233,195,73,0.6)",
                marginBottom: "18px",
              }}
            >
              You&rsquo;re Invited
            </p>

            <h1
              style={{
                fontFamily: "var(--font-playfair), 'Playfair Display', serif",
                fontSize: "clamp(24px, 5vw, 34px)",
                fontWeight: 600,
                color: "#fdf9f5",
                margin: "0 0 6px",
                letterSpacing: "-0.01em",
                lineHeight: 1.25,
              }}
            >
              {invitation.brideName} &amp; {invitation.groomName}
            </h1>

            <p
              style={{
                fontSize: "12px",
                fontWeight: 300,
                color: "rgba(233,195,73,0.55)",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                marginBottom: "20px",
              }}
            >
              wedding celebration
            </p>

            <GoldDivider />

            {(invitation.date || invitation.venue) && (
              <div style={{ marginTop: "20px", display: "flex", flexDirection: "column", gap: "8px" }}>
                {invitation.date && (
                  <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.55)", fontWeight: 300, letterSpacing: "0.04em" }}>
                    {invitation.date}
                  </p>
                )}
                {invitation.venue && (
                  <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.55)", fontWeight: 300 }}>
                    {invitation.venue}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* ── RSVP form card ─────────────────────────────────────────────── */}
          <div
            style={{
              background: "rgba(255,255,255,0.03)",
              borderRadius: "20px",
              border: "1px solid rgba(255,255,255,0.08)",
              padding: "36px 32px",
              boxShadow: "0 30px 80px rgba(0,0,0,0.4)",
            }}
          >
            <h2
              style={{
                fontFamily: "var(--font-playfair), 'Playfair Display', serif",
                fontSize: "22px",
                fontWeight: 600,
                color: "#fdf9f5",
                margin: "0 0 6px",
                letterSpacing: "-0.01em",
              }}
            >
              RSVP
            </h2>
            <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.35)", fontWeight: 300, marginBottom: "28px", lineHeight: 1.6 }}>
              Please let us know if you&rsquo;ll be joining us.
            </p>

            <form onSubmit={handleSubmit} noValidate style={{ display: "flex", flexDirection: "column", gap: "20px" }}>

              {/* Full Name */}
              <div>
                <FieldLabel>Full Name <span style={{ color: "#e9c349" }}>*</span></FieldLabel>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  style={{ ...inputBase, ...(errors.name ? { border: "1px solid rgba(220,80,80,0.6)" } : {}) }}
                  onFocus={handleFocus}
                  onBlur={handleBlur}
                />
                {errors.name && (
                  <p style={{ fontSize: "12px", color: "rgba(220,80,80,0.8)", marginTop: "6px" }}>{errors.name}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <FieldLabel>Email Address <span style={{ color: "#e9c349" }}>*</span></FieldLabel>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  style={{ ...inputBase, ...(errors.email ? { border: "1px solid rgba(220,80,80,0.6)" } : {}) }}
                  onFocus={handleFocus}
                  onBlur={handleBlur}
                />
                {errors.email && (
                  <p style={{ fontSize: "12px", color: "rgba(220,80,80,0.8)", marginTop: "6px" }}>{errors.email}</p>
                )}
              </div>

              {/* Attendance */}
              <div>
                <FieldLabel>Attendance</FieldLabel>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  {attendanceOptions.map((opt) => {
                    const isSelected = attendance === opt.value;
                    return (
                      <label
                        key={opt.value}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "14px",
                          padding: "14px 16px",
                          borderRadius: "10px",
                          border: isSelected
                            ? "1px solid rgba(233,195,73,0.45)"
                            : "1px solid rgba(255,255,255,0.07)",
                          background: isSelected ? "rgba(233,195,73,0.06)" : "rgba(255,255,255,0.02)",
                          cursor: "pointer",
                          transition: "all 0.2s",
                        }}
                      >
                        <input
                          type="radio"
                          name="attendance"
                          value={opt.value}
                          checked={isSelected}
                          onChange={() => setAttendance(opt.value)}
                          style={{ display: "none" }}
                        />
                        <div
                          style={{
                            width: "18px",
                            height: "18px",
                            borderRadius: "50%",
                            border: isSelected ? "2px solid #e9c349" : "2px solid rgba(255,255,255,0.2)",
                            background: isSelected ? "rgba(233,195,73,0.2)" : "transparent",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                            transition: "all 0.2s",
                          }}
                        >
                          {isSelected && (
                            <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#e9c349" }} />
                          )}
                        </div>
                        <span style={{ fontSize: "10px", color: isSelected ? "rgba(233,195,73,0.7)" : "rgba(255,255,255,0.2)", marginRight: "4px" }}>
                          {opt.icon}
                        </span>
                        <span
                          style={{
                            fontSize: "14px",
                            fontWeight: isSelected ? 500 : 300,
                            color: isSelected ? "#fdf9f5" : "rgba(255,255,255,0.45)",
                            transition: "all 0.2s",
                          }}
                        >
                          {opt.label}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Number of Guests — only shown when accepting */}
              {attendance === "accept" && (
                <div>
                  <FieldLabel>Number of Guests (including yourself)</FieldLabel>
                  <input
                    type="number"
                    min={1}
                    max={10}
                    value={guests}
                    onChange={(e) => setGuests(Math.min(10, Math.max(1, parseInt(e.target.value) || 1)))}
                    style={{ ...inputBase, width: "120px" }}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                  />
                </div>
              )}

              {/* Dietary Requirements */}
              <div>
                <FieldLabel>Dietary Requirements <span style={{ color: "rgba(255,255,255,0.2)", fontSize: "9px", letterSpacing: "0.1em" }}>OPTIONAL</span></FieldLabel>
                <input
                  type="text"
                  value={dietary}
                  onChange={(e) => setDietary(e.target.value)}
                  placeholder="e.g. Vegetarian, Gluten-free, Nut allergy…"
                  style={inputBase}
                  onFocus={handleFocus}
                  onBlur={handleBlur}
                />
              </div>

              {/* Message to couple */}
              <div>
                <FieldLabel>Message to the Couple <span style={{ color: "rgba(255,255,255,0.2)", fontSize: "9px", letterSpacing: "0.1em" }}>OPTIONAL</span></FieldLabel>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your wishes or a heartfelt message…"
                  style={{
                    ...inputBase,
                    resize: "vertical",
                    minHeight: "100px",
                  }}
                  onFocus={handleFocus}
                  onBlur={handleBlur}
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                style={{
                  width: "100%",
                  padding: "16px 24px",
                  borderRadius: "12px",
                  background: "linear-gradient(135deg, #c9a84c 0%, #e9c349 50%, #c9a84c 100%)",
                  border: "none",
                  color: "#0f0d0a",
                  fontSize: "13px",
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  cursor: "pointer",
                  boxShadow: "0 8px 32px rgba(233,195,73,0.3)",
                  transition: "all 0.2s",
                  fontFamily: "var(--font-montserrat), 'Montserrat', sans-serif",
                  marginTop: "4px",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = "0 12px 40px rgba(233,195,73,0.5)";
                  e.currentTarget.style.transform = "translateY(-1px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = "0 8px 32px rgba(233,195,73,0.3)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                Send RSVP
              </button>

            </form>
          </div>

          {/* Footer note */}
          <p
            style={{
              textAlign: "center",
              fontSize: "12px",
              color: "rgba(255,255,255,0.2)",
              marginTop: "28px",
              lineHeight: 1.6,
              fontWeight: 300,
            }}
          >
            Created with{" "}
            <Link href="/" style={{ color: "rgba(233,195,73,0.4)", textDecoration: "none" }}>
              Forever Story
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
