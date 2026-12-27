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

const BASE = 240;
const ease = Easing.bezier(0.22, 1, 0.36, 1);
const FONT_SANS = 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
const FONT_MONO = '"SFMono-Regular", ui-monospace, Menlo, Monaco, Consolas, monospace';

const ACRONYM_TOKENS = [
  { lead: "", rest: "AI", delay: 102, muted: true },
  { lead: "A", rest: "UTONOMOUS", delay: 112, muted: false },
  { lead: "", rest: "&", delay: 122, muted: true },
  { lead: "Y", rest: "IELD", delay: 128, muted: false },
  { lead: "S", rest: "YSTEM", delay: 138, muted: false },
  { lead: "A", rest: "RCHITECT", delay: 148, muted: false },
];

export const AlysaRevealScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const safeDuration = Math.max(90, durationInFrames);
  const f = (frame / safeDuration) * BASE;

  const sceneOpacity = interpolate(f, [0, 12, BASE - 16, BASE], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Phase 1 (0..78): "Presentamos nuestro nuevo talento"
  const introTextOpacity = interpolate(f, [4, 18, 60, 76], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const introTextSpring = spring({
    frame: Math.max(0, f - 4),
    fps,
    config: { damping: 20, stiffness: 135 },
  });

  // Phase 2A (72..240): White ALYSA logo appears dead-center (dark mirror of Scene 1)
  const brandOpacity = interpolate(f, [72, 92, 222, 240], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const brandScale = interpolate(f, [72, 134, 240], [0.84, 1.0, 0.94], {
    easing: ease,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const brandBlur = interpolate(f, [72, 92], [12, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Phase 2B (96..240): Hairline + staggered "AI AUTONOMOUS & YIELD SYSTEM ARCHITECT" reveal below ALYSA logo
  const dividerWidth = interpolate(f, [94, 122], [0, 220], {
    easing: ease,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dividerOpacity =
    interpolate(f, [94, 110], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) *
    interpolate(f, [222, 240], [1, 0], {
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
      {/* Full-bleed Dark-Mode Topography (mirroring Scene 1) */}
      <div style={{ position: "absolute", inset: 0, opacity: 0.3, pointerEvents: "none" }}>
        <Topography
          lightMode={false}
          color="#52525B"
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
          fog={0.42}
          mouseInteraction={false}
          intro={false}
          scale={0.7}
          opacity={0.34}
          markers="plus"
          style={{ width: "100%", height: "100%" }}
        />
      </div>

      {/* Subtle Dark Radial Spotlight */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 58% 56% at 50% 50%, rgba(255,255,255,0.06) 0%, rgba(7,7,9,0.52) 60%, rgba(7,7,9,0.96) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* PHASE 1: "Presentamos nuestro nuevo talento." */}
      {introTextOpacity > 0.01 && (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            padding: "0 120px",
            opacity: introTextOpacity,
            transform: `translateY(${(1 - introTextSpring) * 18}px)`,
            zIndex: 10,
          }}
        >
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 13.5,
              fontWeight: 500,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "#A1A1AA",
              marginBottom: 20,
            }}
          >
            SERVEX · NEXT GENERATION
          </div>
          <div
            style={{
              fontSize: 70,
              fontWeight: 300,
              letterSpacing: "-0.034em",
              lineHeight: 1.12,
              textAlign: "center",
              color: "#FFFFFF",
              maxWidth: 1280,
            }}
          >
            Introducing our new talent.
          </div>
        </AbsoluteFill>
      )}

      {/* PHASE 2A: Core Reveal — Pure White ALYSA Wordmark */}
      {f >= 70 && (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            opacity: brandOpacity,
            filter: brandBlur > 0.2 ? `blur(${brandBlur}px)` : undefined,
            transform: `scale(${brandScale})`,
            zIndex: 4,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <Img
              src={staticFile("alysa_wordmark_white.svg")}
              style={{
                width: 440,
                height: 176,
                objectFit: "contain",
                filter: "drop-shadow(0 0 42px rgba(255, 255, 255, 0.14))",
              }}
            />

            {/* Subtle architectural divider */}
            <div
              style={{
                marginTop: 22,
                width: dividerWidth,
                height: 1,
                background:
                  "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.42) 50%, rgba(255,255,255,0) 100%)",
                opacity: dividerOpacity,
              }}
            />

            {/* Staggered Acronym Reveal: AI AUTONOMOUS & YIELD SYSTEM ARCHITECT */}
            <div
              style={{
                marginTop: 26,
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                alignItems: "baseline",
                gap: "0 16px",
                fontFamily: FONT_MONO,
                fontSize: 16,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
              }}
            >
              {ACRONYM_TOKENS.map((token, idx) => {
                const p = interpolate(f, [token.delay, token.delay + 18], [0, 1], {
                  easing: ease,
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                });
                const y = interpolate(p, [0, 1], [10, 0]);
                const blur = interpolate(p, [0, 1], [6, 0]);

                return (
                  <span
                    key={idx}
                    style={{
                      display: "inline-block",
                      opacity: p,
                      transform: `translateY(${y}px)`,
                      filter: blur > 0.2 ? `blur(${blur}px)` : undefined,
                      color: token.muted ? "#71717A" : "#A1A1AA",
                      fontWeight: 400,
                    }}
                  >
                    {token.lead && (
                      <span style={{ color: "#FFFFFF", fontWeight: 600 }}>
                        {token.lead}
                      </span>
                    )}
                    {token.rest}
                  </span>
                );
              })}
            </div>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
