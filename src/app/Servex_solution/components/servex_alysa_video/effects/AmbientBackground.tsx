import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

export interface AmbientBackgroundProps {
  accentColor?: string;
  secondaryColor?: string;
}

export const AmbientBackground: React.FC<AmbientBackgroundProps> = ({
  accentColor = "#38bdf8",
  secondaryColor = "#818cf8",
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const progress = frame / Math.max(1, durationInFrames);
  const orb1X = interpolate(progress, [0, 1], [18, 78]);
  const orb1Y = interpolate(progress, [0, 1], [22, 68]);
  const orb2X = interpolate(progress, [0, 1], [82, 24]);
  const orb2Y = interpolate(progress, [0, 1], [75, 28]);
  const gridOpacity = interpolate(Math.sin(frame * 0.05), [-1, 1], [0.06, 0.14]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#06080f",
        overflow: "hidden",
      }}
    >
      {/* Orbes de luz animados */}
      <div
        style={{
          position: "absolute",
          left: `${orb1X}%`,
          top: `${orb1Y}%`,
          width: "55%",
          height: "55%",
          transform: "translate(-50%, -50%)",
          borderRadius: "9999px",
          background: `radial-gradient(circle, ${accentColor}38 0%, transparent 70%)`,
          filter: "blur(60px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: `${orb2X}%`,
          top: `${orb2Y}%`,
          width: "50%",
          height: "50%",
          transform: "translate(-50%, -50%)",
          borderRadius: "9999px",
          background: `radial-gradient(circle, ${secondaryColor}33 0%, transparent 70%)`,
          filter: "blur(70px)",
        }}
      />

      {/* Grilla técnica sutil */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: gridOpacity,
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
    </AbsoluteFill>
  );
};

