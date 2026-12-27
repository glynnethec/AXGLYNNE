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

export const CopilotPhilosophyScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const safeDuration = Math.max(90, durationInFrames);
  const f = (frame / safeDuration) * BASE;

  const sceneOpacity = interpolate(f, [0, 14, BASE - 18, BASE], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Subtle ambient halo breathing behind the quote
  const haloBreath = 1 + 0.03 * Math.sin(f * 0.04);
  const haloOpacity = interpolate(f, [8, 40, BASE - 20, BASE], [0, 0.55, 0.55, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 1. Eyebrow
  const eyebrowOpacity = interpolate(f, [10, 26], [0, 1], {
    easing: easeOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const eyebrowY = interpolate(f, [10, 26], [10, 0], {
    easing: easeOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 2. Primary statement: "No es un reemplazo. Es tu copiloto exclusivo."
  const line1Spring = spring({
    frame: Math.max(0, f - 20),
    fps,
    config: { damping: 22, stiffness: 120 },
  });
  const line1Opacity = interpolate(f, [20, 38], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const line1Blur = interpolate(f, [20, 38], [10, 0], {
    easing: easeOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 3. Hairline divider
  const hairlineWidth = interpolate(f, [50, 76], [0, 180], {
    easing: easeOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const hairlineOpacity = interpolate(f, [50, 66], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 4. Philosophical statement
  const line2Spring = spring({
    frame: Math.max(0, f - 64),
    fps,
    config: { damping: 22, stiffness: 115 },
  });
  const line2Opacity = interpolate(f, [64, 86], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const line2Blur = interpolate(f, [64, 86], [8, 0], {
    easing: easeOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 5. Closing signature
  const sigOpacity = interpolate(f, [104, 126], [0, 1], {
    easing: easeOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const sigY = interpolate(f, [104, 126], [8, 0], {
    easing: easeOut,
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
      {/* Dark-Mode Architectural Topography */}
      <div style={{ position: "absolute", inset: 0, opacity: 0.26, pointerEvents: "none" }}>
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
          opacity={0.34}
          markers="plus"
          style={{ width: "100%", height: "100%" }}
        />
      </div>

      {/* Subtle Dark Radial Vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 60% 56% at 50% 50%, rgba(255,255,255,0.05) 0%, rgba(7,7,9,0.58) 60%, rgba(7,7,9,0.97) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Ambient Copilot Alignment Halo */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          width: 680,
          height: 680,
          transform: `translate(-50%, -50%) scale(${haloBreath})`,
          borderRadius: "50%",
          border: "1px solid rgba(255, 255, 255, 0.06)",
          boxShadow: "0 0 120px rgba(255, 255, 255, 0.03)",
          opacity: haloOpacity,
          pointerEvents: "none",
        }}
      />

      {/* Centered Philosophical Statement */}
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          padding: "0 140px",
          zIndex: 10,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            maxWidth: 1320,
            textAlign: "center",
          }}
        >
          {/* Eyebrow */}
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 13,
              fontWeight: 500,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#A1A1AA",
              marginBottom: 28,
              opacity: eyebrowOpacity,
              transform: `translateY(${eyebrowY}px)`,
            }}
          >
            SERVEX · EXCLUSIVE COPILOT
          </div>

          {/* Primary Headline */}
          <div
            style={{
              fontSize: 64,
              fontWeight: 300,
              letterSpacing: "-0.032em",
              lineHeight: 1.15,
              color: "#FFFFFF",
              opacity: line1Opacity,
              transform: `translateY(${(1 - line1Spring) * 18}px)`,
              filter: line1Blur > 0.2 ? `blur(${line1Blur}px)` : undefined,
            }}
          >
            Not a replacement.{" "}
            <span style={{ color: "#E4E4E7", fontWeight: 400 }}>
              It&apos;s your exclusive copilot.
            </span>
          </div>

          {/* Hairline Divider */}
          <div
            style={{
              marginTop: 34,
              marginBottom: 34,
              width: hairlineWidth,
              height: 1,
              background:
                "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.45) 50%, rgba(255,255,255,0) 100%)",
              opacity: hairlineOpacity,
            }}
          />

          {/* Philosophical Quote */}
          <div
            style={{
              fontSize: 34,
              fontWeight: 300,
              letterSpacing: "-0.018em",
              lineHeight: 1.42,
              color: "#D4D4D8",
              maxWidth: 1040,
              opacity: line2Opacity,
              transform: `translateY(${(1 - line2Spring) * 14}px)`,
              filter: line2Blur > 0.2 ? `blur(${line2Blur}px)` : undefined,
            }}
          >
            The machine absorbs operational noise;
            <br />
            <span style={{ color: "#FFFFFF" }}>
              you keep the judgment, calm, and vision.
            </span>
          </div>

          {/* Signature */}
          <div
            style={{
              marginTop: 42,
              fontFamily: FONT_MONO,
              fontSize: 12.5,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#71717A",
              opacity: sigOpacity,
              transform: `translateY(${sigY}px)`,
            }}
          >
            — Built to empower those who operate
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
