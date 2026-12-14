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

const BASE = 330;
const easeOut = Easing.bezier(0.22, 1, 0.36, 1);
const easeInOut = Easing.bezier(0.45, 0, 0.2, 1);
const FONT_SANS = 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
const FONT_MONO = '"SFMono-Regular", ui-monospace, Menlo, Monaco, Consolas, monospace';
const FONT_SERIF = 'Georgia, "Times New Roman", serif';

/** Subtle targeting reticle matching the left topographic pane in the login UI */
const ReticleMark: React.FC<{ left: number; top: number }> = ({ left, top }) => (
  <svg
    width="26"
    height="26"
    viewBox="0 0 26 26"
    fill="none"
    stroke="#6B7280"
    strokeWidth="1.2"
    style={{ position: "absolute", left, top, opacity: 0.72, pointerEvents: "none" }}
  >
    <path d="M2 7V2H7" />
    <path d="M19 2H24V7" />
    <path d="M24 19V24H19" />
    <path d="M7 24H2V19" />
    <line x1="13" y1="9" x2="13" y2="17" />
    <line x1="9" y1="13" x2="17" y2="13" />
  </svg>
);

export const ServexLoginScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const safeDuration = Math.max(90, durationInFrames);
  const f = (frame / safeDuration) * BASE;

  const sceneOpacity = interpolate(f, [0, 12, BASE - 14, BASE], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const frameSpring = spring({
    frame: f,
    fps,
    config: { damping: 22, stiffness: 135 },
  });
  const frameScale = interpolate(frameSpring, [0, 1], [0.975, 1]);

  const rightContentSpring = spring({
    frame: Math.max(0, f - 14),
    fps,
    config: { damping: 20, stiffness: 140 },
  });
  const rightContentOpacity = interpolate(f, [14, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // =========================================================================
  // PHASE 2 (64..234): Pull-out Spotlight Modal detaching the Access block
  // from the right pane (offsetX ~+425, offsetY ~-20) to dead-center (0, 0)
  // =========================================================================
  const modalP =
    f < 64
      ? 0
      : f < 96
      ? interpolate(f, [64, 96], [0, 1], { easing: easeInOut, extrapolateLeft: "clamp", extrapolateRight: "clamp" })
      : f < 210
      ? 1
      : f < 238
      ? interpolate(f, [210, 238], [1, 0], { easing: easeInOut, extrapolateLeft: "clamp", extrapolateRight: "clamp" })
      : 0;

  const modalTranslateX = interpolate(modalP, [0, 1], [410, 0]);
  const modalTranslateY = interpolate(modalP, [0, 1], [-22, 0]);
  const modalScale = interpolate(modalP, [0, 1], [0.76, 1]);
  const securityRevealOpacity = interpolate(f, [92, 110, 206, 220], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Cursor moves cleanly onto center of "SIGN IN WITH MICROSOFT" button (x=1450, y=730)
  const showCursor = f >= 242;
  const cursorP = interpolate(f, [244, 286], [0, 1], {
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cursorX = interpolate(cursorP, [0, 1], [960, 1450]);
  const cursorY = interpolate(cursorP, [0, 1], [320, 730]);
  const isClickingSso = f >= 292 && f < 306;
  const isAuthenticated = f >= 306;
  const clickRippleP = interpolate(f, [292, 316], [0, 1], {
    easing: easeOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#E5E7EA",
        fontFamily: FONT_SANS,
        color: "#111111",
        justifyContent: "center",
        alignItems: "center",
        opacity: sceneOpacity,
        overflow: "hidden",
      }}
    >
      {/* Main Architectural Split Login Frame (softly dims & blurs while modal pops out) */}
      <div
        style={{
          width: 1684,
          height: 960,
          backgroundColor: "#EFEFEF",
          position: "relative",
          display: "grid",
          gridTemplateColumns: "58.2% 1fr",
          boxShadow: "0 26px 70px rgba(15, 23, 42, 0.08)",
          transform: `scale(${frameScale * (1 - modalP * 0.02)})`,
          filter: modalP > 0.02 ? `blur(${modalP * 6}px)` : "none",
        }}
      >
        {/* 4 Sharp Black Corner Brackets (Exact Editorial Framing) */}
        <span
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 18,
            height: 18,
            borderTop: "2px solid #111111",
            borderLeft: "2px solid #111111",
            zIndex: 30,
          }}
        />
        <span
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            width: 18,
            height: 18,
            borderTop: "2px solid #111111",
            borderRight: "2px solid #111111",
            zIndex: 30,
          }}
        />
        <span
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            width: 18,
            height: 18,
            borderBottom: "2px solid #111111",
            borderLeft: "2px solid #111111",
            zIndex: 30,
          }}
        />
        <span
          style={{
            position: "absolute",
            bottom: 0,
            right: 0,
            width: 18,
            height: 18,
            borderBottom: "2px solid #111111",
            borderRight: "2px solid #111111",
            zIndex: 30,
          }}
        />

        {/* ================================================================= */}
        {/* LEFT PANE: TOPOGRAPHIC ARCHITECTURAL SPEC SHEET                   */}
        {/* ================================================================= */}
        <div
          style={{
            position: "relative",
            backgroundColor: "#ECEEEF",
            borderRight: "1px solid #D4D4D8",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "68px 72px 64px",
            boxSizing: "border-box",
          }}
        >
          {/* Topographic Contour Map */}
          <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
            <Topography
              lightMode
              color="#7A7E86"
              lineCount={16}
              lineWidth={0.85}
              elevation={0.78}
              foreground={0.24}
              tilt={88}
              speed={0.08}
              direction="right"
              glow={0}
              depthOfField={0}
              fog={0.06}
              mouseInteraction={false}
              intro={false}
              scale={0.62}
              opacity={0.56}
              markers="plus"
              style={{ width: "100%", height: "100%" }}
            />
          </div>

          {/* Targeting Reticles matching the screenshot */}
          <ReticleMark left={280} top={160} />
          <ReticleMark left={420} top={166} />
          <ReticleMark left={942} top={166} />

          {/* Top Coordinate Header */}
          <div
            style={{
              position: "relative",
              zIndex: 5,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              fontFamily: FONT_MONO,
              fontSize: 12,
              letterSpacing: "0.08em",
              color: "#6B7280",
            }}
          >
            <span>LAT +42.80 · LON -19.60</span>
            <span>GLYNNE // ENGINE</span>
          </div>

          {/* Bottom Architectural Metadata Spec Block */}
          <div style={{ position: "relative", zIndex: 5 }}>
            {/* Row 1: SVX:02 | M1:1000c */}
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                justifyContent: "space-between",
                paddingBottom: 12,
                borderBottom: "1.5px solid #18181B",
                marginBottom: 18,
              }}
            >
              <span style={{ fontSize: 15, fontWeight: 700, letterSpacing: "-0.01em", color: "#111111" }}>
                SVX:02
              </span>
              <span style={{ fontFamily: FONT_MONO, fontSize: 14, fontWeight: 600, color: "#18181B" }}>
                M1:1000c
              </span>
            </div>

            {/* Row 2: Orchestration | Pipeline | Node */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1.25fr 0.75fr",
                alignItems: "start",
                paddingBottom: 22,
                borderBottom: "1px solid #C5C8CE",
                marginBottom: 26,
                fontSize: 14,
              }}
            >
              <div style={{ fontWeight: 700, color: "#111111" }}>Orchestration</div>
              <div>
                <div style={{ fontWeight: 700, color: "#111111", marginBottom: 3 }}>Pipeline:</div>
                <div style={{ color: "#52525B", fontWeight: 400 }}>cet xml architecture</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontWeight: 700, color: "#111111", marginBottom: 3 }}>Node:</div>
                <div style={{ fontFamily: FONT_MONO, color: "#52525B", fontSize: 13 }}>SVX</div>
              </div>
            </div>

            {/* Row 3: Colophon + Date + Black Square */}
            <div
              style={{
                display: "flex",
                alignItems: "flex-start",
                justifyContent: "space-between",
              }}
            >
              <div style={{ maxWidth: 420 }}>
                <div
                  style={{
                    fontSize: 18,
                    fontWeight: 700,
                    lineHeight: 1.2,
                    letterSpacing: "-0.02em",
                    color: "#111111",
                    marginBottom: 12,
                  }}
                >
                  The subtle art of
                  <br />
                  data orchestration
                </div>
                <div
                  style={{
                    fontFamily: FONT_SERIF,
                    fontStyle: "italic",
                    fontSize: 13.5,
                    lineHeight: 1.55,
                    color: "#52525B",
                  }}
                >
                  Autonomous intelligence applied to the structural validation, matrix
                  reconciliation, and parametric synthesis of CET Designer catalogs.
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-end",
                  justifyContent: "space-between",
                  height: 118,
                }}
              >
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 13.5,
                    fontWeight: 600,
                    lineHeight: 1.35,
                    color: "#18181B",
                    textAlign: "right",
                  }}
                >
                  24/07
                  <br />
                  2026
                </div>
                <span
                  style={{
                    width: 12,
                    height: 12,
                    backgroundColor: "#111111",
                    display: "inline-block",
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* ================================================================= */}
        {/* RIGHT PANE: ACCESS SERVEX AI PLATFORM (MICROSOFT SSO)             */}
        {/* ================================================================= */}
        <div
          style={{
            position: "relative",
            backgroundColor: "#F2F3F4",
            padding: "76px 92px 64px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            boxSizing: "border-box",
            overflow: "hidden",
          }}
        >
          {/* Subtle top-right contour curve accent matching screenshot */}
          <svg
            width="120"
            height="120"
            viewBox="0 0 120 120"
            fill="none"
            style={{ position: "absolute", top: 0, right: 0, pointerEvents: "none", opacity: 0.35 }}
          >
            <path d="M40 0 C58 32, 88 52, 120 64" stroke="#9CA3AF" strokeWidth="1" />
            <path d="M62 0 C76 24, 98 38, 120 46" stroke="#9CA3AF" strokeWidth="1" />
          </svg>

          {/* Header: Servex Logo | AUTH // SSO */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              opacity: rightContentOpacity,
            }}
          >
            <Img
              src={staticFile("servex_logo.svg")}
              style={{ width: 190, height: 32, objectFit: "contain" }}
            />
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 12,
                letterSpacing: "0.1em",
                color: "#71717A",
              }}
            >
              AUTH // SSO
            </span>
          </div>

          {/* Center Auth Section */}
          <div
            style={{
              opacity: rightContentOpacity,
              transform: `translateY(${(1 - rightContentSpring) * 14}px)`,
            }}
          >
            {/* A:1 | ENTERPRISE NODE */}
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                justifyContent: "space-between",
                paddingBottom: 12,
                borderBottom: "1.5px solid #18181B",
                marginBottom: 18,
              }}
            >
              <span style={{ fontFamily: FONT_MONO, fontSize: 14, fontWeight: 700, color: "#111111" }}>
                A:1
              </span>
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 11.5,
                  letterSpacing: "0.1em",
                  color: "#71717A",
                }}
              >
                ENTERPRISE NODE
              </span>
            </div>

            {/* Access Control | Domain: @servex-us.com */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                paddingBottom: 20,
                borderBottom: "1px solid #3F3F46",
                marginBottom: 38,
                fontSize: 14,
              }}
            >
              <div style={{ fontWeight: 700, color: "#111111" }}>Access Control</div>
              <div>
                <div style={{ fontWeight: 700, color: "#111111", marginBottom: 3 }}>Domain:</div>
                <div style={{ color: "#3F3F46" }}>@servex-us.com</div>
              </div>
            </div>

            {/* Title + Italic Serif Description (ghosts out in-place while detached into the center modal) */}
            <div style={{ opacity: 1 - modalP * 0.85 }}>
              <h2
                style={{
                  margin: "0 0 22px 0",
                  fontSize: 40,
                  fontWeight: 700,
                  letterSpacing: "-0.03em",
                  lineHeight: 1.12,
                  color: "#111111",
                }}
              >
                Access SERVEX AI
                <br />
                Platform
              </h2>

              {/* Italic Serif Description */}
              <p
                style={{
                  margin: "0 0 42px 0",
                  fontFamily: FONT_SERIF,
                  fontStyle: "italic",
                  fontSize: 15.5,
                  lineHeight: 1.6,
                  color: "#52525B",
                }}
              >
                This portal provides authenticated entry to the SERVEX artificial intelligence
                ecosystem. Only collaborators with an authorized{" "}
                <strong style={{ color: "#111111", fontWeight: 700 }}>@servex-us.com</strong>{" "}
                corporate identity may sign in.
              </p>
            </div>

            {/* SIGN IN WITH MICROSOFT Button */}
            <div
              style={{
                height: 58,
                backgroundColor: isClickingSso ? "#27272A" : "#0D0D0F",
                color: "#FFFFFF",
                padding: "0 26px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                transform: `scale(${isClickingSso ? 0.97 : 1})`,
                boxShadow: isClickingSso ? "0 0 0 6px rgba(17,17,17,0.14)" : "none",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                {/* 4-square Microsoft mark */}
                <svg width="16" height="16" viewBox="0 0 16 16" fill="#FFFFFF">
                  <rect x="0" y="0" width="7" height="7" />
                  <rect x="9" y="0" width="7" height="7" />
                  <rect x="0" y="9" width="7" height="7" />
                  <rect x="9" y="9" width="7" height="7" />
                </svg>
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 13.5,
                    fontWeight: 600,
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                  }}
                >
                  {isAuthenticated ? "AUTHENTICATING @SERVEX-US.COM..." : "SIGN IN WITH MICROSOFT"}
                </span>
              </div>
              <span style={{ fontSize: 17, fontWeight: 400 }}>{isAuthenticated ? "✓" : "↗"}</span>
            </div>
          </div>

          {/* Footer: AUTHORIZED PERSONNEL ONLY | GLYNNE © 2026 */}
          <div
            style={{
              borderTop: "1px solid #D4D4D8",
              paddingTop: 22,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              fontFamily: FONT_MONO,
              fontSize: 11.5,
              letterSpacing: "0.08em",
              color: "#71717A",
              opacity: rightContentOpacity,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#71717A" strokeWidth="1.8">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <polyline points="9 12 11 14 15 10" />
              </svg>
              <span>AUTHORIZED PERSONNEL ONLY</span>
            </div>
            <span>GLYNNE © 2026</span>
          </div>
        </div>
      </div>

      {/* =================================================================== */}
      {/* DETACHED CENTERED SECURITY SPOTLIGHT MODAL                          */}
      {/* =================================================================== */}
      {modalP > 0.01 && (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: `rgba(229, 231, 234, ${modalP * 0.56})`,
            zIndex: 45,
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              width: 960,
              backgroundColor: "#FFFFFF",
              border: "1.5px solid #18181B",
              padding: "46px 56px 48px",
              boxShadow: "0 36px 96px rgba(15, 23, 42, 0.16)",
              position: "relative",
              opacity: modalP,
              transform: `translate(${modalTranslateX}px, ${modalTranslateY}px) scale(${modalScale})`,
              boxSizing: "border-box",
            }}
          >
            {/* 4 Architectural Corner Accents */}
            <span style={{ position: "absolute", top: -1, left: -1, width: 14, height: 14, borderTop: "3px solid #111111", borderLeft: "3px solid #111111" }} />
            <span style={{ position: "absolute", top: -1, right: -1, width: 14, height: 14, borderTop: "3px solid #111111", borderRight: "3px solid #111111" }} />
            <span style={{ position: "absolute", bottom: -1, left: -1, width: 14, height: 14, borderBottom: "3px solid #111111", borderLeft: "3px solid #111111" }} />
            <span style={{ position: "absolute", bottom: -1, right: -1, width: 14, height: 14, borderBottom: "3px solid #111111", borderRight: "3px solid #111111" }} />

            {/* Modal Top Spec Bar */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                paddingBottom: 14,
                borderBottom: "1px solid #E4E4E7",
                marginBottom: 28,
                fontFamily: FONT_MONO,
                fontSize: 12,
                letterSpacing: "0.12em",
                color: "#71717A",
              }}
            >
              <span>A:1 · CORPORATE ACCESS CONTROL</span>
              <span style={{ color: "#111111", fontWeight: 600 }}>SSO · @SERVEX-US.COM</span>
            </div>

            {/* Exact Pulled-Out Text from Login */}
            <div
              style={{
                fontSize: 44,
                fontWeight: 500,
                letterSpacing: "-0.03em",
                lineHeight: 1.12,
                color: "#111111",
                marginBottom: 16,
              }}
            >
              Access SERVEX AI Platform
            </div>

            <div
              style={{
                fontFamily: FONT_SERIF,
                fontStyle: "italic",
                fontSize: 18,
                lineHeight: 1.58,
                color: "#52525B",
                paddingBottom: 28,
                borderBottom: "1px solid #E4E4E7",
                marginBottom: 28,
              }}
            >
              This portal provides authenticated entry to the SERVEX artificial intelligence
              ecosystem. Only collaborators with an authorized{" "}
              <strong style={{ color: "#111111", fontWeight: 700 }}>@servex-us.com</strong>{" "}
              corporate identity may sign in.
            </div>

            {/* Commercial Security & Personalization Explanation */}
            <div style={{ opacity: securityRevealOpacity }}>
              <div
                style={{
                  fontSize: 25,
                  fontWeight: 400,
                  letterSpacing: "-0.022em",
                  color: "#111111",
                  marginBottom: 22,
                }}
              >
                Exclusive access with corporate emails{" "}
                <span style={{ fontFamily: FONT_MONO, fontSize: 21, fontWeight: 500 }}>
                  @servex-us.com
                </span>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr 1fr",
                  gap: 28,
                }}
              >
                {[
                  {
                    num: "01",
                    title: "Restricted access",
                    desc: "Only verified Servex collaborators can sign in using Microsoft SSO.",
                  },
                  {
                    num: "02",
                    title: "Tailored workflow",
                    desc: "Each corporate identity adapts permissions, catalogs, and traceability to the user.",
                  },
                  {
                    num: "03",
                    title: "Enterprise security",
                    desc: "Strict protection for price lists, XML files, and sensitive operations.",
                  },
                ].map((pillar) => (
                  <div key={pillar.num} style={{ borderTop: "1px solid #18181B", paddingTop: 14 }}>
                    <div
                      style={{
                        fontFamily: FONT_MONO,
                        fontSize: 11.5,
                        letterSpacing: "0.1em",
                        color: "#71717A",
                        marginBottom: 6,
                      }}
                    >
                      {pillar.num}
                    </div>
                    <div
                      style={{
                        fontSize: 17,
                        fontWeight: 500,
                        color: "#111111",
                        marginBottom: 6,
                      }}
                    >
                      {pillar.title}
                    </div>
                    <div style={{ fontSize: 14.5, fontWeight: 300, lineHeight: 1.48, color: "#52525B" }}>
                      {pillar.desc}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* Crisp Pointer Cursor clicking "SIGN IN WITH MICROSOFT" */}
      {showCursor && (
        <div
          style={{
            position: "absolute",
            left: cursorX,
            top: cursorY,
            zIndex: 60,
            pointerEvents: "none",
            opacity: interpolate(f, [242, 250], [0, 1], {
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
                border: "1.5px solid #FFFFFF",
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
              transform: `scale(${isClickingSso ? 0.88 : 1})`,
              transformOrigin: "2px 2px",
              filter: "drop-shadow(0 3px 6px rgba(0,0,0,0.3))",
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
