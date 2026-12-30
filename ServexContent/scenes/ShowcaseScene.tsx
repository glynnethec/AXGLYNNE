import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { scaleIn, slideUp } from "../animations/primitives";

export interface ShowcaseSceneProps {
  accentColor: string;
}

const CAPABILITIES = [
  { label: "Remotion Frame Engine", metric: 98, color: "#38bdf8" },
  { label: "Motion & GSAP Timelines", metric: 92, color: "#818cf8" },
  { label: "Three.js & R3F 3D Core", metric: 88, color: "#34d399" },
  { label: "FFmpeg + Mediabunny", metric: 95, color: "#f472b6" },
];

export const ShowcaseScene: React.FC<ShowcaseSceneProps> = ({ accentColor }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const baseUnit = Math.min(width, height);

  const headerAnim = slideUp(frame, fps, 0, 40);
  const ringRotation = interpolate(frame, [0, 120], [0, 360]);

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
          width: "100%",
          maxWidth: baseUnit * 1.15,
          display: "flex",
          flexDirection: "column",
          gap: baseUnit * 0.04,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            opacity: headerAnim.opacity,
            transform: `translateY(${headerAnim.translateY}px)`,
          }}
        >
          <div>
            <div
              style={{
                color: accentColor,
                fontSize: Math.max(12, baseUnit * 0.02),
                fontWeight: 700,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
              }}
            >
              Arquitectura Modular
            </div>
            <h2
              style={{
                margin: `${baseUnit * 0.008}px 0 0`,
                color: "#f8fafc",
                fontSize: Math.max(28, baseUnit * 0.056),
                fontWeight: 700,
                letterSpacing: "-0.02em",
              }}
            >
              Gráficos Vectoriales y Sincronización
            </h2>
          </div>

          {/* Elemento gráfico vectorial animado */}
          <svg
            width={baseUnit * 0.13}
            height={baseUnit * 0.13}
            viewBox="0 0 100 100"
            style={{ flexShrink: 0 }}
          >
            <circle
              cx="50"
              cy="50"
              r="42"
              fill="none"
              stroke="rgba(148,163,184,0.2)"
              strokeWidth="6"
            />
            <circle
              cx="50"
              cy="50"
              r="42"
              fill="none"
              stroke={accentColor}
              strokeWidth="6"
              strokeDasharray="160 110"
              strokeLinecap="round"
              transform={`rotate(${ringRotation} 50 50)`}
            />
            <polygon
              points="43,35 66,50 43,65"
              fill="#f8fafc"
            />
          </svg>
        </div>

        {/* Barras animadas por frame */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: baseUnit * 0.024,
          }}
        >
          {CAPABILITIES.map((item, idx) => {
            const delay = 8 + idx * 7;
            const cardScale = scaleIn(frame, fps, delay, 0.94);
            const barProgress = interpolate(
              frame,
              [delay + 4, delay + 36],
              [0, item.metric],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            );

            return (
              <div
                key={item.label}
                style={{
                  transform: `scale(${cardScale})`,
                  backgroundColor: "rgba(15, 23, 42, 0.72)",
                  border: "1px solid rgba(148, 163, 184, 0.18)",
                  borderRadius: baseUnit * 0.02,
                  padding: `${baseUnit * 0.022}px ${baseUnit * 0.03}px`,
                  display: "flex",
                  flexDirection: "column",
                  gap: baseUnit * 0.012,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    color: "#e2e8f0",
                    fontSize: Math.max(15, baseUnit * 0.026),
                    fontWeight: 600,
                  }}
                >
                  <span>{item.label}</span>
                  <span style={{ color: item.color }}>
                    {Math.round(barProgress)}%
                  </span>
                </div>
                <div
                  style={{
                    width: "100%",
                    height: Math.max(8, baseUnit * 0.014),
                    borderRadius: 9999,
                    backgroundColor: "rgba(148, 163, 184, 0.14)",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${barProgress}%`,
                      height: "100%",
                      borderRadius: 9999,
                      background: `linear-gradient(90deg, ${item.color}, #f8fafc)`,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

