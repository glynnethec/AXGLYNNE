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

const EASE = Easing.bezier(0.22, 1, 0.36, 1);

export const ImaginePremiseScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames, width, height } = useVideoConfig();
  const isVertical = height > width;

  const safeDuration = Math.max(45, durationInFrames);
  const f = (frame / safeDuration) * 130;

  const sceneOpacity = interpolate(f, [0, 10, 118, 130], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Phase 1 (0..58): "Imagina lo siguiente..."
  const p1Spring = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 130 },
  });
  const p1Op = interpolate(f, [0, 10, 48, 60], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Phase 2 (54..130): "Cuando construyes una empresa real..."
  const p2Spring = spring({
    frame: Math.max(0, frame - (54 / 130) * safeDuration),
    fps,
    config: { damping: 18, stiffness: 120 },
  });
  const p2Op = interpolate(f, [52, 64, 118, 130], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const subOp = interpolate(f, [66, 80], [0, 1], {
    easing: EASE,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#FFFFFF",
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
        overflow: "hidden",
        opacity: sceneOpacity,
      }}
    >
      {/* Static Topography Background matching Scene 1 */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "#FFFFFF",
          overflow: "hidden",
          pointerEvents: "none",
        }}
      >
        <div style={{ width: "100%", height: "100%", opacity: 0.36 }}>
          <Topography
            lightMode
            color="#B8B8C2"
            lineCount={16}
            lineWidth={0.85}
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
          />
        </div>
      </div>

      {/* Phase 1: "Imagina lo siguiente..." */}
      {f < 62 && (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            opacity: p1Op,
            transform: `translateY(${(1 - p1Spring) * 18}px)`,
          }}
        >
          <div
            style={{
              fontSize: isVertical ? 72 : 78,
              fontWeight: 600,
              letterSpacing: "-0.03em",
              color: "#111111",
              textAlign: "center",
              padding: isVertical ? "0 48px" : "0 120px",
            }}
          >
            Picture this scenario…
          </div>
        </AbsoluteFill>
      )}

      {/* Phase 2: "Cuando construyes una empresa real..." */}
      {f >= 52 && (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            opacity: p2Op,
            transform: `translateY(${(1 - p2Spring) * 18}px)`,
            padding: isVertical ? "0 48px" : "0 140px",
          }}
        >
          <div style={{ textAlign: "center", maxWidth: isVertical ? 804 : 1240 }}>
            <div
              style={{
                fontSize: 60,
                fontWeight: 600,
                letterSpacing: "-0.03em",
                color: "#111111",
                lineHeight: 1.15,
              }}
            >
              You wouldn&apos;t hire an entire team just to leave them working out in the open.
            </div>
            <div
              style={{
                marginTop: isVertical ? 28 : 22,
                fontSize: isVertical ? 32 : 26,
                fontWeight: 400,
                color: "#6B7280",
                opacity: subOp,
              }}
            >
              First you design, build the facility, and equip every department.
            </div>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
