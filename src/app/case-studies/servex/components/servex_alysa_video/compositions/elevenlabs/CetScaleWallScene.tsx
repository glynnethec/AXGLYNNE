import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import Topography from "../../effects/Topography";

const BASE = 210;
const easeOut = Easing.bezier(0.22, 1, 0.36, 1);
const FONT_SANS = 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
const FONT_MONO = '"SFMono-Regular", ui-monospace, Menlo, Monaco, Consolas, monospace';

export const CetScaleWallScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const safeDuration = Math.max(60, durationInFrames);
  const f = (frame / safeDuration) * BASE;

  const sceneOpacity = interpolate(f, [0, 12, BASE - 14, BASE], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Beat 1 (0..104): "La plataforma funciona y es eficiente..."
  const beat1Opacity = interpolate(f, [0, 14, 90, 104], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const beat1Spring = spring({
    frame: f,
    fps,
    config: { damping: 20, stiffness: 140 },
  });
  const checksOpacity = interpolate(f, [22, 38], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Beat 2 (100..210): "...pero al escalar, se estrella contra la realidad operativa."
  const beat2Opacity = interpolate(f, [100, 114, 196, 210], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const beat2Spring = spring({
    frame: Math.max(0, f - 100),
    fps,
    config: { damping: 19, stiffness: 135 },
  });

  // Impact line advancing left -> right and hitting the vertical wall at x = 440
  const lineReach = interpolate(f, [118, 150], [0, 440], {
    easing: easeOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const impactRingScale = interpolate(f, [148, 174], [0.4, 2.2], {
    easing: easeOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const impactRingOpacity = interpolate(f, [148, 154, 178], [0, 0.55, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cueOpacity = interpolate(f, [144, 162], [0, 1], {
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
      {/* BEAT 1: IT WORKS FOR INDIVIDUAL EDITS                               */}
      {/* =================================================================== */}
      {beat1Opacity > 0.01 && (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            padding: "0 120px",
            opacity: beat1Opacity,
            transform: `translateY(${(1 - beat1Spring) * 18}px)`,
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
              marginBottom: 24,
            }}
          >
            The real bottleneck
          </div>

          <div
            style={{
              fontSize: 64,
              fontWeight: 300,
              letterSpacing: "-0.032em",
              lineHeight: 1.16,
              textAlign: "center",
              color: "#111111",
              maxWidth: 1320,
              marginBottom: 44,
            }}
          >
            The platform works and is{" "}
            <span style={{ fontWeight: 400 }}>efficient at small scale</span>...
          </div>

          {/* Borderless micro-checks */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 36,
              fontFamily: FONT_MONO,
              fontSize: 14,
              fontWeight: 400,
              letterSpacing: "0.06em",
              color: "#52525B",
              opacity: checksOpacity,
            }}
          >
            <span>✓ 1 PRODUCT</span>
            <span style={{ color: "#D4D4D8" }}>·</span>
            <span>✓ 1 CATALOGUE</span>
            <span style={{ color: "#D4D4D8" }}>·</span>
            <span>✓ 1 UPDATE</span>
          </div>
        </AbsoluteFill>
      )}

      {/* =================================================================== */}
      {/* BEAT 2: HITTING THE HUMAN SCALE WALL                                */}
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
              fontSize: 44,
              fontWeight: 300,
              letterSpacing: "-0.026em",
              color: "#52525B",
              textAlign: "center",
              marginBottom: 12,
            }}
          >
            ...but as clients, lines, and catalogues multiply,
          </div>

          <div
            style={{
              fontSize: 74,
              fontWeight: 400,
              letterSpacing: "-0.036em",
              lineHeight: 1.08,
              color: "#111111",
              textAlign: "center",
              marginBottom: 52,
            }}
          >
            it hits an operational wall.
          </div>

          {/* Minimalist Architectural Collision Diagram (Growth Line -> Human Ceiling Wall) */}
          <svg
            viewBox="0 0 680 110"
            style={{ width: 680, height: 110, marginBottom: 34, overflow: "visible" }}
          >
            {/* Labels */}
            <text x="0" y="22" fontSize="12" fontWeight="500" fill="#71717A" letterSpacing="0.12em" fontFamily={FONT_MONO}>
              CATALOGUE &amp; CONTRACT DEMAND
            </text>
            <text x="456" y="22" fontSize="12" fontWeight="500" fill="#111111" letterSpacing="0.12em" fontFamily={FONT_MONO}>
              MANUAL TEAM CEILING
            </text>

            {/* Track guide */}
            <line x1="0" y1="62" x2="680" y2="62" stroke="#E4E4E7" strokeWidth="1.5" strokeDasharray="4 6" />

            {/* Advancing black demand line stopping at the wall x=440 */}
            <line x1="0" y1="62" x2={lineReach} y2="62" stroke="#111111" strokeWidth="2.2" />

            {/* Vertical wall at x=440 */}
            <line x1="440" y1="32" x2="440" y2="92" stroke="#111111" strokeWidth="2.5" />

            {/* Impact dot + ripple */}
            <circle cx={lineReach} cy="62" r="5" fill="#111111" />
            {impactRingOpacity > 0.01 && (
              <circle
                cx="440"
                cy="62"
                r={14 * impactRingScale}
                fill="none"
                stroke="#111111"
                strokeWidth="1.2"
                opacity={impactRingOpacity}
              />
            )}
          </svg>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 24,
              fontFamily: FONT_MONO,
              fontSize: 13.5,
              fontWeight: 400,
              letterSpacing: "0.06em",
              color: "#52525B",
              opacity: cueOpacity,
            }}
          >
            <span>MORE CATALOGUES</span>
            <span style={{ color: "#D4D4D8" }}>·</span>
            <span>LARGER TEAMS</span>
            <span style={{ color: "#D4D4D8" }}>·</span>
            <span style={{ color: "#111111", fontWeight: 500 }}>THE COST OF SCALING →</span>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
