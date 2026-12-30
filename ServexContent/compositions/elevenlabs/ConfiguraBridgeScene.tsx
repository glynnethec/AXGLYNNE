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

const FLOW_STAGES = [
  {
    num: "01",
    title: "Manufacturers",
    sub: "Price books, 3D models & finishes",
    detail: "Deliver product lines, list pricing, and updates every quarter.",
    delay: 148,
  },
  {
    num: "02",
    title: "Servex · CET Partner",
    sub: "Engineering, validation & maintenance",
    detail: "Builds and maintains 45+ extensions, CIL libraries, and quoting rules.",
    delay: 168,
  },
  {
    num: "03",
    title: "Configura Marketplace",
    sub: "Thousands of designers & dealers",
    detail: "Design spaces in 3D and quote every piece to the cent inside CET.",
    delay: 188,
  },
];

export const ConfiguraBridgeScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const safeDuration = Math.max(90, durationInFrames);
  const f = (frame / safeDuration) * BASE;

  const sceneOpacity = interpolate(f, [0, 12, BASE - 14, BASE], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // =========================================================================
  // BEAT 1 (0..142): Official Partnership — SERVEX × CONFIGURA
  // =========================================================================
  const beat1Opacity = interpolate(f, [0, 14, 126, 142], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const logoSpring = spring({
    frame: f,
    fps,
    config: { damping: 20, stiffness: 135 },
  });
  const beat1TextOpacity = interpolate(f, [22, 38], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // =========================================================================
  // BEAT 2 (138..286): How the Ecosystem Works in Practice (3 Borderless Stages)
  // =========================================================================
  const beat2Opacity = interpolate(f, [138, 152, 270, 286], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const beat2Spring = spring({
    frame: Math.max(0, f - 138),
    fps,
    config: { damping: 20, stiffness: 140 },
  });

  // =========================================================================
  // BEAT 3 (282..420): The Twist — Everything Runs on ONE File (OFDA XML)
  // =========================================================================
  const beat3Opacity = interpolate(f, [282, 296, 404, 420], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const convergeP = interpolate(f, [290, 336], [0, 1], {
    easing: easeOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fileSpring = spring({
    frame: Math.max(0, f - 318),
    fps,
    config: { damping: 18, stiffness: 135 },
  });
  const fileOpacity = interpolate(f, [318, 334], [0, 1], {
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

      {/* Soft center vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 74% 72% at 50% 50%, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.58) 64%, rgba(255,255,255,0.2) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* =================================================================== */}
      {/* BEAT 1: SERVEX × CONFIGURA OFFICIAL PARTNERSHIP                     */}
      {/* =================================================================== */}
      {beat1Opacity > 0.01 && (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            padding: "0 120px",
            opacity: beat1Opacity,
            zIndex: 10,
          }}
        >
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 13.5,
              fontWeight: 500,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#71717A",
              marginBottom: 44,
              opacity: beat1TextOpacity,
            }}
          >
            Official Development Partner · Since 2016
          </div>

          {/* Dual Logo Lockup: SERVEX × CONFIGURA */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 54,
              marginBottom: 56,
              transform: `translateY(${(1 - logoSpring) * 22}px) scale(${interpolate(logoSpring, [0, 1], [0.95, 1])})`,
            }}
          >
            <Img
              src={staticFile("servex_logo.svg")}
              style={{
                width: 310,
                height: 54,
                objectFit: "contain",
              }}
            />

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
              }}
            >
              <span style={{ width: 28, height: 1, backgroundColor: "#D4D4D8" }} />
              <span style={{ fontSize: 22, fontWeight: 200, color: "#A1A1AA" }}>×</span>
              <span style={{ width: 28, height: 1, backgroundColor: "#D4D4D8" }} />
            </div>

            <Img
              src={staticFile("configura_logo.svg")}
              style={{
                width: 310,
                height: 74,
                objectFit: "contain",
              }}
            />
          </div>

          {/* Simple, Practical Explanation */}
          <div
            style={{
              fontSize: 54,
              fontWeight: 300,
              letterSpacing: "-0.03em",
              lineHeight: 1.18,
              textAlign: "center",
              color: "#111111",
              maxWidth: 1360,
              marginBottom: 22,
              opacity: beat1TextOpacity,
            }}
          >
            Configura builds the industry's 3D engine.{" "}
            <span style={{ fontWeight: 400 }}>
              Servex builds the catalogs that power it.
            </span>
          </div>

          <div
            style={{
              fontSize: 22,
              fontWeight: 300,
              color: "#52525B",
              textAlign: "center",
              maxWidth: 960,
              lineHeight: 1.48,
              opacity: beat1TextOpacity,
            }}
          >
            Configura provides the CET platform; certified partners like Servex structure, certify, and maintain every manufacturer's catalog.
          </div>
        </AbsoluteFill>
      )}

      {/* =================================================================== */}
      {/* BEAT 2: HOW IT OPERATES IN PRACTICE (3 BORDERLESS COLUMNS)          */}
      {/* =================================================================== */}
      {beat2Opacity > 0.01 && (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            padding: "0 110px",
            opacity: beat2Opacity,
            transform: `translateY(${(1 - beat2Spring) * 18}px)`,
            zIndex: 10,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 18,
              marginBottom: 18,
            }}
          >
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 13,
                fontWeight: 500,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#71717A",
              }}
            >
              How the ecosystem operates in practice
            </span>
          </div>

          <div
            style={{
              fontSize: 56,
              fontWeight: 300,
              letterSpacing: "-0.03em",
              lineHeight: 1.14,
              textAlign: "center",
              color: "#111111",
              maxWidth: 1380,
              marginBottom: 68,
            }}
          >
            From manufacturer to 3D designer, in three connected layers.
          </div>

          {/* 3 Borderless Architectural Flow Columns */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr auto 1fr auto 1fr",
              alignItems: "start",
              width: "100%",
              maxWidth: 1520,
              gap: 28,
            }}
          >
            {FLOW_STAGES.map((stage, idx) => {
              const s = spring({
                frame: Math.max(0, f - stage.delay),
                fps,
                config: { damping: 18, stiffness: 135 },
              });
              const op = interpolate(f, [stage.delay, stage.delay + 14], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });

              return (
                <React.Fragment key={stage.num}>
                  <div
                    style={{
                      borderTop: "1.5px solid #111111",
                      paddingTop: 24,
                      opacity: op,
                      transform: `translateY(${(1 - s) * 20}px)`,
                    }}
                  >
                    <div
                      style={{
                        fontFamily: FONT_MONO,
                        fontSize: 13,
                        fontWeight: 500,
                        letterSpacing: "0.12em",
                        color: "#71717A",
                        marginBottom: 14,
                      }}
                    >
                      {stage.num}
                    </div>
                    <div
                      style={{
                        fontSize: 34,
                        fontWeight: 400,
                        letterSpacing: "-0.025em",
                        color: "#111111",
                        marginBottom: 8,
                      }}
                    >
                      {stage.title}
                    </div>
                    <div
                      style={{
                        fontSize: 16,
                        fontWeight: 500,
                        color: "#3F3F46",
                        marginBottom: 12,
                      }}
                    >
                      {stage.sub}
                    </div>
                    <div
                      style={{
                        fontSize: 18,
                        fontWeight: 300,
                        lineHeight: 1.5,
                        color: "#52525B",
                      }}
                    >
                      {stage.detail}
                    </div>
                  </div>

                  {idx < 2 && (
                    <div
                      style={{
                        paddingTop: 58,
                        fontSize: 28,
                        fontWeight: 200,
                        color: "#A1A1AA",
                        opacity: op,
                      }}
                    >
                      →
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          {/* Bottom subtle maintenance reality */}
          <div
            style={{
              marginTop: 64,
              fontSize: 18,
              fontWeight: 300,
              color: "#71717A",
              textAlign: "center",
            }}
          >
            Prices, materials, and SKUs change every quarter — and every update must sync across the ecosystem.
          </div>
        </AbsoluteFill>
      )}

      {/* =================================================================== */}
      {/* BEAT 3: THE BIG REVEAL — EVERYTHING RUNS ON ONE SINGLE XML FILE     */}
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
          {/* Converging hairline SVG lines pointing into the single XML file */}
          <svg
            viewBox="0 0 1200 220"
            style={{
              width: 1120,
              height: 200,
              marginBottom: 12,
              overflow: "visible",
            }}
          >
            {/* Left labels converging into center */}
            <text x="160" y="34" textAnchor="middle" fontSize="14" fontWeight="400" fill="#71717A" letterSpacing="0.1em">
              PRICING &amp; SKUS
            </text>
            <text x="440" y="34" textAnchor="middle" fontSize="14" fontWeight="400" fill="#71717A" letterSpacing="0.1em">
              3D MODELS &amp; MATERIALS
            </text>
            <text x="760" y="34" textAnchor="middle" fontSize="14" fontWeight="400" fill="#71717A" letterSpacing="0.1em">
              OPTIONS &amp; RULES
            </text>
            <text x="1040" y="34" textAnchor="middle" fontSize="14" fontWeight="400" fill="#71717A" letterSpacing="0.1em">
              MARKETPLACE MENU
            </text>

            {/* 4 sleek converging curves */}
            {[160, 440, 760, 1040].map((startX, i) => (
              <path
                key={i}
                d={`M ${startX} 54 C ${startX} 135, 600 115, 600 186`}
                fill="none"
                stroke="#111111"
                strokeWidth="1.2"
                strokeDasharray="460"
                strokeDashoffset={interpolate(convergeP, [0, 1], [460, 0])}
                opacity={0.45}
              />
            ))}
            <circle cx="600" cy="186" r="5" fill="#111111" opacity={convergeP} />
          </svg>

          {/* Headline */}
          <div
            style={{
              fontSize: 48,
              fontWeight: 300,
              letterSpacing: "-0.028em",
              color: "#52525B",
              textAlign: "center",
              marginBottom: 10,
            }}
          >
            All of this massive workflow runs on
          </div>

          <div
            style={{
              fontSize: 78,
              fontWeight: 400,
              letterSpacing: "-0.038em",
              color: "#111111",
              textAlign: "center",
              lineHeight: 1.08,
              marginBottom: 42,
              opacity: fileOpacity,
              transform: `translateY(${(1 - fileSpring) * 20}px)`,
            }}
          >
            one single file.
          </div>

          {/* Minimalist Floating XML Signature (No heavy box — sleek hairline pill) */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 18,
              padding: "14px 30px",
              borderRadius: 999,
              border: "1px solid #111111",
              backgroundColor: "rgba(255, 255, 255, 0.92)",
              opacity: fileOpacity,
              transform: `scale(${interpolate(fileSpring, [0, 1], [0.92, 1])})`,
            }}
          >
            <span style={{ width: 8, height: 8, borderRadius: "50%", backgroundColor: "#111111" }} />
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 22,
                fontWeight: 500,
                letterSpacing: "0.04em",
                color: "#111111",
              }}
            >
              OFDA XML · WBS.XML
            </span>
            <span style={{ fontSize: 16, fontWeight: 300, color: "#71717A" }}>
              → Let's look inside
            </span>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
