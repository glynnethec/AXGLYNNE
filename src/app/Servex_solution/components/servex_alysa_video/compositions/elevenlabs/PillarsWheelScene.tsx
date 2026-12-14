import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const PILLARS = [
  "Infraestructura NVIDIA H100",
  "API Key",
  "Modelos Open-Weights",
  "Motor de Inferencia",
  "Fine-Tuning QLoRA",
  "Soberanía de Datos",
  "Nube Privada Dedicada",
  "Biblioteca de Modelos",
  "Cero Retención de Datos",
  "Agentes Autónomos",
  "Chat IA",
  "Orquestación Multi-Agente",
  "Voz en Tiempo Real",
  "Gobernanza de Modelos",
];

export const PillarsWheelScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const safeDuration = Math.max(60, durationInFrames);
  const f = (frame / safeDuration) * 360;

  const wheelOpacity = interpolate(f, [0, 16, 330, 356], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const smoothScrollEase = Easing.bezier(0.25, 1, 0.5, 1);

  // Recorrido pausado y fluido por los 5 pilares principales:
  // 1) API Key (0..70)
  // 2) Fine-Tuning QLoRA (70..140)
  // 3) Biblioteca de Modelos (140..210)
  // 4) Chat IA (210..276)
  // 5) Voz en Tiempo Real (276..360)
  const activeIndex = interpolate(
    f,
    [0, 68, 90, 138, 160, 208, 230, 274, 296, 332],
    [1, 1, 4, 4, 7, 7, 10, 10, 12, 12],
    {
      easing: smoothScrollEase,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const scrollFogExit = interpolate(f, [328, 358], [0, 1], {
    easing: Easing.bezier(0.18, 1, 0.32, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const rowHeight = 104;
  const currentRounded = Math.min(
    PILLARS.length - 1,
    Math.max(0, Math.round(activeIndex))
  );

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
          opacity: wheelOpacity,
          transform: `translateY(${-scrollFogExit * 260}px)`,
          filter: scrollFogExit > 0 ? `blur(${scrollFogExit * 18}px)` : "none",
        }}
      >
        <div
          style={{
            width: 1580,
            height: 760,
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: "50%",
              transform: "translateY(-50%)",
              height: rowHeight,
              borderBottom: "1.5px solid #C8C8C8",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              zIndex: 10,
              pointerEvents: "none",
            }}
          >
            <svg width="18" height="18" viewBox="0 0 16 16" fill="#111111">
              <path d="M4 3L13 8L4 13V3Z" />
            </svg>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                fontSize: 58,
                fontWeight: 600,
                letterSpacing: "-0.03em",
                color: "#111111",
              }}
            >
              <span>{PILLARS[currentRounded]}</span>
              <svg
                width="34"
                height="34"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#111111"
                strokeWidth="1.8"
              >
                <path d="M12 2L20 6.5V17.5L12 22L4 17.5V6.5L12 2Z" />
                <path d="M12 22V12M20 6.5L12 12L4 6.5" />
              </svg>
            </div>
          </div>

          <div
            style={{
              position: "absolute",
              left: 0,
              top: "50%",
              transform: `translateY(${-activeIndex * rowHeight - rowHeight / 2}px)`,
            }}
          >
            {PILLARS.map((item, idx) => {
              const dist = Math.abs(idx - activeIndex);
              const isSelected = dist < 0.45;
              return (
                <div
                  key={item}
                  style={{
                    height: rowHeight,
                    display: "flex",
                    alignItems: "center",
                    fontSize: 58,
                    fontWeight: 500,
                    letterSpacing: "-0.03em",
                    color: "#B4B4B4",
                    opacity: isSelected ? 0 : Math.max(0.25, 1 - dist * 0.16),
                  }}
                >
                  {item}
                </div>
              );
            })}
          </div>
        </div>
      </AbsoluteFill>

      {/* Mist / Fog exit overlay */}
      {scrollFogExit > 0 && (
        <AbsoluteFill
          style={{
            pointerEvents: "none",
            opacity: scrollFogExit,
            background:
              "radial-gradient(ellipse at 50% 50%, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0.98) 65%, #FFFFFF 100%)",
          }}
        />
      )}
    </AbsoluteFill>
  );
};
