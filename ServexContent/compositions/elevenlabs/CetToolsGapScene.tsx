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

const BASE = 210;
const easeOut = Easing.bezier(0.22, 1, 0.36, 1);
const FONT_SANS = 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
const FONT_MONO = '"SFMono-Regular", ui-monospace, Menlo, Monaco, Consolas, monospace';

export const CetToolsGapScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const safeDuration = Math.max(60, durationInFrames);
  const f = (frame / safeDuration) * BASE;

  const sceneOpacity = interpolate(f, [0, 12, BASE - 14, BASE], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Beat 1 (0..108): Configura offers tools like CET Designer & Catalogue Creator
  const beat1Opacity = interpolate(f, [0, 14, 94, 108], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const logoSpring = spring({
    frame: f,
    fps,
    config: { damping: 20, stiffness: 140 },
  });
  const beat1TextOpacity = interpolate(f, [18, 34], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Beat 2 (104..210): "...pero en ventajas operativas, se quedan cortas."
  const beat2Opacity = interpolate(f, [104, 118, 196, 210], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const beat2Spring = spring({
    frame: Math.max(0, f - 104),
    fps,
    config: { damping: 19, stiffness: 135 },
  });
  const barProgress = interpolate(f, [126, 162], [0, 32], {
    easing: easeOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const tagsOpacity = interpolate(f, [142, 158], [0, 1], {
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
            "radial-gradient(ellipse 72% 70% at 50% 50%, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.58) 64%, rgba(255,255,255,0.2) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* =================================================================== */}
      {/* BEAT 1: CET COMMERCIAL INTERIORS LOGO + CONTEXT                     */}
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
              marginBottom: 38,
              opacity: beat1TextOpacity,
            }}
          >
            Configura ecosystem tools
          </div>

          {/* Monochrome CET SVG Logo */}
          <div
            style={{
              marginBottom: 44,
              transform: `translateY(${(1 - logoSpring) * 20}px) scale(${interpolate(logoSpring, [0, 1], [0.94, 1])})`,
            }}
          >
            <Img
              src={staticFile("cet_logo.svg")}
              style={{
                width: 440,
                height: 136,
                objectFit: "contain",
              }}
            />
          </div>

          <div
            style={{
              fontSize: 54,
              fontWeight: 300,
              letterSpacing: "-0.03em",
              lineHeight: 1.18,
              textAlign: "center",
              color: "#111111",
              maxWidth: 1320,
              opacity: beat1TextOpacity,
            }}
          >
            Configura provides tools like{" "}
            <span style={{ fontWeight: 400 }}>CET Designer</span> and{" "}
            <span style={{ fontWeight: 400 }}>Catalogue Creator</span>...
          </div>
        </AbsoluteFill>
      )}

      {/* =================================================================== */}
      {/* BEAT 2: THE GAP ("...pero en ventajas operativas se quedan cortas") */}
      {/* =================================================================== */}
      {beat2Opacity > 0.01 && (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            padding: "0 120px",
            opacity: beat2Opacity,
            transform: `translateY(${(1 - beat2Spring) * 20}px)`,
            zIndex: 10,
          }}
        >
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
            ...but when it comes to scale and real operational edge,
          </div>

          <div
            style={{
              fontSize: 78,
              fontWeight: 400,
              letterSpacing: "-0.038em",
              lineHeight: 1.08,
              color: "#111111",
              textAlign: "center",
              marginBottom: 46,
            }}
          >
            they fall short.
          </div>

          {/* Minimalist Shortfall Bar (stops at 32% to visually reinforce "falling short") */}
          <div style={{ width: 560, marginBottom: 34 }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontFamily: FONT_MONO,
                fontSize: 12,
                fontWeight: 500,
                letterSpacing: "0.1em",
                color: "#71717A",
                marginBottom: 10,
              }}
            >
              <span>MANUAL OPERATIONAL CAPACITY</span>
              <span>LIMIT REACHED</span>
            </div>
            <div
              style={{
                width: "100%",
                height: 2,
                backgroundColor: "#E4E4E7",
                position: "relative",
              }}
            >
              <div
                style={{
                  width: `${barProgress}%`,
                  height: "100%",
                  backgroundColor: "#111111",
                }}
              />
              <span
                style={{
                  position: "absolute",
                  left: `${barProgress}%`,
                  top: -4,
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  backgroundColor: "#111111",
                  transform: "translateX(-50%)",
                }}
              />
            </div>
          </div>

          {/* Borderless micro-indicators leading straight into CET Legacy UI */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 28,
              fontFamily: FONT_MONO,
              fontSize: 13.5,
              fontWeight: 400,
              letterSpacing: "0.06em",
              color: "#52525B",
              opacity: tagsOpacity,
            }}
          >
            <span>100% MANUAL</span>
            <span style={{ color: "#D4D4D8" }}>·</span>
            <span>NO AUTOMATION</span>
            <span style={{ color: "#D4D4D8" }}>·</span>
            <span style={{ color: "#111111", fontWeight: 500 }}>HOW IT LOOKS IN PRACTICE →</span>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
