import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export const DevModelsStatementScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const safeDuration = Math.max(30, durationInFrames);
  const f = (frame / safeDuration) * 120;

  // Texto único (0..120): "Puedes entrenar estos modelos con procesos QLoRA"
  const titleOpacity = interpolate(f, [0, 14, 104, 120], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const titleSpring = spring({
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
            fontSize: 74,
            fontWeight: 600,
            letterSpacing: "-0.03em",
            color: "#111111",
            textAlign: "center",
            padding: "0 100px",
            lineHeight: 1.18,
            maxWidth: 1480,
          }}
        >
          Puedes entrenar estos modelos con procesos QLoRA
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
