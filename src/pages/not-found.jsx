import React, { useEffect, useMemo, useState } from "react";
const NotFoundPage = () => {
  // Detect & persist dark mode
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const mql = window.matchMedia?.("(prefers-color-scheme: dark)");
    const preferred = mql?.matches ?? true;
    setIsDark(preferred);
    const listener = (e) => setIsDark(e.matches);
    mql?.addEventListener?.("change", listener);
    return () => mql?.removeEventListener?.("change", listener);
  }, []);

  // Simple hover helper
  const [hovered, setHovered] = useState(null);

  const palette = useMemo(
    () => ({
      bg: isDark ? "#0b1220" : "#f7f8fc",
      panel: isDark ? "#0f172a" : "#ffffff",
      textPrimary: isDark ? "#e6edff" : "#0b1220",
      textSecondary: isDark ? "#93a4c8" : "#4b5563",
      ring: isDark ? "#1f2a44" : "#e5e7eb",
      accentFrom: "#7c3aed", // violet-600
      accentTo: "#06b6d4", // cyan-500
      glow: isDark ? "rgba(124, 58, 237, .25)" : "rgba(124, 58, 237, .15)",
    }),
    [isDark]
  );

  // Shared styles
  const container = {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    overflow: "hidden",
    background: isDark
      ? `radial-gradient(1200px 600px at -10% -10%, rgba(124,58,237,.15), transparent 60%),
         radial-gradient(900px 500px at 110% 110%, rgba(6,182,212,.12), transparent 60%),
         ${palette.bg}`
      : `radial-gradient(1200px 600px at -10% -10%, rgba(124,58,237,.10), transparent 60%),
         radial-gradient(900px 500px at 110% 110%, rgba(6,182,212,.10), transparent 60%),
         ${palette.bg}`,
  };

  const card = {
    width: "100%",
    maxWidth: 720,
    margin: "32px",
    borderRadius: 20,
    background: palette.panel,
    boxShadow: `0 20px 60px rgba(0,0,0,.25), inset 0 1px 0 ${palette.ring}`,
    border: `1px solid ${palette.ring}`,
    padding: 32,
    position: "relative",
    zIndex: 1,
  };

  const topBar = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 24,
  };

  const logoWrap = { display: "flex", alignItems: "center", gap: 12 };

  const logoMark = {
    width: 32,
    height: 32,
    borderRadius: 10,
    background: `linear-gradient(135deg, ${palette.accentFrom}, ${palette.accentTo})`,
    boxShadow: `0 0 40px ${palette.glow}`,
  };

  const brand = {
    color: palette.textPrimary,
    fontWeight: 700,
    letterSpacing: ".4px",
  };

  const switchWrap = { display: "flex", alignItems: "center", gap: 10 };

  const switchLabel = { color: palette.textSecondary, fontSize: 13 };

  const switchTrack = {
    width: 54,
    height: 28,
    borderRadius: 999,
    background: isDark ? "#1f2a44" : "#e5e7eb",
    border: `1px solid ${palette.ring}`,
    position: "relative",
    cursor: "pointer",
    transition: "background .25s ease",
  };

  const switchThumb = {
    position: "absolute",
    top: 3,
    left: isDark ? 28 : 3,
    width: 22,
    height: 22,
    borderRadius: 999,
    background: isDark ? "#0ea5e9" : "#7c3aed",
    boxShadow: "0 2px 8px rgba(0,0,0,.25)",
    transition: "left .25s ease, background .25s ease",
  };

  const header = {
    display: "grid",
    gridTemplateColumns: "1fr",
    justifyItems: "center",
    textAlign: "center",
    gap: 12,
    padding: "8px 0 18px",
  };

  const big = {
    fontSize: 120,
    lineHeight: 1,
    margin: 0,
    letterSpacing: "-4px",
    background: `linear-gradient(135deg, ${palette.accentFrom}, ${palette.accentTo})`,
    WebkitBackgroundClip: "text",
    color: "transparent",
    filter: "drop-shadow(0 10px 25px rgba(6,182,212,.15))",
  };

  const title = {
    margin: 0,
    fontSize: 28,
    color: palette.textPrimary,
    fontWeight: 700,
  };

  const subtitle = {
    margin: 0,
    fontSize: 16,
    color: palette.textSecondary,
  };

  const actionRow = {
    display: "flex",
    flexWrap: "wrap",
    gap: 12,
    justifyContent: "center",
    marginTop: 22,
  };

  const baseBtn = (key) => ({
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    padding: "12px 16px",
    borderRadius: 12,
    border: `1px solid ${palette.ring}`,
    transition: "transform .18s ease, box-shadow .18s ease, opacity .18s ease",
    cursor: "pointer",
    textDecoration: "none",
    transform: hovered === key ? "translateY(-1px)" : "translateY(0)",
    boxShadow:
      hovered === key
        ? `0 10px 24px rgba(0,0,0,.18), 0 0 0 3px ${palette.glow}`
        : "0 6px 14px rgba(0,0,0,.12)",
  });

  const primaryBtn = (key) => ({
    ...baseBtn(key),
    background: `linear-gradient(135deg, ${palette.accentFrom}, ${palette.accentTo})`,
    color: "white",
    fontWeight: 700,
  });

  const ghostBtn = (key) => ({
    ...baseBtn(key),
    background: isDark ? "#0b1220" : "#ffffff",
    color: palette.textPrimary,
  });

  const helper = {
    marginTop: 22,
    textAlign: "center",
    color: palette.textSecondary,
    fontSize: 13,
  };

  const planet = (size, x, y, colorFrom, colorTo, blur = 40) => ({
    position: "absolute",
    width: size,
    height: size,
    left: x,
    top: y,
    borderRadius: 9999,
    background: `radial-gradient(circle at 30% 30%, ${colorFrom}, ${colorTo})`,
    filter: `blur(${blur}px)`,
    opacity: isDark ? 0.6 : 0.4,
  });
  return (
    <div style={container}>
      {/* Decorative orbs */}
      <div
        style={planet(
          280,
          "-80px",
          "-60px",
          "rgba(124,58,237,.55)",
          "rgba(124,58,237,0)",
          60
        )}
      />
      <div
        style={planet(
          340,
          "calc(100% - 120px)",
          "calc(100% - 160px)",
          "rgba(6,182,212,.55)",
          "rgba(6,182,212,0)",
          70
        )}
      />

      <div style={card}>
        <div style={topBar}>
          <div style={logoWrap}>
            <div style={logoMark} />
            <div style={brand}>Stellar</div>
          </div>

          <div style={switchWrap}>
            <span style={switchLabel}>{isDark ? "Dark" : "Light"} mode</span>
            <div
              role="switch"
              aria-checked={isDark}
              onClick={() => setIsDark((d) => !d)}
              style={switchTrack}
              title="Toggle theme"
            >
              <div style={switchThumb} />
            </div>
          </div>
        </div>

        <div style={header}>
          <h1 style={big}>404</h1>
          <h2 style={title}>Page not found</h2>
          <p style={subtitle}>
            The page you’re looking for doesn’t exist or has been moved.
          </p>

          <div style={actionRow}>
            <a
              href="/"
              style={primaryBtn("home")}
              onMouseEnter={() => setHovered("home")}
              onMouseLeave={() => setHovered(null)}
              onClick={(e) => {
                // If you use a router, you can replace this with navigate('/')
              }}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M3 10.5L12 3l9 7.5V21a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-10.5Z"
                  fill="currentColor"
                />
              </svg>
              Go Home
            </a>

            <button
              type="button"
              style={ghostBtn("back")}
              onMouseEnter={() => setHovered("back")}
              onMouseLeave={() => setHovered(null)}
              onClick={() => {
                if (window.history.length > 1) window.history.back();
                else window.location.href = "/";
              }}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M11 19l-7-7 7-7v4h7v6h-7v4Z" fill="currentColor" />
              </svg>
              Go Back
            </button>

            <a
              href="mailto:support@example.com?subject=Broken%20Link%20on%20Site"
              style={ghostBtn("report")}
              onMouseEnter={() => setHovered("report")}
              onMouseLeave={() => setHovered(null)}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20Zm1 14h-2v-2h2v2Zm0-4h-2V6h2v6Z"
                  fill="currentColor"
                />
              </svg>
              Report Issue
            </a>
          </div>

          <div style={helper}>
            Tip: press <strong>Backspace</strong> or your browser’s back button.
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
