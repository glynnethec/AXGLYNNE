import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import Topography from "../../effects/Topography";

const BASE = 300;
const easeOut = Easing.bezier(0.22, 1, 0.36, 1);
const FONT_SANS = 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
const FONT_MONO = '"SFMono-Regular", ui-monospace, Menlo, Monaco, Consolas, monospace';

const NavIcon: React.FC<{ kind: "policies" | "operation" | "pricing" | "portfolio" | "blog" | "contact" }> = ({
  kind,
}) => {
  const props = {
    width: 15,
    height: 15,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "#6B7280",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  switch (kind) {
    case "policies":
      return (
        <svg {...props}>
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="8" y1="13" x2="16" y2="13" />
          <line x1="8" y1="17" x2="13" y2="17" />
        </svg>
      );
    case "operation":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </svg>
      );
    case "pricing":
      return (
        <svg {...props}>
          <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
          <line x1="7" y1="7" x2="7.01" y2="7" />
        </svg>
      );
    case "portfolio":
      return (
        <svg {...props}>
          <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
          <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
        </svg>
      );
    case "blog":
      return (
        <svg {...props}>
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
        </svg>
      );
    case "contact":
      return (
        <svg {...props}>
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
          <polyline points="22,6 12,13 2,6" />
        </svg>
      );
  }
};

const NAV_ITEMS: Array<{ label: string; kind: "policies" | "operation" | "pricing" | "portfolio" | "blog" | "contact" }> = [
  { label: "Policies", kind: "policies" },
  { label: "Operation", kind: "operation" },
  { label: "Pricing", kind: "pricing" },
  { label: "Portfolio", kind: "portfolio" },
  { label: "Blog", kind: "blog" },
  { label: "Contact", kind: "contact" },
];

export const ServexCopilotHeroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const safeDuration = Math.max(90, durationInFrames);
  const f = (frame / safeDuration) * BASE;

  const sceneOpacity = interpolate(f, [0, 12, BASE - 14, BASE], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // =========================================================================
  // BEAT 1 (0..92): "Bienvenidos a SERVEXCOPILOT" in crisp light theme
  // =========================================================================
  const welcomeOpacity = interpolate(f, [4, 18, 72, 88], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const welcomeSpring = spring({
    frame: Math.max(0, f - 4),
    fps,
    config: { damping: 20, stiffness: 135 },
  });
  const welcomeBlur = interpolate(f, [4, 18], [8, 0], {
    easing: easeOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const welcomeLineW = interpolate(f, [20, 52], [0, 160], {
    easing: easeOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // =========================================================================
  // BEAT 2 (86..300): Exact SERVEXCOPILOT Hero Landing Component from Image
  // =========================================================================
  const heroVisible = f >= 84;
  const navOpacity = interpolate(f, [86, 104], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const navSpring = spring({
    frame: Math.max(0, f - 86),
    fps,
    config: { damping: 20, stiffness: 140 },
  });

  const headlineOpacity = interpolate(f, [96, 114], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const headlineSpring = spring({
    frame: Math.max(0, f - 96),
    fps,
    config: { damping: 19, stiffness: 135 },
  });

  const bodyOpacity = interpolate(f, [110, 128], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const bodySpring = spring({
    frame: Math.max(0, f - 110),
    fps,
    config: { damping: 20, stiffness: 135 },
  });

  const footerOpacity = interpolate(f, [124, 144], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Cursor moves smoothly to top-right "Sign In" button (x=1795, y=53) and clicks
  const showCursor = f >= 205;
  const cursorP = interpolate(f, [208, 258], [0, 1], {
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cursorX = interpolate(cursorP, [0, 1], [1160, 1795]);
  const cursorY = interpolate(cursorP, [0, 1], [580, 53]);
  const isClickingSignIn = f >= 264 && f < 278;
  const clickRippleP = interpolate(f, [264, 286], [0, 1], {
    easing: easeOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#FFFFFF",
        fontFamily: FONT_SANS,
        color: "#1A1A1A",
        opacity: sceneOpacity,
        overflow: "hidden",
      }}
    >
      {/* Full-bleed Light Topography matching SERVEX_AI/app/components/main1.jsx */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <Topography
          lightMode
          color="#8A8A94"
          lineCount={13}
          lineWidth={0.85}
          elevation={0.62}
          foreground={0.21}
          tilt={90}
          speed={0.12}
          direction="right"
          glow={0}
          depthOfField={0}
          fog={0.08}
          mouseInteraction={false}
          intro={false}
          scale={0.6}
          opacity={0.46}
          markers="plus"
          style={{ width: "100%", height: "100%" }}
        />
      </div>

      {/* Subtle peripheral top veil matching main1.jsx */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.03) 0%, rgba(255,255,255,0) 35%, rgba(255,255,255,0) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* =================================================================== */}
      {/* BEAT 1: "Bienvenidos a SERVEXCOPILOT" (Light Theme Keynote)         */}
      {/* =================================================================== */}
      {welcomeOpacity > 0.01 && (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            background:
              "radial-gradient(ellipse 68% 64% at 50% 50%, rgba(255,255,255,0.94) 0%, rgba(255,255,255,0.68) 65%, rgba(255,255,255,0.2) 100%)",
            opacity: welcomeOpacity,
            zIndex: 20,
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              transform: `translateY(${(1 - welcomeSpring) * 18}px) scale(${interpolate(
                welcomeSpring,
                [0, 1],
                [0.96, 1]
              )})`,
              filter: welcomeBlur > 0.2 ? `blur(${welcomeBlur}px)` : undefined,
            }}
          >
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: 13.5,
                fontWeight: 500,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "#71717A",
                marginBottom: 20,
              }}
            >
              NEW ERA OF ORCHESTRATION
            </div>
            <div
              style={{
                fontSize: 82,
                fontWeight: 300,
                letterSpacing: "-0.035em",
                lineHeight: 1.08,
                color: "#111111",
                textAlign: "center",
              }}
            >
              Welcome to{" "}
              <span style={{ fontWeight: 500, letterSpacing: "-0.02em" }}>SERVEXCOPILOT</span>
            </div>
            <div
              style={{
                marginTop: 28,
                width: welcomeLineW,
                height: 1.5,
                backgroundColor: "#111111",
                opacity: 0.4,
              }}
            />
          </div>
        </AbsoluteFill>
      )}

      {/* =================================================================== */}
      {/* BEAT 2: EXACT SERVEXCOPILOT HERO UI COMPONENT FROM SCREENSHOT       */}
      {/* =================================================================== */}
      {heroVisible && (
        <AbsoluteFill
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "24px 72px 56px",
            boxSizing: "border-box",
            zIndex: 10,
          }}
        >
          {/* 1. Top Navigation Bar */}
          <header
            style={{
              height: 58,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              opacity: navOpacity,
              transform: `translateY(${(1 - navSpring) * -14}px)`,
            }}
          >
            {/* Left: Servex Logo */}
            <Img
              src={staticFile("servex_logo.svg")}
              style={{
                width: 192,
                height: 32,
                objectFit: "contain",
              }}
            />

            {/* Center: Navigation Links */}
            <nav style={{ display: "flex", alignItems: "center", gap: 44 }}>
              {NAV_ITEMS.map((item) => (
                <div
                  key={item.label}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    fontSize: 15,
                    fontWeight: 400,
                    color: "#4B5563",
                  }}
                >
                  <NavIcon kind={item.kind} />
                  <span>{item.label}</span>
                </div>
              ))}
            </nav>

            {/* Right: Sign In Black Pill Button */}
            <div
              style={{
                backgroundColor: isClickingSignIn ? "#27272A" : "#000000",
                color: "#FFFFFF",
                padding: "11px 28px",
                borderRadius: 999,
                fontSize: 14.5,
                fontWeight: 500,
                letterSpacing: "0.01em",
                transform: `scale(${isClickingSignIn ? 0.94 : 1})`,
                boxShadow: isClickingSignIn ? "0 0 0 6px rgba(0,0,0,0.12)" : "none",
              }}
            >
              Sign In
            </div>
          </header>

          {/* 2. Bottom Hero Content + 3-Column Footer (matching screenshot exact layout) */}
          <div style={{ display: "flex", flexDirection: "column", position: "relative" }}>
            {/* Subtle right-side focus crosshair bracket matching the screenshot */}
            <div
              style={{
                position: "absolute",
                right: 28,
                bottom: 180,
                width: 28,
                height: 28,
                opacity: bodyOpacity * 0.55,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="#9CA3AF" strokeWidth="1.2">
                <path d="M2 7V2H7" />
                <path d="M19 2H24V7" />
                <path d="M24 19V24H19" />
                <path d="M7 24H2V19" />
                <line x1="13" y1="9" x2="13" y2="17" />
                <line x1="9" y1="13" x2="17" y2="13" />
              </svg>
            </div>

            {/* Hero Headline */}
            <div
              style={{
                maxWidth: 920,
                marginBottom: 20,
                opacity: headlineOpacity,
                transform: `translateY(${(1 - headlineSpring) * 20}px)`,
              }}
            >
              <h1
                style={{
                  margin: 0,
                  fontSize: 60,
                  lineHeight: 1.1,
                  letterSpacing: "-0.038em",
                  color: "#1A1A1A",
                  fontWeight: 300,
                }}
              >
                <span style={{ fontWeight: 700, color: "#111111" }}>Next-Gen Orchestration:</span>
                <br />
                Servex Copilot &amp; Command Engine.
              </h1>
            </div>

            {/* Hero Description Paragraph */}
            <p
              style={{
                margin: "0 0 64px 0",
                maxWidth: 745,
                fontSize: 20,
                fontWeight: 300,
                lineHeight: 1.56,
                color: "#6B7280",
                opacity: bodyOpacity,
                transform: `translateY(${(1 - bodySpring) * 16}px)`,
              }}
            >
              Automate the complexity of{" "}
              <span style={{ color: "#111111", fontWeight: 500 }}>
                Catalog Creator XML architectures
              </span>
              . Our Servex Copilot delivers an ultra-sophisticated audit engine that synchronizes
              data pipelines directly into Configura&apos;s ecosystem, replacing manual legacy
              workflows with{" "}
              <span style={{ color: "#111111", fontWeight: 500 }}>
                intelligent PIM orchestration and automated XML schema validation.
              </span>
            </p>

            {/* 3-Column Footer Bar */}
            <div
              style={{
                borderTop: "1px solid rgba(17, 24, 39, 0.1)",
                paddingTop: 34,
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr",
                gap: 40,
                alignItems: "end",
                opacity: footerOpacity,
              }}
            >
              {/* Left Column */}
              <div style={{ display: "flex", alignItems: "flex-start", gap: 18 }}>
                <div
                  style={{
                    fontSize: 12,
                    fontWeight: 500,
                    letterSpacing: "0.06em",
                    lineHeight: 1.65,
                    color: "#6B7280",
                    textTransform: "uppercase",
                  }}
                >
                  ELIMINATE MANUAL XML EDITING. DEPLOY SPECIALIZED
                  <br />
                  PIPELINES FOR CATALOG CREATOR DATA INTEGRITY.
                </div>
                <span style={{ color: "#9CA3AF", fontSize: 14, marginTop: 1 }}>→</span>
              </div>

              {/* Center Column */}
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 500,
                  letterSpacing: "0.06em",
                  lineHeight: 1.65,
                  color: "#9CA3AF",
                  textTransform: "uppercase",
                }}
              >
                ADVANCED AUDIT ENGINE TO VALIDATE, SYNCHRONIZE,
                <br />
                AND DEPLOY HIGH-FIDELITY CET DESIGNER CATALOGS.
              </div>

              {/* Right Column: Mission Critical + 5 Indigo Stars */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-end",
                  gap: 6,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                  <span
                    style={{
                      fontSize: 11.5,
                      fontWeight: 700,
                      letterSpacing: "0.02em",
                      color: "#111827",
                      textTransform: "uppercase",
                      marginRight: 6,
                    }}
                  >
                    MISSION CRITICAL
                  </span>
                  {[0, 1, 2, 3, 4].map((starIdx) => (
                    <svg key={starIdx} width="10" height="10" viewBox="0 0 24 24" fill="#5B5FC7">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  ))}
                </div>
                <div
                  style={{
                    fontSize: 10.5,
                    fontWeight: 600,
                    letterSpacing: "0.1em",
                    color: "#9CA3AF",
                    textTransform: "uppercase",
                  }}
                >
                  AUTOMATED INFRASTRUCTURE FOR{" "}
                  <span style={{ color: "#111827", fontWeight: 700 }}>SERVEX US PARTNERS</span>
                </div>
              </div>
            </div>
          </div>
        </AbsoluteFill>
      )}
      {/* Crisp Pointer Cursor clicking "Sign In" */}
      {showCursor && (
        <div
          style={{
            position: "absolute",
            left: cursorX,
            top: cursorY,
            zIndex: 50,
            pointerEvents: "none",
            opacity: interpolate(f, [205, 214], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          {clickRippleP > 0.01 && clickRippleP < 0.99 && (
            <div
              style={{
                position: "absolute",
                left: -20,
                top: -20,
                width: 40,
                height: 40,
                borderRadius: "50%",
                border: "1.5px solid #111111",
                transform: `scale(${0.4 + clickRippleP * 1.4})`,
                opacity: 1 - clickRippleP,
              }}
            />
          )}
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            style={{
              transform: `scale(${isClickingSignIn ? 0.88 : 1})`,
              transformOrigin: "2px 2px",
              filter: "drop-shadow(0 3px 6px rgba(0,0,0,0.28))",
            }}
          >
            <path
              d="M3 2 L3 19 L7.4 14.8 L11 21.3 L13.4 20 L9.8 13.5 L15.8 13.5 Z"
              fill="#FFFFFF"
              stroke="#111111"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      )}
    </AbsoluteFill>
  );
};
