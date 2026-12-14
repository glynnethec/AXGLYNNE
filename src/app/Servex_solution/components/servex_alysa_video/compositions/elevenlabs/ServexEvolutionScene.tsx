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

const BASE = 420;
const easeOut = Easing.bezier(0.22, 1, 0.36, 1);
const FONT_SANS = 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
const FONT_MONO = '"SFMono-Regular", ui-monospace, Menlo, Monaco, Consolas, monospace';

const CREDENTIALS = [
  {
    num: "+20",
    unit: "YEARS",
    label: "Design & specification DNA",
    detail: "Empowering manufacturers and dealers since 2004 with top-tier brand standards.",
    delay: 26,
  },
  {
    num: "+45",
    unit: "CET",
    label: "Official Configura partner",
    detail: "Extensions and libraries published on the Marketplace for office and K-12.",
    delay: 42,
  },
  {
    num: "360°",
    unit: "BIM · XML",
    label: "Cross-platform ecosystem",
    detail: "CET Designer, Revit, SketchUp, OFDA XML, and 3D visualization under one roof.",
    delay: 58,
  },
];

export const ServexEvolutionScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const safeDuration = Math.max(90, durationInFrames);
  const f = (frame / safeDuration) * BASE;

  const sceneOpacity = interpolate(f, [0, 12, BASE - 16, BASE], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // =========================================================================
  // BEAT 1 (0..150): Why Servex is the industry leader (Borderless Keynote)
  // =========================================================================
  const beat1Opacity = interpolate(f, [0, 14, 134, 150], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const beat1Spring = spring({
    frame: f,
    fps,
    config: { damping: 20, stiffness: 140 },
  });

  // =========================================================================
  // BEAT 2 (146..292): Transcending from Design Firm -> Technology Company
  // =========================================================================
  const beat2Opacity = interpolate(f, [146, 160, 276, 292], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const strikeProgress = interpolate(f, [172, 198], [0, 100], {
    easing: easeOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const oldLabelOpacity = interpolate(f, [172, 206], [1, 0.34], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const newIdentitySpring = spring({
    frame: Math.max(0, f - 196),
    fps,
    config: { damping: 18, stiffness: 135 },
  });
  const newIdentityOpacity = interpolate(f, [196, 212], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const bridgeOpacity = interpolate(f, [224, 240], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // =========================================================================
  // BEAT 3 (288..420): Marketing Manifesto ("Cambiar las reglas del juego")
  // =========================================================================
  const beat3Opacity = interpolate(f, [288, 304, 404, 420], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const line1Spring = spring({
    frame: Math.max(0, f - 290),
    fps,
    config: { damping: 20, stiffness: 135 },
  });
  const line2Spring = spring({
    frame: Math.max(0, f - 320),
    fps,
    config: { damping: 18, stiffness: 130 },
  });
  const line2Opacity = interpolate(f, [320, 336], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const underlineWidth = interpolate(f, [338, 368], [0, 100], {
    easing: easeOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#FFFFFF",
        fontFamily: FONT_SANS,
        color: "#111111",
        opacity: sceneOpacity,
        overflow: "hidden",
      }}
    >
      {/* Full-bleed Architectural Topography Background */}
      <div style={{ position: "absolute", inset: 0, opacity: 0.34, pointerEvents: "none" }}>
        <Topography
          lightMode
          color="#8A8A94"
          lineCount={16}
          lineWidth={1.1}
          elevation={1}
          foreground={0.2}
          tilt={90}
          speed={0}
          direction="right"
          morph={0}
          glow={0}
          depthOfField={0}
          fog={0.35}
          mouseInteraction={false}
          intro={false}
          scale={0.72}
          opacity={0.32}
          markers="plus"
          style={{ width: "100%", height: "100%" }}
        />
      </div>

      {/* Soft center vignette for crystal-clear editorial legibility */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 72% 70% at 50% 50%, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.58) 65%, rgba(255,255,255,0.2) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Subtle Top Brand Anchor */}
      <div
        style={{
          position: "absolute",
          top: 46,
          left: 76,
          right: 76,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          zIndex: 20,
        }}
      >
        <Img
          src={staticFile("servex_logo.svg")}
          style={{ width: 148, height: 26, objectFit: "contain", opacity: 0.9 }}
        />
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 13,
            fontWeight: 500,
            letterSpacing: "0.1em",
            color: "#71717A",
          }}
        >
          CONTRACT FURNITURE · EST. 2004
        </div>
      </div>

      {/* =================================================================== */}
      {/* BEAT 1: INDUSTRY LEADERSHIP CREDENTIALS (BORDERLESS KEYNOTE)        */}
      {/* =================================================================== */}
      {beat1Opacity > 0.01 && (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            padding: "0 120px",
            opacity: beat1Opacity,
            transform: `translateY(${(1 - beat1Spring) * 20}px)`,
            zIndex: 10,
          }}
        >
          <div
            style={{
              fontSize: 14,
              fontWeight: 500,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#71717A",
              marginBottom: 20,
            }}
          >
            Global leader in catalogs and specification
          </div>

          <div
            style={{
              fontSize: 64,
              fontWeight: 300,
              letterSpacing: "-0.032em",
              lineHeight: 1.12,
              textAlign: "center",
              color: "#111111",
              maxWidth: 1380,
              marginBottom: 74,
            }}
          >
            Two decades connecting leading manufacturers with the digital world.
          </div>

          {/* 3 Borderless Architectural Metric Columns */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr",
              width: "100%",
              maxWidth: 1460,
            }}
          >
            {CREDENTIALS.map((item, idx) => {
              const s = spring({
                frame: Math.max(0, f - item.delay),
                fps,
                config: { damping: 18, stiffness: 130 },
              });
              const op = interpolate(f, [item.delay, item.delay + 14], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });

              return (
                <div
                  key={item.num}
                  style={{
                    padding: "8px 44px",
                    borderLeft: idx > 0 ? "1px solid #D4D4D8" : "none",
                    opacity: op,
                    transform: `translateY(${(1 - s) * 24}px)`,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: 12 }}>
                    <span
                      style={{
                        fontSize: 72,
                        fontWeight: 300,
                        letterSpacing: "-0.04em",
                        lineHeight: 1,
                        color: "#111111",
                      }}
                    >
                      {item.num}
                    </span>
                    <span
                      style={{
                        fontFamily: FONT_MONO,
                        fontSize: 13,
                        fontWeight: 500,
                        letterSpacing: "0.1em",
                        color: "#71717A",
                      }}
                    >
                      {item.unit}
                    </span>
                  </div>
                  <div
                    style={{
                      fontSize: 21,
                      fontWeight: 500,
                      letterSpacing: "-0.015em",
                      color: "#111111",
                      marginBottom: 8,
                    }}
                  >
                    {item.label}
                  </div>
                  <div
                    style={{
                      fontSize: 17,
                      fontWeight: 300,
                      lineHeight: 1.5,
                      color: "#52525B",
                    }}
                  >
                    {item.detail}
                  </div>
                </div>
              );
            })}
          </div>
        </AbsoluteFill>
      )}

      {/* =================================================================== */}
      {/* BEAT 2: TRANSCENDING FROM DESIGN FIRM TO TECHNOLOGY COMPANY         */}
      {/* =================================================================== */}
      {beat2Opacity > 0.01 && (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            padding: "0 120px",
            opacity: beat2Opacity,
            zIndex: 10,
          }}
        >
          <div
            style={{
              fontSize: 14,
              fontWeight: 500,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#71717A",
              marginBottom: 34,
            }}
          >
            The next chapter of Servex
          </div>

          {/* Old Identity -> Animated Strike-through */}
          <div
            style={{
              position: "relative",
              display: "inline-block",
              fontSize: 42,
              fontWeight: 300,
              letterSpacing: "-0.02em",
              color: "#52525B",
              opacity: oldLabelOpacity,
              marginBottom: 24,
            }}
          >
            <span>From a design &amp; catalog firm</span>
            <div
              style={{
                position: "absolute",
                left: 0,
                top: "52%",
                height: 1.5,
                width: `${strikeProgress}%`,
                backgroundColor: "#111111",
              }}
            />
          </div>

          {/* New Identity: Sleek Tech Company Reveal */}
          <div
            style={{
              fontSize: 80,
              fontWeight: 400,
              letterSpacing: "-0.035em",
              lineHeight: 1.08,
              textAlign: "center",
              color: "#111111",
              maxWidth: 1420,
              opacity: newIdentityOpacity,
              transform: `translateY(${(1 - newIdentitySpring) * 28}px) scale(${interpolate(
                newIdentitySpring,
                [0, 1],
                [0.95, 1]
              )})`,
              marginBottom: 34,
            }}
          >
            To a technology company.
          </div>

          {/* Connecting Editorial Subheadline */}
          <div
            style={{
              fontSize: 24,
              fontWeight: 300,
              lineHeight: 1.48,
              color: "#52525B",
              textAlign: "center",
              maxWidth: 1020,
              opacity: bridgeOpacity,
            }}
          >
            The same deep industry expertise, now powered by software engineering and artificial intelligence.
          </div>
        </AbsoluteFill>
      )}

      {/* =================================================================== */}
      {/* BEAT 3: GAME-CHANGER MANIFESTO                                      */}
      {/* =================================================================== */}
      {beat3Opacity > 0.01 && (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            padding: "0 120px",
            opacity: beat3Opacity,
            zIndex: 10,
          }}
        >
          <div
            style={{
              fontSize: 54,
              fontWeight: 300,
              letterSpacing: "-0.028em",
              lineHeight: 1.16,
              textAlign: "center",
              color: "#52525B",
              maxWidth: 1360,
              marginBottom: 18,
              transform: `translateY(${(1 - line1Spring) * 20}px)`,
            }}
          >
            We don't just keep pace with the industry.
          </div>

          <div
            style={{
              position: "relative",
              display: "inline-block",
              fontSize: 82,
              fontWeight: 400,
              letterSpacing: "-0.036em",
              lineHeight: 1.08,
              textAlign: "center",
              color: "#111111",
              opacity: line2Opacity,
              transform: `translateY(${(1 - line2Spring) * 24}px)`,
            }}
          >
            <span>We change the rules of the game.</span>
            <div
              style={{
                height: 2,
                width: `${underlineWidth}%`,
                backgroundColor: "#111111",
                marginTop: 14,
              }}
            />
          </div>

          <div
            style={{
              marginTop: 54,
              fontFamily: FONT_MONO,
              fontSize: 13,
              fontWeight: 500,
              letterSpacing: "0.16em",
              color: "#71717A",
              opacity: line2Opacity,
            }}
          >
            SERVEX · NEXT-GEN CATALOG ENGINEERING
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
