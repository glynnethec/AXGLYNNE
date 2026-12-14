import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import type { SceneType } from "../schema";
import { GLYNNE_SUBTITLE_TRACKS } from "./glynneScript";

/**
 * Renderiza subtítulos editoriales sincronizados con cada escena a partir
 * de `GLYNNE_SUBTITLE_TRACKS`, escalando automáticamente a `durationInFrames`.
 */
export const SubtitleOverlay: React.FC<{
  sceneType: SceneType;
}> = ({ sceneType }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const track = GLYNNE_SUBTITLE_TRACKS[sceneType];
  if (!track || track.cues.length === 0) return null;

  const safeDuration = Math.max(15, durationInFrames);
  const f = (frame / safeDuration) * track.baseDuration;

  const activeCue = track.cues.find((cue) => f >= cue.from && f <= cue.to);
  if (!activeCue) return null;

  const fadeFrames = Math.min(8, Math.max(2, (activeCue.to - activeCue.from) / 4));
  const opacity = interpolate(
    f,
    [
      activeCue.from,
      activeCue.from + fadeFrames,
      activeCue.to - fadeFrames,
      activeCue.to,
    ],
    [0, 1, 1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const translateY = interpolate(
    f,
    [activeCue.from, activeCue.from + fadeFrames],
    [8, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        justifyContent: "flex-end",
        alignItems: "center",
        paddingBottom: 48,
        zIndex: 50,
      }}
    >
      <div
        style={{
          opacity,
          transform: `translateY(${translateY}px)`,
          maxWidth: 1280,
          padding: "14px 28px",
          borderRadius: 14,
          backgroundColor: "rgba(17, 17, 17, 0.86)",
          backdropFilter: "blur(10px)",
          border: "1px solid rgba(255, 255, 255, 0.12)",
          boxShadow: "0 12px 32px rgba(0, 0, 0, 0.16)",
          color: "#FFFFFF",
          fontSize: 28,
          fontWeight: 500,
          lineHeight: 1.35,
          letterSpacing: "-0.01em",
          textAlign: "center",
          fontFamily: "Inter, system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
        }}
      >
        {activeCue.text}
      </div>
    </AbsoluteFill>
  );
};
