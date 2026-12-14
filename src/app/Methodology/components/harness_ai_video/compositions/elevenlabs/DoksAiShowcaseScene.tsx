import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import Topography from "../../effects/Topography";
import {
  Beat1Hero,
  Beat2StackedSearch,
  Beat3ChatStream,
  Beat6Finale,
} from "./doks/DoksBeats";

export const DOKS_AI_SHOWCASE_DURATION = 350; // ~11.7s @ 30fps

const DoksTopographyBackdrop: React.FC = () => (
  <div style={{ position: "absolute", inset: 0, opacity: 0.72, pointerEvents: "none" }}>
    <Topography
      lightMode
      color="#8A8A96"
      lineCount={16}
      lineWidth={1.1}
      elevation={1.15}
      foreground={0.25}
      tilt={90}
      speed={0}
      direction="right"
      morph={0}
      glow={0}
      depthOfField={0}
      fog={0.25}
      mouseInteraction={false}
      intro={false}
    />
  </div>
);

/** Parte 1 (Escena 10): Texto editorial estilo Escena 1 sobre fondo Topography */
export const DoksPart1HeroSearchScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames, width, height } = useVideoConfig();
  const isVertical = height > width;
  const safeDuration = Math.max(60, durationInFrames);
  const f = (frame / safeDuration) * 414;

  const t1Opacity = interpolate(f, [0, 14, 210, 224], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const t1Spring = spring({
    frame: Math.max(0, f),
    fps,
    config: { damping: 18, stiffness: 150 },
  });

  const t2Opacity = interpolate(f, [218, 232, 398, 414], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const t2Spring = spring({
    frame: Math.max(0, f - 218),
    fps,
    config: { damping: 18, stiffness: 150 },
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#FFFFFF",
        overflow: "hidden",
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      <DoksTopographyBackdrop />

      {f < 226 && (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            opacity: t1Opacity,
            transform: `translateY(${(1 - t1Spring) * 18}px)`,
          }}
        >
          <div
            style={{
              fontSize: isVertical ? 68 : 64,
              fontWeight: 600,
              letterSpacing: "-0.03em",
              color: "#111111",
              textAlign: "center",
              padding: isVertical ? "0 48px" : "0 140px",
              lineHeight: 1.15,
            }}
          >
            This is where the harness steps in...
          </div>
        </AbsoluteFill>
      )}

      {f >= 216 && (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            opacity: t2Opacity,
            transform: `translateY(${(1 - t2Spring) * 18}px)`,
          }}
        >
          <div
            style={{
              fontSize: isVertical ? 68 : 64,
              fontWeight: 600,
              letterSpacing: "-0.03em",
              color: "#111111",
              textAlign: "center",
              padding: isVertical ? "0 48px" : "0 140px",
              lineHeight: 1.15,
            }}
          >
            ...the ecosystem where AI lives and executes.
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

/** Parte 2: Stream de Chat IA explicando cómo GLYNNE construye tu operación */
export const DoksPart2ChatScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const f = (frame / Math.max(30, durationInFrames)) * 100;

  return (
    <AbsoluteFill style={{ backgroundColor: "#FFFFFF", overflow: "hidden" }}>
      <DoksTopographyBackdrop />
      <AbsoluteFill>
        <Beat3ChatStream localFrame={Math.max(0, f)} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Parte 3: "El futuro de tu empresa ya está aquí" */
export const DoksPart3FinaleScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const f = (frame / Math.max(30, durationInFrames)) * 80;

  return (
    <AbsoluteFill style={{ backgroundColor: "#FFFFFF", overflow: "hidden" }}>
      <DoksTopographyBackdrop />
      <AbsoluteFill>
        <Beat6Finale localFrame={Math.max(0, f)} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/**
 * 4-beat GLYNNE AI engineering showcase scene with kinetic
 * whip-pans, Ask-AI-to-bar morph, and finale reveal.
 */
export const DoksAiShowcaseScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const safeDuration = Math.max(60, durationInFrames);
  const f = (frame / safeDuration) * DOKS_AI_SHOWCASE_DURATION;

  return (
    <AbsoluteFill style={{ backgroundColor: "#FFFFFF", overflow: "hidden" }}>
      {/* Subtle Light Topography Contour Texture matching the rest of the video */}
      <div style={{ position: "absolute", inset: 0, opacity: 0.38, pointerEvents: "none" }}>
        <Topography
          lightMode
          color="#C4C4CC"
          lineCount={14}
          lineWidth={0.85}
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
        />
      </div>
      {f < 56 && (
        <AbsoluteFill>
          <Beat1Hero localFrame={Math.max(0, f)} />
        </AbsoluteFill>
      )}
      {f >= 48 && f < 146 && (
        <AbsoluteFill>
          <Beat2StackedSearch localFrame={Math.max(0, f - 48)} />
        </AbsoluteFill>
      )}
      {f >= 142 && f < 242 && (
        <AbsoluteFill>
          <Beat3ChatStream localFrame={Math.max(0, f - 142)} />
        </AbsoluteFill>
      )}
      {f >= 236 && (
        <AbsoluteFill>
          <Beat6Finale localFrame={Math.max(0, f - 236)} />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
