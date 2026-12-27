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

interface IntroModelWheelSceneProps {
  dark?: boolean;
}

export const IntroModelWheelScene: React.FC<IntroModelWheelSceneProps> = ({
  dark = false,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const safeDuration = Math.max(60, durationInFrames);
  const f = (frame / safeDuration) * 160;

  const ease = Easing.bezier(0.22, 1, 0.36, 1);

  // Phase 1A (0..64): SERVEX logo appears cleanly in the center over Topography
  // Phase 1B (52..160): Orbital rings & 5 ecosystem cards expand outward and orbit around the logo
  const brandOpacity = interpolate(f, [0, 16, 142, 160], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const brandScale = interpolate(f, [0, 62, 160], [0.84, 1.0, 0.92], {
    easing: ease,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const brandBlur = interpolate(f, [0, 16], [12, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const expandP = interpolate(f, [50, 82], [0, 1], {
    easing: ease,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const orbitSpin = Math.max(0, f - 50) * 0.036;
  const nodesOpacity =
    interpolate(f, [52, 70], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) *
    interpolate(f, [142, 160], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  const bgFadeOut = interpolate(f, [144, 160], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const orbitNodes = [
    { tag: "CET", label: "CET Extensions", metric: "+45" },
    { tag: "XML", label: "OFDA XML", metric: "100%" },
    { tag: "BIM", label: "Revit & CAD", metric: "3D" },
    { tag: "SPEC", label: "Specification", metric: "20+ YRS" },
    { tag: "TECH", label: "Automation", metric: "NEXT" },
  ];
  const orbitRadius = interpolate(expandP, [0, 1], [60, 350]);
  const ringOpacity =
    interpolate(f, [50, 68], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) *
    interpolate(f, [142, 160], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: dark ? "#070709" : "#FFFFFF",
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      {/* Background: Topography */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: dark ? "#070709" : "#FFFFFF",
          opacity: bgFadeOut,
          overflow: "hidden",
          pointerEvents: "none",
        }}
      >
        <Topography
          lightMode={!dark}
          color={dark ? "#52525B" : "#8A8A94"}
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
          fog={dark ? 0.42 : 0.35}
          mouseInteraction={false}
          intro={false}
          scale={0.7}
          opacity={dark ? 0.34 : 0.28}
          markers="plus"
          style={{ width: "100%", height: "100%" }}
        />
      </div>

      {dark && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse 58% 56% at 50% 50%, rgba(255,255,255,0.06) 0%, rgba(7,7,9,0.52) 60%, rgba(7,7,9,0.96) 100%)",
            opacity: bgFadeOut,
            pointerEvents: "none",
          }}
        />
      )}

      {/* Core Reveal: SERVEX Logo appears FIRST */}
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
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <Img
            src={staticFile("servex_logo.svg")}
            style={{
              width: 520,
              height: 84,
              objectFit: "contain",
              filter: dark
                ? "brightness(0) invert(1) drop-shadow(0 16px 36px rgba(255, 255, 255, 0.08))"
                : "drop-shadow(0 16px 36px rgba(0, 0, 0, 0.06))",
            }}
          />
        </div>
      </AbsoluteFill>

      {/* Orbital Rings + 5 Cards expanding AFTER the logo */}
      {f >= 48 && (
        <AbsoluteFill style={{ pointerEvents: "none", opacity: ringOpacity, zIndex: 2 }}>
          <svg
            viewBox="0 0 1920 1080"
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
            }}
          >
            <circle
              cx="960"
              cy="540"
              r={orbitRadius}
              fill="none"
              stroke={dark ? "#E4E4E7" : "#111111"}
              strokeWidth="1.6"
              strokeDasharray="8 8"
              strokeDashoffset={-f * 1.6}
              opacity={dark ? 0.28 : 0.32}
            />
            <circle
              cx="960"
              cy="540"
              r={interpolate(expandP, [0, 1], [40, 275])}
              fill="none"
              stroke={dark ? "#71717A" : "#9CA3AF"}
              strokeWidth="1.2"
              strokeDasharray="220 70 130 60"
              transform={`rotate(${f * 0.55} 960 540)`}
              opacity={dark ? 0.34 : 0.32}
            />
            <circle
              cx="960"
              cy="540"
              r={interpolate(expandP, [0, 1], [20, 210])}
              fill="none"
              stroke={dark ? "#3F3F46" : "#D1D5DB"}
              strokeWidth="1"
              opacity={dark ? 0.45 : 0.4}
            />
          </svg>

          {nodesOpacity > 0.01 &&
            orbitNodes.map((node, i) => {
              const angle =
                (i / orbitNodes.length) * Math.PI * 2 - Math.PI / 2 + orbitSpin;
              const cx = 960 + Math.cos(angle) * orbitRadius;
              const cy = 540 + Math.sin(angle) * orbitRadius;
              const cardW = 196;
              const cardH = 82;
              const cardScale = interpolate(expandP, [0, 1], [0.4, 1]);

              return (
                <div
                  key={node.tag}
                  style={{
                    position: "absolute",
                    left: cx - cardW / 2,
                    top: cy - cardH / 2,
                    width: cardW,
                    height: cardH,
                    backgroundColor: dark ? "rgba(18, 18, 22, 0.92)" : "#FFFFFF",
                    border: dark
                      ? "1px solid rgba(255, 255, 255, 0.14)"
                      : "1px solid #E5E7EB",
                    borderRadius: 12,
                    padding: "12px 14px",
                    boxSizing: "border-box",
                    boxShadow: dark
                      ? "0 14px 32px rgba(0, 0, 0, 0.55)"
                      : "0 12px 28px rgba(0,0,0,0.06)",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    opacity: nodesOpacity,
                    transform: `scale(${cardScale})`,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                        fontSize: 10,
                        fontWeight: 700,
                        letterSpacing: "0.1em",
                        color: dark ? "#D4D4D8" : "#4B5563",
                        backgroundColor: dark
                          ? "rgba(255, 255, 255, 0.08)"
                          : "#F3F4F6",
                        padding: "2px 6px",
                        borderRadius: 4,
                      }}
                    >
                      {node.tag}
                    </span>
                    <span
                      style={{
                        fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                        fontSize: 10,
                        fontWeight: 700,
                        color: dark ? "#FFFFFF" : "#111111",
                      }}
                    >
                      {node.metric}
                    </span>
                  </div>
                  <div
                    style={{
                      fontSize: 14,
                      fontWeight: 600,
                      color: dark ? "#F4F4F5" : "#111111",
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {node.label}
                  </div>
                </div>
              );
            })}
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

export const OutroGlynneBrandScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const safeDuration = Math.max(30, durationInFrames);
  const f = (frame / safeDuration) * 115;
  const ease = Easing.bezier(0.22, 1, 0.36, 1);

  const brandOpacity = interpolate(f, [0, 14, 96, 115], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const brandScale = spring({
    frame: f,
    fps,
    config: { damping: 18, stiffness: 150 },
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#070709",
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "#070709",
          opacity: brandOpacity * 0.28,
          overflow: "hidden",
          pointerEvents: "none",
        }}
      >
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
          scale={0.7}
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
            "radial-gradient(ellipse 56% 52% at 50% 50%, rgba(255,255,255,0.04) 0%, rgba(7,7,9,0.55) 58%, rgba(7,7,9,0.96) 100%)",
          opacity: brandOpacity,
          pointerEvents: "none",
        }}
      />

      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          opacity: brandOpacity,
          transform: `scale(${0.92 + brandScale * 0.08})`,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 24,
          }}
        >
          <Img
            src={staticFile("GLYNNE.svg")}
            style={{
              width: 240,
              height: 240,
              objectFit: "contain",
              filter:
                "invert(0.95) drop-shadow(0 16px 36px rgba(0, 0, 0, 0.5))",
            }}
          />
          <div
            style={{
              fontSize: 13,
              fontWeight: 500,
              letterSpacing: "0.09em",
              lineHeight: 1.55,
              color: "#A1A1AA",
              textAlign: "center",
              opacity: interpolate(f, [10, 24], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              transform: `translateY(${interpolate(f, [10, 24], [8, 0], {
                easing: ease,
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}px)`,
            }}
          >
            <div>© 2027 AXGLYNNE.</div>
            <div>Artificial Intelligence Development Center.</div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
