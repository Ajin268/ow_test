import Link from "next/link";

export default function NotFound() {
  return (
    <div style={{
      minHeight: "100vh",
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      background: "#0a0908", fontFamily: "'Montserrat', sans-serif",
      padding: "40px 20px", textAlign: "center",
    }}>
      <span style={{
        fontFamily: "'Playfair Display', serif",
        fontSize: 96, lineHeight: 1, fontWeight: 600,
        background: "linear-gradient(135deg, #c9a84c 0%, #f0d080 40%, #c9a84c 80%)",
        WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
      }}>
        404
      </span>

      <div style={{ height: 1, width: 60, background: "rgba(201,168,76,0.4)", margin: "24px auto" }} />

      <h1 style={{
        fontFamily: "'Playfair Display', serif", fontSize: 28, fontWeight: 500,
        color: "rgba(255,255,255,0.85)", marginBottom: 12, letterSpacing: "-0.01em",
      }}>
        Page Not Found
      </h1>

      <p style={{
        fontSize: 13, fontWeight: 300, color: "rgba(255,255,255,0.35)",
        letterSpacing: "0.04em", marginBottom: 40, maxWidth: 360, lineHeight: 1.8,
      }}>
        The page you are looking for doesn&apos;t exist or has been moved.
      </p>

      <div style={{ display: "flex", gap: 12 }}>
        <Link
          href="/templates"
          style={{
            padding: "12px 28px", borderRadius: 6,
            background: "linear-gradient(135deg, #c9a84c 0%, #d4b866 100%)",
            color: "#0a0908", fontSize: 11, fontWeight: 700,
            letterSpacing: "0.14em", textTransform: "uppercase",
            textDecoration: "none",
            boxShadow: "0 4px 20px rgba(201,168,76,0.25)",
          }}
        >
          Browse Templates
        </Link>
        <Link
          href="/"
          style={{
            padding: "12px 28px", borderRadius: 6,
            background: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(255,255,255,0.12)",
            color: "rgba(255,255,255,0.55)", fontSize: 11, fontWeight: 600,
            letterSpacing: "0.12em", textTransform: "uppercase",
            textDecoration: "none",
          }}
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}
