import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const EASE = Easing.bezier(0.22, 1, 0.36, 1);

const LOG_LINES = [
  "INICIALIZANDO EL NODO Y EL ENTORNO DEL ENTRENADOR DE IA DE GLYNNE...",
  "Estableciendo un enlace WebSockets seguro con el clúster de GPU H100...",
  "Asignación de búferes de memoria VRAM (matriz NF4 de 4 bits activa)...",
  "Verificación del almacenamiento de la base de datos Supabase Vector y los tokens RLS...",
  "Cargando kernels de Unsloth para adaptadores QLoRA ultrarrápidos...",
  "Modelos base listos: Qwen 2.5, Llama 3.2, Phi 3.5 mini.",
  "Diagnóstico completado al 100%. Entorno listo para la producción.",
];

export const StudioBootScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterOpacity = interpolate(frame, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exitOpacity = interpolate(frame, [136, 150], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const isPhase2 = frame >= 36 && frame < 108;
  const isReady = frame >= 108;

  const progress = interpolate(frame, [0, 112], [0, 100], {
    easing: EASE,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const readySpring = spring({
    frame: frame - 108,
    fps,
    config: { damping: 18, stiffness: 150 },
  });

  const outerRot = frame * 4.2;
  const midRot = -frame * 2.8;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#FFFFFF",
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
        overflow: "hidden",
      }}
    >
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          opacity: enterOpacity * exitOpacity,
        }}
      >
      <div
        style={{
          width: 780,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {/* Orbital GLYNNE Ring */}
        <div
          style={{
            position: "relative",
            width: 148,
            height: 148,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <svg
            width="148"
            height="148"
            viewBox="0 0 148 148"
            style={{ position: "absolute", inset: 0 }}
          >
            <circle
              cx="74"
              cy="74"
              r="68"
              fill="none"
              stroke="rgba(17,17,17,0.10)"
              strokeWidth="1.5"
            />
            <circle
              cx="74"
              cy="74"
              r="48"
              fill="none"
              stroke="rgba(17,17,17,0.14)"
              strokeWidth="1.5"
            />
            <g transform={`rotate(${outerRot} 74 74)`}>
              <path
                d="M 74 6 A 68 68 0 0 1 132 108"
                fill="none"
                stroke="#111111"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </g>
            <g transform={`rotate(${midRot} 74 74)`}>
              <path
                d="M 74 26 A 48 48 0 0 1 120 88"
                fill="none"
                stroke="rgba(17,17,17,0.55)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </g>
          </svg>

          <Img
            src={staticFile("GLYNNE.svg")}
            style={{
              width: 44,
              height: 44,
              objectFit: "contain",
              position: "relative",
            }}
          />
        </div>

        {/* Phase Pill */}
        {!isReady && (
          <div
            style={{
              marginTop: 22,
              padding: "6px 18px",
              borderRadius: 999,
              border: "1px solid #E5E5E5",
              backgroundColor: "#F5F5F5",
              color: "#525252",
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: "0.14em",
            }}
          >
            {isPhase2
              ? "FASE 2 — VERIFICACIÓN DE KERNELS Y CONJUNTOS DE DATOS"
              : "FASE 1 — INICIALIZACIÓN DEL NODO Y LA VRAM"}
          </div>
        )}

        {/* Headline */}
        <div
          style={{
            marginTop: isReady ? 24 : 16,
            fontSize: isReady ? 46 : 44,
            fontWeight: 700,
            color: "#111111",
            letterSpacing: isReady ? "0.04em" : "-0.02em",
            textAlign: "center",
          }}
        >
          {isReady ? "ESTUDIO DE IA GLYNNE" : "Ajuste fino de QLoRA"}
        </div>

        {/* Subtitle */}
        <div
          style={{
            marginTop: 10,
            fontSize: 17,
            color: "#6B7280",
            textAlign: "center",
            lineHeight: 1.45,
            maxWidth: 640,
          }}
        >
          {isReady
            ? "Reentrena y adapta modelos de IA que se ajusten a las necesidades específicas de tu empresa."
            : "Conectando con la infraestructura de inferencia y verificando las credenciales."}
        </div>

        {/* Diagnostic Terminal */}
        <div
          style={{
            marginTop: 28,
            width: "100%",
            backgroundColor: "#F8FAFC",
            border: "1px solid #E5E7EB",
            borderRadius: 16,
            padding: "18px 22px",
            boxSizing: "border-box",
            boxShadow: "0 12px 32px rgba(0,0,0,0.04)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 14,
            }}
          >
            <div style={{ display: "flex", gap: 7 }}>
              <span
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: 999,
                  backgroundColor: "#D4D4D8",
                }}
              />
              <span
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: 999,
                  backgroundColor: "#D4D4D8",
                }}
              />
              <span
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: 999,
                  backgroundColor: "#D4D4D8",
                }}
              />
            </div>
            <div
              style={{
                fontSize: 11,
                fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                color: "#737373",
                letterSpacing: "0.08em",
              }}
            >
              TERMINAL DE DIAGNÓSTICO // V2.4
            </div>
          </div>

          <div
            style={{
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
              fontSize: 13.5,
              lineHeight: 1.65,
              color: "#525252",
              minHeight: 158,
            }}
          >
            {LOG_LINES.map((line, idx) => {
              const showAt = idx * 14;
              if (frame < showAt) return null;
              const isLastVisible =
                idx === LOG_LINES.length - 1 || frame < (idx + 1) * 14;
              return (
                <div
                  key={line}
                  style={{
                    color: isLastVisible ? "#111111" : "#6B7280",
                    fontWeight: isLastVisible ? 600 : 400,
                  }}
                >
                  {line}
                </div>
              );
            })}
          </div>
        </div>

        {/* Progress Bar */}
        <div style={{ width: "100%", marginTop: 22 }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: 11,
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
              color: "#6B7280",
              letterSpacing: "0.08em",
              marginBottom: 8,
            }}
          >
            <span>PROGRESO</span>
            <span>{Math.round(progress)} %</span>
          </div>
          <div
            style={{
              width: "100%",
              height: 3,
              backgroundColor: "#E5E7EB",
              borderRadius: 999,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${progress}%`,
                height: "100%",
                backgroundColor: "#111111",
              }}
            />
          </div>
        </div>

        {/* Verified Session */}
        {isReady && (
          <div
            style={{
              marginTop: 22,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              opacity: readySpring,
              transform: `translateY(${(1 - readySpring) * 10}px)`,
            }}
          >
            <div style={{ fontSize: 13, color: "#6B7280" }}>
              Sesión verificada:{" "}
              <span style={{ color: "#111111", fontWeight: 600 }}>
                ax@glynne.com
              </span>
            </div>
          </div>
        )}
      </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

