import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { scaleIn, slideUp } from "../animations/primitives";

export interface OutroSceneProps {
  accentColor: string;
}

export const OutroScene: React.FC<OutroSceneProps> = ({ accentColor }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const baseUnit = Math.min(width, height);

  const logoScale = scaleIn(frame, fps, 2, 0.75);
  const textAnim = slideUp(frame, fps, 10, 32);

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
          gap: baseUnit * 0.03,
        }}
      >
        <div
          style={{
            transform: `scale(${logoScale})`,
            width: baseUnit * 0.14,
            height: baseUnit * 0.14,
            borderRadius: baseUnit * 0.035,
            background: `linear-gradient(135deg, ${accentColor}, #6366f1)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: `0 20px 60px ${accentColor}44`,
          }}
        >
          <svg
            width={baseUnit * 0.07}
            height={baseUnit * 0.07}
            viewBox="0 0 24 24"
            fill="none"
            stroke="#ffffff"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polygon points="6 3 20 12 6 21 6 3" />
          </svg>
        </div>

        <div
          style={{
            opacity: textAnim.opacity,
            transform: `translateY(${textAnim.translateY}px)`,
            display: "flex",
            flexDirection: "column",
            gap: baseUnit * 0.012,
          }}
        >
          <h2
            style={{
              margin: 0,
              color: "#f8fafc",
              fontSize: Math.max(30, baseUnit * 0.068),
              fontWeight: 800,
              letterSpacing: "-0.025em",
            }}
          >
            Listo para Renderizar
          </h2>
          <p
            style={{
              margin: 0,
              color: "#94a3b8",
              fontSize: Math.max(16, baseUnit * 0.028),
            }}
          >
            Next.js + Remotion + GSAP + Three.js + FFmpeg
          </p>
        </div>
      </div>
    </AbsoluteFill>
  );
};

