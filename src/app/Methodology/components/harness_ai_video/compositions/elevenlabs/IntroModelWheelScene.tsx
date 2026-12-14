import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import Topography from "../../effects/Topography";

export const IntroModelWheelScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames, width, height } = useVideoConfig();
  const isVertical = height > width;

  const safeDuration = Math.max(60, durationInFrames);
  const f = (frame / safeDuration) * 120;

  // Phase 1 (0..64): "Creímos que la IA sola lo crea todo..."
  // Phase 2 (60..120): "...pero la carrera es la infraestructura."
  const titleOpacity = interpolate(f, [0, 12, 52, 64], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const titleSpring = spring({
    frame: Math.max(0, f),
    fps,
    config: { damping: 18, stiffness: 150 },
  });

  const secondTitleOpacity = interpolate(
    f,
    [60, 72, 108, 120],
    [0, 1, 1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );
  const secondTitleSpring = spring({
    frame: Math.max(0, f - 60),
    fps,
    config: { damping: 18, stiffness: 150 },
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#FFFFFF",
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      {/* Inicio de la premisa */}
      {f < 66 && (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            opacity: titleOpacity,
            transform: `translateY(${(1 - titleSpring) * 18}px)`,
          }}
        >
          <div
            style={{
              fontSize: isVertical ? 68 : 66,
              fontWeight: 600,
              letterSpacing: "-0.03em",
              color: "#111111",
              textAlign: "center",
              padding: isVertical ? "0 48px" : "0 120px",
              lineHeight: 1.12,
            }}
          >
            We thought a single AI model was enough on its own...
          </div>
        </AbsoluteFill>
      )}

      {/* Remate de la premisa */}
      {f >= 58 && f < 122 && (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            opacity: secondTitleOpacity,
            transform: `translateY(${(1 - secondTitleSpring) * 18}px)`,
          }}
        >
          <div
            style={{
              fontSize: isVertical ? 70 : 68,
              fontWeight: 600,
              letterSpacing: "-0.03em",
              color: "#111111",
              textAlign: "center",
              padding: isVertical ? "0 48px" : "0 120px",
              lineHeight: 1.12,
            }}
          >
            ...when the real advantage lies in its architecture.
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

export const OutroGlynneBrandScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames, width, height } = useVideoConfig();
  const isVertical = height > width;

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
        backgroundColor: "#FFFFFF",
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "#FFFFFF",
          opacity: brandOpacity,
          overflow: "hidden",
          pointerEvents: "none",
        }}
      >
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
          scale={0.7}
          opacity={0.28}
          markers="plus"
          style={{ width: "100%", height: "100%" }}
        />
      </div>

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
          <img
            src={staticFile("GLYNNE.svg")}
            style={{
              width: isVertical ? 320 : 240,
              height: isVertical ? 320 : 240,
              objectFit: "contain",
              filter:
                "invert(0.35) drop-shadow(0 16px 36px rgba(0, 0, 0, 0.06))",
            }}
          />
          <div
            style={{
              fontSize: isVertical ? 22 : 13,
              fontWeight: 500,
              letterSpacing: "0.09em",
              lineHeight: 1.55,
              color: "#6B6B73",
              textAlign: "center",
              padding: isVertical ? "0 48px" : 0,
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
            <div>AI Engineering &amp; Infrastructure Lab.</div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
