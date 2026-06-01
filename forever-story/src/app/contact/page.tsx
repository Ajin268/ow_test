"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const SUBJECTS = [
  { value: "general", label: "General Inquiry" },
  { value: "support", label: "Support" },
  { value: "sales", label: "Sales" },
  { value: "feedback", label: "Feedback" },
  { value: "other", label: "Other" },
];

type Status = "idle" | "loading" | "success" | "error";

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "12px 16px",
  border: "1.5px solid #e6e2de",
  borderRadius: 4,
  fontSize: 14,
  color: "#1a1a1a",
  background: "#fff",
  outline: "none",
  fontFamily: "var(--font-montserrat)",
  transition: "border-color 0.2s, box-shadow 0.2s",
};

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <label style={{
        fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase",
        color: "#1a1a1a", fontFamily: "var(--font-montserrat)",
      }}>
        {label}{required && <span style={{ color: "#e53e3e", marginLeft: 2 }}>*</span>}
      </label>
      {children}
    </div>
  );
}

export default function ContactPage() {
  const [form, setForm] = useState({
    firstName: "", lastName: "", email: "", phone: "", subject: "", message: "",
    website: "", // honeypot
  });
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const set = (field: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed to send message.");
      setStatus("success");
      setForm({ firstName: "", lastName: "", email: "", phone: "", subject: "", message: "", website: "" });
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  };

  const focus = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    e.currentTarget.style.borderColor = "#c9a84c";
    e.currentTarget.style.boxShadow = "0 0 0 3px rgba(201,168,76,0.12)";
  };
  const blur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    e.currentTarget.style.borderColor = "#e6e2de";
    e.currentTarget.style.boxShadow = "none";
  };

  return (
    <>
      <Navbar />

      {/* Page header */}
      <div className="pt-32 pb-16 px-6 md:px-20 bg-[#fdf9f5] border-b border-[#e6e2de]">
        <span className="text-[11px] font-montserrat font-bold uppercase tracking-[0.25em] text-[#735c00] mb-3 block">
          Get in Touch
        </span>
        <h1 className="font-playfair text-5xl md:text-6xl font-semibold text-[#1a1a1a] mb-4">
          Contact Us
        </h1>
        <p className="text-[#333] font-montserrat max-w-xl">
          We&apos;d love to hear from you. Fill out the form and we&apos;ll get back to you shortly.
        </p>
      </div>

      <main className="py-20 px-6 md:px-20 bg-[#fdf9f5] min-h-screen">
        <div className="max-w-2xl mx-auto">

          {status === "success" ? (
            <div style={{
              padding: "40px 32px", background: "#fff", border: "1px solid #e6e2de",
              textAlign: "center",
            }}>
              <div style={{ fontSize: 40, marginBottom: 16 }}>✦</div>
              <h2 style={{
                fontFamily: "var(--font-playfair)", fontSize: 28, fontWeight: 600,
                color: "#1a1a1a", marginBottom: 12,
              }}>
                Message Sent
              </h2>
              <p style={{
                fontFamily: "var(--font-montserrat)", fontSize: 14, color: "#555",
                lineHeight: 1.8, marginBottom: 28,
              }}>
                Thank you for reaching out. We&apos;ll be in touch with you shortly.
              </p>
              <button
                onClick={() => setStatus("idle")}
                style={{
                  padding: "10px 28px", border: "1px solid #c4c7c7",
                  background: "transparent", color: "#1a1a1a",
                  fontSize: 11, fontWeight: 700, letterSpacing: "0.12em",
                  textTransform: "uppercase", cursor: "pointer",
                  fontFamily: "var(--font-montserrat)",
                }}
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate style={{ display: "flex", flexDirection: "column", gap: 20 }}>

              {/* Honeypot — hidden from humans */}
              <input
                type="text" name="website" value={form.website}
                onChange={set("website")} tabIndex={-1}
                style={{ position: "absolute", left: "-9999px", opacity: 0, pointerEvents: "none" }}
                autoComplete="off"
              />

              {/* Name row */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <Field label="First Name" required>
                  <input
                    type="text" value={form.firstName} onChange={set("firstName")}
                    placeholder="John" required
                    style={inputStyle} onFocus={focus} onBlur={blur}
                  />
                </Field>
                <Field label="Last Name" required>
                  <input
                    type="text" value={form.lastName} onChange={set("lastName")}
                    placeholder="Doe" required
                    style={inputStyle} onFocus={focus} onBlur={blur}
                  />
                </Field>
              </div>

              <Field label="Email Address" required>
                <input
                  type="email" value={form.email} onChange={set("email")}
                  placeholder="john@example.com" required
                  style={inputStyle} onFocus={focus} onBlur={blur}
                />
              </Field>

              <Field label="Phone Number">
                <input
                  type="tel" value={form.phone} onChange={set("phone")}
                  placeholder="+1 (555) 000-0000"
                  style={inputStyle} onFocus={focus} onBlur={blur}
                />
              </Field>

              <Field label="Subject" required>
                <select
                  value={form.subject} onChange={set("subject")} required
                  style={{ ...inputStyle, appearance: "none" }}
                  onFocus={focus} onBlur={blur}
                >
                  <option value="" disabled>Select a subject</option>
                  {SUBJECTS.map((s) => (
                    <option key={s.value} value={s.value}>{s.label}</option>
                  ))}
                </select>
              </Field>

              <Field label="Message" required>
                <textarea
                  value={form.message} onChange={set("message")}
                  placeholder="Write your message here…" required rows={5}
                  style={{ ...inputStyle, resize: "vertical", minHeight: 120 }}
                  onFocus={focus} onBlur={blur}
                />
              </Field>

              {status === "error" && (
                <div style={{
                  padding: "12px 16px", background: "#fff5f5",
                  border: "1px solid #fc8181", borderRadius: 4,
                  color: "#c53030", fontSize: 13, fontFamily: "var(--font-montserrat)",
                }}>
                  {errorMsg}
                </div>
              )}

              <button
                type="submit"
                disabled={status === "loading"}
                className="shimmer-btn"
                style={{
                  padding: "16px 40px", background: "#1a1a1a",
                  color: "#fff", border: "none", borderRadius: 4,
                  fontSize: 11, fontWeight: 700, letterSpacing: "0.18em",
                  textTransform: "uppercase", cursor: status === "loading" ? "not-allowed" : "pointer",
                  opacity: status === "loading" ? 0.6 : 1,
                  fontFamily: "var(--font-montserrat)",
                  transition: "all 0.2s",
                }}
              >
                {status === "loading" ? "Sending…" : "Send Message →"}
              </button>
            </form>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}
