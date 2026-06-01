"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      background: "#0a0908", fontFamily: "'Montserrat', sans-serif",
      padding: "40px 20px", textAlign: "center",
    }}>
      <span style={{ fontSize: 48, marginBottom: 16 }}>✦</span>

      <h1 style={{
        fontFamily: "'Playfair Display', serif", fontSize: 28, fontWeight: 500,
        color: "rgba(255,255,255,0.85)", marginBottom: 12, letterSpacing: "-0.01em",
      }}>
        Something went wrong
      </h1>

      <p style={{
        fontSize: 13, fontWeight: 300, color: "rgba(255,255,255,0.35)",
        letterSpacing: "0.04em", marginBottom: 40, maxWidth: 400, lineHeight: 1.8,
      }}>
        An unexpected error occurred. Your work is safe — try refreshing or return to the template library.
      </p>

      <div style={{ display: "flex", gap: 12 }}>
        <button
          onClick={reset}
          style={{
            padding: "12px 28px", borderRadius: 6,
            background: "linear-gradient(135deg, #c9a84c 0%, #d4b866 100%)",
            color: "#0a0908", fontSize: 11, fontWeight: 700,
            letterSpacing: "0.14em", textTransform: "uppercase",
            border: "none", cursor: "pointer",
            boxShadow: "0 4px 20px rgba(201,168,76,0.25)",
          }}
        >
          Try Again
        </button>
        <Link
          href="/templates"
          style={{
            padding: "12px 28px", borderRadius: 6,
            background: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(255,255,255,0.12)",
            color: "rgba(255,255,255,0.55)", fontSize: 11, fontWeight: 600,
            letterSpacing: "0.12em", textTransform: "uppercase",
            textDecoration: "none",
          }}
        >
          Browse Templates
        </Link>
      </div>
    </div>
  );
}
