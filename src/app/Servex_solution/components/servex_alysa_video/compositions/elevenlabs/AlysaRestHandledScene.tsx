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

export const AlysaRestHandledScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const safeDuration = Math.max(60, durationInFrames);
  const f = (frame / safeDuration) * BASE;

  const sceneOpacity = interpolate(f, [0, 12, BASE - 14, BASE], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Beat 1 (0..104): "La parte más crítica es esta: la edición."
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

  // Beat 2 (100..210): "El resto [ALYSA logo] lo hace por ti."
  const beat2Opacity = interpolate(f, [100, 114, 196, 210], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const beat2Spring = spring({
    frame: Math.max(0, f - 100),
    fps,
    config: { damping: 19, stiffness: 135 },
  });

  const logoScale = interpolate(f, [108, 138], [0.92, 1], {
    easing: easeOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cueOpacity = interpolate(f, [136, 156], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#070709",
        fontFamily: FONT_SANS,
        color: "#FFFFFF",
        opacity: sceneOpacity,
        overflow: "hidden",
      }}
    >
      {/* Full-bleed Dark-Mode Topography (exact sibling of Scene 15) */}
      <div style={{ position: "absolute", inset: 0, opacity: 0.28, pointerEvents: "none" }}>
        <Topography
          lightMode={false}
          color="#52525B"
          lineCount={16}
          lineWidth={1}
          elevation={1}
          foreground={0.2}
          tilt={90}
          speed={0}
          direction="right"
          morph={0}
          glow={0}
          depthOfField={0}
          fog={0.44}
          mouseInteraction={false}
          intro={false}
          scale={0.72}
          opacity={0.34}
          markers="plus"
          style={{ width: "100%", height: "100%" }}
        />
      </div>

      {/* Dark radial spotlight */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 70% 66% at 50% 50%, rgba(255,255,255,0.05) 0%, rgba(7,7,9,0.58) 62%, rgba(7,7,9,0.96) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* =================================================================== */}
      {/* BEAT 1: LA PARTE MÁS CRÍTICA ES ESTA, LA EDICIÓN                    */}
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
              color: "#A1A1AA",
              marginBottom: 24,
            }}
          >
            HUMAN CONTROL AT THE CRITICAL STEP
          </div>

          <div
            style={{
              fontSize: 64,
              fontWeight: 300,
              letterSpacing: "-0.032em",
              lineHeight: 1.16,
              textAlign: "center",
              color: "#FFFFFF",
              maxWidth: 1340,
              marginBottom: 46,
            }}
          >
            The most critical part is this:{" "}
            <span style={{ fontWeight: 400 }}>editing.</span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 36,
              fontFamily: FONT_MONO,
              fontSize: 14,
              fontWeight: 400,
              letterSpacing: "0.06em",
              color: "#A1A1AA",
              opacity: checksOpacity,
            }}
          >
            <span>✓ YOU VALIDATE EVERY CHANGE</span>
            <span style={{ color: "#3F3F46" }}>·</span>
            <span>✓ TOTAL PRECISION ON EVERY SKU</span>
          </div>
        </AbsoluteFill>
      )}

      {/* =================================================================== */}
      {/* BEAT 2: EL RESTO [LOGO ALYSA] LO HACE POR TI                        */}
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
              fontSize: 40,
              fontWeight: 300,
              letterSpacing: "-0.024em",
              color: "#A1A1AA",
              textAlign: "center",
              marginBottom: 26,
            }}
          >
            Once you confirm your changes,
          </div>

          {/* Inline hero lockup: "El resto" + [ALYSA white logo] + "lo hace por ti." */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 32,
              flexWrap: "nowrap",
              marginBottom: 54,
            }}
          >
            <span
              style={{
                fontSize: 72,
                fontWeight: 300,
                letterSpacing: "-0.035em",
                color: "#FFFFFF",
                lineHeight: 1.05,
              }}
            >
              let
            </span>

            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "14px 30px",
                borderRadius: 16,
                backgroundColor: "rgba(255, 255, 255, 0.055)",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                boxShadow: "0 18px 60px rgba(0, 0, 0, 0.55)",
                transform: `scale(${logoScale})`,
              }}
            >
              <Img
                src={staticFile("alysa_wordmark_white.svg")}
                style={{ height: 52, width: "auto", display: "block" }}
              />
            </div>

            <span
              style={{
                fontSize: 72,
                fontWeight: 400,
                letterSpacing: "-0.035em",
                color: "#FFFFFF",
                lineHeight: 1.05,
              }}
            >
              handle the rest.
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 24,
              fontFamily: FONT_MONO,
              fontSize: 13.5,
              fontWeight: 400,
              letterSpacing: "0.08em",
              color: "#A1A1AA",
              opacity: cueOpacity,
            }}
          >
            <span>PRE-AUDIT</span>
            <span style={{ color: "#3F3F46" }}>·</span>
            <span>COMPARISON</span>
            <span style={{ color: "#3F3F46" }}>·</span>
            <span style={{ color: "#FFFFFF", fontWeight: 500 }}>XML INJECTION →</span>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
