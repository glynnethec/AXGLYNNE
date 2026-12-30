import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { scaleIn, slideUp } from "../animations/primitives";

export interface IntroSceneProps {
  title: string;
  subtitle: string;
  accentColor: string;
}

export const IntroScene: React.FC<IntroSceneProps> = ({
  title,
  subtitle,
  accentColor,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  const baseUnit = Math.min(width, height);
  const badgeScale = scaleIn(frame, fps, 4, 0.7);
  const titleAnim = slideUp(frame, fps, 10, 56);
  const subtitleAnim = slideUp(frame, fps, 20, 36);
  const lineWidth = interpolate(frame, [16, 48], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        padding: baseUnit * 0.08,
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          maxWidth: "85%",
          gap: baseUnit * 0.028,
        }}
      >
        <div
          style={{
            transform: `scale(${badgeScale})`,
            padding: `${baseUnit * 0.01}px ${baseUnit * 0.026}px`,
            borderRadius: 9999,
            border: `1px solid ${accentColor}66`,
            backgroundColor: `${accentColor}1a`,
            color: accentColor,
            fontSize: Math.max(14, baseUnit * 0.022),
            fontWeight: 600,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
          }}
        >
          Programmatic Video Engine
        </div>

        <h1
          style={{
            margin: 0,
            opacity: titleAnim.opacity,
            transform: `translateY(${titleAnim.translateY}px)`,
            color: "#f8fafc",
            fontSize: Math.max(36, baseUnit * 0.088),
            fontWeight: 800,
            lineHeight: 1.06,
            letterSpacing: "-0.03em",
          }}
        >
          {title}
        </h1>

        <div
          style={{
            width: `${lineWidth}%`,
            maxWidth: baseUnit * 0.36,
            height: 3,
            borderRadius: 9999,
            background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)`,
          }}
        />

        <p
          style={{
            margin: 0,
            opacity: subtitleAnim.opacity,
            transform: `translateY(${subtitleAnim.translateY}px)`,
            color: "#94a3b8",
            fontSize: Math.max(18, baseUnit * 0.032),
            fontWeight: 400,
            lineHeight: 1.4,
            maxWidth: baseUnit * 0.9,
          }}
        >
          {subtitle}
        </p>
      </div>
    </AbsoluteFill>
  );
};

