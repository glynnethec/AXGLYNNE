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

const BASE = 110;
const easeOut = Easing.bezier(0.22, 1, 0.36, 1);
const FONT_SANS = 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';

export const HastaHoyScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames, width, height } = useVideoConfig();

  const safeDuration = Math.max(45, durationInFrames);
  const f = (frame / safeDuration) * BASE;

  const sceneOpacity = interpolate(f, [0, 10, BASE - 14, BASE], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const textSpring = spring({
    frame: Math.max(0, f - 8),
    fps,
    config: { damping: 20, stiffness: 125 },
  });

  const textOpacity = interpolate(f, [8, 24, BASE - 16, BASE], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const textBlur = interpolate(f, [8, 24], [10, 0], {
    easing: easeOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const textScale = interpolate(textSpring, [0, 1], [0.94, 1]);

  const hairlineWidth = interpolate(f, [20, 44], [0, 140], {
    easing: easeOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Dramatic Light -> Dark theme iris sweep (f = 40..78)
  const darkProgress = interpolate(f, [40, 78], [0, 1], {
    easing: Easing.bezier(0.76, 0, 0.24, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const maxRadiusPx = Math.hypot(width, height) / 2;
  const clipRadiusPx = interpolate(darkProgress, [0, 1], [0, maxRadiusPx * 1.04]);

  // Subtle typographic breath as the dark wave sweeps across the text
  const waveBreath = 1 + 0.024 * Math.sin(darkProgress * Math.PI);

  // Luminous shockwave ring riding the expanding iris boundary
  const ringOpacity = interpolate(
    darkProgress,
    [0, 0.06, 0.72, 1],
    [0, 0.85, 0.45, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Brief hairline ignition glow when the dark theme locks in
  const hairlineGlow = interpolate(
    darkProgress,
    [0.05, 0.35, 0.85],
    [0, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const textTransform = `scale(${textScale * waveBreath}) translateY(${(1 - textSpring) * 16}px)`;
  const textFilter = textBlur > 0.2 ? `blur(${textBlur}px)` : undefined;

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
      {/* =================================================================== */}
      {/* LAYER 1: LIGHT THEME (Initial State)                                */}
      {/* =================================================================== */}
      <AbsoluteFill style={{ backgroundColor: "#FFFFFF" }}>
        {/* Light-Mode Architectural Topography */}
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

        {/* Soft Light Radial Vignette */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse 72% 70% at 50% 50%, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.58) 64%, rgba(255,255,255,0.2) 100%)",
            pointerEvents: "none",
          }}
        />

        {/* Centered Statement (Light Ink) */}
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            zIndex: 10,
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              opacity: textOpacity,
              transform: textTransform,
              filter: textFilter,
            }}
          >
            <div
              style={{
                fontSize: 112,
                fontWeight: 300,
                letterSpacing: "-0.04em",
                lineHeight: 1.05,
                color: "#111111",
                textAlign: "center",
              }}
            >
              Until today!
            </div>

            <div
              style={{
                marginTop: 28,
                width: hairlineWidth,
                height: 1,
                backgroundColor: "rgba(17, 17, 17, 0.28)",
              }}
            />
          </div>
        </AbsoluteFill>
      </AbsoluteFill>

      {/* =================================================================== */}
      {/* LAYER 2: DARK THEME (Radial Iris Reveal)                            */}
      {/* =================================================================== */}
      <AbsoluteFill
        style={{
          backgroundColor: "#070709",
          clipPath: `circle(${clipRadiusPx}px at 50% 50%)`,
          WebkitClipPath: `circle(${clipRadiusPx}px at 50% 50%)`,
          pointerEvents: "none",
          zIndex: 20,
        }}
      >
        {/* Subtle Dark-Mode Topography */}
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
            fog={0.45}
            mouseInteraction={false}
            intro={false}
            scale={0.72}
            opacity={0.35}
            markers="plus"
            style={{ width: "100%", height: "100%" }}
          />
        </div>

        {/* Subtle Dark Radial Vignette + Soft Center Glow */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse 56% 52% at 50% 50%, rgba(255,255,255,0.05) 0%, rgba(7,7,9,0.55) 58%, rgba(7,7,9,0.96) 100%)",
            pointerEvents: "none",
          }}
        />

        {/* Centered Dramatic Statement (Dark Mode White Ink) */}
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            zIndex: 10,
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              opacity: textOpacity,
              transform: textTransform,
              filter: textFilter,
            }}
          >
            <div
              style={{
                fontSize: 112,
                fontWeight: 300,
                letterSpacing: "-0.04em",
                lineHeight: 1.05,
                color: "#FFFFFF",
                textAlign: "center",
              }}
            >
              Until today!
            </div>

            <div
              style={{
                marginTop: 28,
                width: hairlineWidth,
                height: 1,
                backgroundColor: "rgba(255, 255, 255, 0.45)",
                boxShadow:
                  hairlineGlow > 0.01
                    ? `0 0 ${16 * hairlineGlow}px rgba(255, 255, 255, ${0.65 * hairlineGlow})`
                    : undefined,
              }}
            />
          </div>
        </AbsoluteFill>
      </AbsoluteFill>

      {/* =================================================================== */}
      {/* EXPANDING IRIS SHOCKWAVE RING                                       */}
      {/* =================================================================== */}
      {ringOpacity > 0.01 && (
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            width: clipRadiusPx * 2,
            height: clipRadiusPx * 2,
            transform: "translate(-50%, -50%)",
            borderRadius: "50%",
            border: `1.5px solid rgba(255, 255, 255, ${0.42 * ringOpacity})`,
            boxShadow: `0 0 28px rgba(255, 255, 255, ${0.18 * ringOpacity}), inset 0 0 24px rgba(255, 255, 255, ${0.12 * ringOpacity})`,
            pointerEvents: "none",
            zIndex: 30,
          }}
        />
      )}
    </AbsoluteFill>
  );
};
