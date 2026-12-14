import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  Sequence,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { SURFACE_BG } from "./shared";
import { StudioBootScene } from "./StudioBootScene";
import Topography from "../../effects/Topography";
import { StreamingTypedText } from "../../animations/typing";
import { SfxCue } from "../../audio/SfxCue";

const EASE = Easing.bezier(0.22, 1, 0.36, 1);

const SYSTEM_PROMPT_TEXT =
  "Eres el especialista IA de nuestra empresa. Respondes con precisión técnica usando nuestra base documental, tono corporativo y reglas de negocio...";

const FIRST_MESSAGE_TEXT =
  "25 pares Q&A generados desde tus PDFs, TXT y Markdown listos para entrenar.";

const VOICE_LIST = [
  { name: "Qwen 2.5 (0.5B Instruct)", lang: "500 MB VRAM · Ultra Fast", color: "#FDBA74" },
  { name: "Qwen 2.5 (1.5B Instruct)", lang: "1.2 GB VRAM · Balanced", color: "#4ADE80" },
  { name: "Llama 3.2 (1B Instruct)", lang: "900 MB VRAM · Meta Open", color: "#93C5FD" },
  { name: "Phi 3.5 Mini Instruct", lang: "2.1 GB VRAM · Microsoft", color: "#A3E635" },
  { name: "Qwen 2.5 (7B Instruct)", lang: "4.8 GB VRAM · QLoRA 4-bit", color: "#2DD4BF" },
  { name: "Hermes 3 Llama (8B)", lang: "5.2 GB VRAM · Reasoning", color: "#C4B5FD" },
];

const PIPELINE_NODES = [
  { id: "transcription", label: "Datos (.pdf / .md)", x: 310, y: 500 },
  { id: "turn-taking", label: "Personalidad", x: 495, y: 535 },
  { id: "llm", label: "Dataset Groq", x: 680, y: 560 },
  { id: "knowledge", label: "Base 4-bit NF4", x: 865, y: 565 },
  { id: "tts", label: "Adaptador LoRA", x: 1050, y: 550 },
  { id: "testing", label: "Modal GPU", x: 1235, y: 530 },
  { id: "phone", label: "AX Voice", x: 1435, y: 410 },
  { id: "website", label: "API / CRM", x: 1435, y: 635 },
] as const;

const IridescentOrb: React.FC<{ size?: number; grey?: boolean }> = ({
  size = 58,
  grey = false,
}) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: 999,
      background: grey
        ? "conic-gradient(from 40deg, #E5E7EB, #9CA3AF, #F3F4F6, #6B7280, #D1D5DB, #E5E7EB)"
        : "conic-gradient(from 30deg, #60A5FA, #F472B6, #A78BFA, #38BDF8, #C084FC, #60A5FA)",
      boxShadow: grey
        ? "0 4px 12px rgba(0,0,0,0.12), inset 0 2px 6px rgba(255,255,255,0.65)"
        : "0 6px 20px rgba(139,92,246,0.32), inset 0 2px 8px rgba(255,255,255,0.7)",
      position: "relative",
      overflow: "hidden",
      flexShrink: 0,
    }}
  >
    <div
      style={{
        position: "absolute",
        inset: 0,
        background:
          "radial-gradient(circle at 32% 28%, rgba(255,255,255,0.72), transparent 56%)",
      }}
    />
  </div>
);

const GradientCard: React.FC<{
  children: React.ReactNode;
  glowOpacity?: number;
  style?: React.CSSProperties;
}> = ({ children, style }) => (
  <div
    style={{
      position: "relative",
      borderRadius: 0,
      border: "1.5px solid #111111",
      backgroundColor: "#FFFFFF",
      boxShadow: "0 28px 70px rgba(0, 0, 0, 0.12)",
      padding: "28px 32px",
      boxSizing: "border-box",
      ...style,
    }}
  >
    {children}
  </div>
);

const NodeIcon: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    case "transcription":
      return (
        <svg width="38" height="38" viewBox="0 0 24 24" fill="none">
          <path
            d="M14 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7l-5-5Z"
            fill="#111111"
          />
          <circle cx="9" cy="15" r="4.5" fill="#F3F4F6" />
          <rect x="7.5" y="11.5" width="3" height="5" rx="1.5" fill="#111111" />
          <path
            d="M6.2 14.5a2.8 2.8 0 0 0 5.6 0M9 17.5v1.8"
            stroke="#111111"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );
    case "turn-taking":
      return (
        <svg width="38" height="38" viewBox="0 0 24 24" fill="#111111">
          <circle cx="8" cy="8" r="3" />
          <path d="M3 17c0-2.8 2.2-4.5 5-4.5s5 1.7 5 4.5H3Z" />
          <circle cx="15" cy="7" r="2.2" />
          <path
            d="M16 12v6m0-6-1.8 1.8M16 12l1.8 1.8M20 18v-6m0 6-1.8-1.8M20 18l1.8-1.8"
            stroke="#111111"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      );
    case "llm":
      return (
        <svg width="38" height="38" viewBox="0 0 24 24" fill="#111111">
          <path d="M11 3c.5 4.5 2.5 6.5 7 7-4.5.5-6.5 2.5-7 7-.5-4.5-2.5-6.5-7-7 4.5-.5 6.5-2.5 7-7Z" />
          <path d="M18.5 2c.25 1.8 1 2.55 2.8 2.8-1.8.25-2.55 1-2.8 2.8-.25-1.8-1-2.55-2.8-2.8 1.8-.25 2.55-1 2.8-2.8Z" />
        </svg>
      );
    case "knowledge":
      return (
        <svg width="38" height="38" viewBox="0 0 24 24" fill="#111111">
          <rect x="4" y="4" width="4" height="16" rx="1" />
          <rect x="9.5" y="4" width="4" height="16" rx="1" />
          <path d="M15 5.2 18.8 4.2 22 18.8 18.2 19.8 15 5.2Z" />
        </svg>
      );
    case "tts":
      return (
        <svg width="38" height="38" viewBox="0 0 24 24" fill="none">
          <path
            d="M13 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-6-6Z"
            fill="#111111"
          />
          <circle cx="9.5" cy="15.5" r="4.5" fill="#F3F4F6" />
          <path d="M7.5 14.3h1.6l2.2-1.8v6l-2.2-1.8H7.5v-2.4Z" fill="#111111" />
        </svg>
      );
    case "testing":
      return (
        <svg width="38" height="38" viewBox="0 0 24 24" fill="none">
          <rect x="3" y="4" width="18" height="16" rx="3" fill="#111111" />
          <path
            d="m7 9 1.3 1.3L10.5 8M7 14.5l1.3 1.3 2.2-2.3M13 9.5h4.5M13 15h4.5"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "phone":
      return (
        <svg width="36" height="36" viewBox="0 0 24 24" fill="#111111">
          <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1.1-.2 1.2.4 2.5.6 3.8.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.6.6 3.8.1.4 0 .8-.3 1.1l-2.2 1.9Z" />
        </svg>
      );
    default:
      return (
        <svg
          width="36"
          height="36"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#111111"
          strokeWidth="1.8"
        >
          <circle cx="12" cy="12" r="9" />
          <ellipse cx="12" cy="12" rx="4" ry="9" />
          <path d="M3.5 9h17M3.5 15h17" />
        </svg>
      );
  }
};

const AxPlatformChatPhase: React.FC<{
  frame: number;
  opacity: number;
  scrollY: number;
}> = ({ frame, opacity, scrollY }) => {
  const { fps } = useVideoConfig();

  const q1 = "¿Cómo me ayuda AX a dominar la plataforma?";
  const q2 = "¿Qué herramientas clave incluye AXGLYNNE?";
  const q3 = "¿Podemos ver cómo funciona cada herramienta paso a paso?";

  const turns = [
    { q: q1, start: 294, endType: 340, send: 352, cursorStart: 336, cursorArrive: 347 },
    { q: q2, start: 480, endType: 526, send: 538, cursorStart: 522, cursorArrive: 533 },
    { q: q3, start: 662, endType: 708, send: 720, cursorStart: 704, cursorArrive: 715 },
  ];

  const activeTurn = turns.find((t) => frame >= t.start - 6 && frame < t.send);
  const hasText = Boolean(activeTurn && frame >= activeTurn.start);
  const isInputFocused = Boolean(activeTurn);
  const placeholderOpacity = activeTurn
    ? interpolate(frame, [activeTurn.start - 5, activeTurn.start], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
    : 1;

  const showUser1 = frame >= 352;
  const isThinking1 = frame >= 354 && frame < 372;
  const showAx1 = frame >= 372;

  const showUser2 = frame >= 538;
  const isThinking2 = frame >= 540 && frame < 556;
  const showAx2 = frame >= 556;

  const showUser3 = frame >= 720;
  const isThinking3 = frame >= 722 && frame < 738;
  const showAx3 = frame >= 738;

  const isAnyThinking = isThinking1 || isThinking2 || isThinking3;

  // El input inicia centrado (como pantalla de bienvenida) y baja al fondo al enviar la 1ra pregunta
  const inputDockProgress = interpolate(frame, [352, 372], [0, 1], {
    easing: EASE,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const inputBottom = interpolate(inputDockProgress, [0, 1], [460, 24]);
  const heroOpacity = 1 - inputDockProgress;

  // Curva suave de zoom hacia cada respuesta de la IA y regreso a vista normal
  const zoomCurve = (inStart: number, inEnd: number, outStart: number, outEnd: number) =>
    interpolate(frame, [inStart, inEnd, outStart, outEnd], [0, 1, 1, 0], {
      easing: EASE,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  const z1 = zoomCurve(372, 390, 458, 478);
  const z2 = zoomCurve(556, 574, 640, 660);
  const z3 = zoomCurve(738, 756, 806, 824);

  const focusProgress = Math.max(z1, z2, z3);
  const focusedIndex = z1 >= z2 && z1 >= z3 ? 1 : z2 >= z3 ? 2 : 3;

  // Background subtle grid pulse during thinking states
  const gridPulse = isAnyThinking
    ? 0.4 + 0.6 * Math.abs(Math.sin(frame * 0.28))
    : 0;

  // Cursor navigation and click on Send button (at X=1403, Y=1013)
  const cursorTurn = turns.find((t) => frame >= t.cursorStart && frame <= t.send + 6);
  const showCursor = Boolean(cursorTurn);

  const cursorX = cursorTurn
    ? interpolate(frame, [cursorTurn.cursorStart, cursorTurn.cursorArrive], [1220, 1463], {
      easing: EASE,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
    : 1463;

  const isFirstTurnCursor = cursorTurn?.send === 352;
  const cursorTargetY = isFirstTurnCursor ? 588 : 1027;
  const cursorStartY = isFirstTurnCursor ? 470 : 860;

  const cursorY = cursorTurn
    ? interpolate(frame, [cursorTurn.cursorStart, cursorTurn.cursorArrive], [cursorStartY, cursorTargetY], {
      easing: EASE,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
    : cursorTargetY;

  const isClickingSend = turns.some((t) => frame >= t.send - 4 && frame <= t.send);
  const cursorScale = isClickingSend ? 0.82 : 1;

  const renderUserBubble = (text: string, sendFrame: number) => {
    const bubbleSpring = spring({
      frame: frame - sendFrame,
      fps,
      config: { damping: 16, stiffness: 180 },
    });
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          opacity: interpolate(frame, [sendFrame, sendFrame + 8], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          transform: `translateY(${(1 - bubbleSpring) * 10}px)`,
        }}
      >
        <div
          style={{
            backgroundColor: "#111111",
            color: "#FFFFFF",
            padding: "10px 18px",
            borderRadius: 16,
            fontSize: 16,
            fontWeight: 500,
            boxShadow: "0 4px 14px rgba(0,0,0,0.08)",
          }}
        >
          {text}
        </div>
      </div>
    );
  };

  // Render thinking wave dots
  const renderThinkingDots = () => (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 6,
        padding: "6px 0",
      }}
    >
      {[0, 1, 2].map((i) => {
        const wave = Math.sin(frame * 0.38 - i * 0.85);
        const dotY = interpolate(wave, [-1, 1], [-3, 3]);
        const dotAlpha = interpolate(wave, [-1, 1], [0.35, 1]);
        return (
          <span
            key={i}
            style={{
              width: 7,
              height: 7,
              borderRadius: 999,
              backgroundColor: "#111111",
              transform: `translateY(${dotY}px)`,
              opacity: dotAlpha,
              display: "inline-block",
            }}
          />
        );
      })}
    </div>
  );

  return (
    <AbsoluteFill
      style={{
        opacity,
        backgroundColor: "#FFFFFF",
        backgroundImage:
          "linear-gradient(to right, rgba(0,0,0,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.035) 1px, transparent 1px)",
        backgroundSize: "96px 96px",
      }}
    >
      {/* Vista completa del chat (se desvanece cuando el mensaje de la IA toma el centro) */}
      <AbsoluteFill
        style={{
          opacity: 1 - focusProgress,
          transform: `scale(${1 - focusProgress * 0.05})`,
          pointerEvents: "none",
        }}
      >
        {/* Subtle thinking grid tiles like the platform */}
        {gridPulse > 0.05 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              pointerEvents: "none",
              opacity: gridPulse,
            }}
          >
            <div
              style={{
                position: "absolute",
                left: 960,
                top: 288,
                width: 96,
                height: 96,
                backgroundColor: "rgba(17,17,17,0.04)",
              }}
            />
            <div
              style={{
                position: "absolute",
                left: 1056,
                top: 384,
                width: 96,
                height: 96,
                backgroundColor: "rgba(17,17,17,0.055)",
              }}
            />
            <div
              style={{
                position: "absolute",
                left: 1152,
                top: 384,
                width: 96,
                height: 96,
                backgroundColor: "rgba(17,17,17,0.035)",
              }}
            />
          </div>
        )}

        {/* Top-left sidebar toggle icon */}
        <div
          style={{
            position: "absolute",
            top: 28,
            left: 28,
            width: 34,
            height: 34,
            borderRadius: 9,
            backgroundColor: "#FFFFFF",
            border: "1px solid #E5E7EB",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
            zIndex: 10,
          }}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#111111"
            strokeWidth="2"
          >
            <rect x="3" y="3" width="18" height="18" rx="3" />
            <line x1="9" y1="3" x2="9" y2="21" />
          </svg>
        </div>

        {/* Conversation Thread (Full height utilization) */}
        <div
          style={{
            position: "absolute",
            top: 28,
            left: 0,
            right: 0,
            bottom: 148,
            overflow: "hidden",
            display: "flex",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: 1080,
              transform: `translateY(${scrollY}px)`,
              display: "flex",
              flexDirection: "column",
              gap: 14,
            }}
          >
            {/* Header pill: Active Model session (aparece cuando el input baja al chat) */}
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                marginBottom: 4,
                opacity: inputDockProgress,
              }}
            >
              <div
                style={{
                  padding: "5px 16px",
                  borderRadius: 999,
                  backgroundColor: "#F3F4F6",
                  border: "1px solid #E5E7EB",
                  color: "#6B7280",
                  fontSize: 12,
                  fontWeight: 600,
                  letterSpacing: "0.06em",
                  fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                }}
              >
                AXGLYNNE CORE // ECOSISTEMA IA PARA DESARROLLADORES
              </div>
            </div>

            {/* User message 1 */}
            {showUser1 && renderUserBubble(q1, 352)}

            {/* Thinking dots 1 */}
            {isThinking1 && renderThinkingDots()}

            {/* AX reply 1: Chat IA + AX Conversation para entender a fondo las herramientas */}
            {showAx1 && (
              <div
                style={{
                  fontSize: 16,
                  lineHeight: 1.5,
                  color: "#111111",
                  maxWidth: 940,
                  display: "flex",
                  flexDirection: "column",
                  gap: 6,
                }}
              >
                <div
                  style={{
                    opacity: interpolate(frame, [372, 384], [0, 1], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    }),
                  }}
                >
                  Con <strong>Chat IA y AX Conversation</strong> entiendes a fondo
                  cada herramienta desde el primer minuto:
                </div>
                <div
                  style={{
                    paddingLeft: 12,
                    opacity: interpolate(frame, [386, 402], [0, 1], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    }),
                  }}
                >
                  • Te guía por texto o <strong>voz en tiempo real</strong> para
                  configurar, integrar y sacarle el máximo provecho a todo el
                  ecosistema.
                </div>
              </div>
            )}

            {/* User message 2 */}
            {showUser2 && renderUserBubble(q2, 538)}

            {/* Thinking dots 2 */}
            {isThinking2 && renderThinkingDots()}

            {/* AX reply 2: Herramientas del panel (API, Biblioteca de Modelos, QLoRA) */}
            {showAx2 && (
              <div
                style={{
                  fontSize: 16,
                  lineHeight: 1.5,
                  color: "#111111",
                  maxWidth: 940,
                  display: "flex",
                  flexDirection: "column",
                  gap: 6,
                }}
              >
                <div
                  style={{
                    opacity: interpolate(frame, [556, 568], [0, 1], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    }),
                  }}
                >
                  Tienes todo en un solo entorno listo para construir con IA:
                </div>
                <div
                  style={{
                    paddingLeft: 12,
                    opacity: interpolate(frame, [570, 586], [0, 1], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    }),
                  }}
                >
                  • <strong>API Gateway unificado</strong>,{" "}
                  <strong>Biblioteca de Modelos abiertos</strong> (Llama, Qwen,
                  DeepSeek) y <strong>Fine-Tuning QLoRA</strong> para entrenar
                  modelos propios.
                </div>
              </div>
            )}

            {/* User message 3 */}
            {showUser3 && renderUserBubble(q3, 720)}

            {/* Thinking dots 3 */}
            {isThinking3 && renderThinkingDots()}

            {/* AX reply 3: Puente comercial hacia el recorrido herramienta por herramienta */}
            {showAx3 && (
              <div
                style={{
                  fontSize: 16,
                  lineHeight: 1.5,
                  color: "#111111",
                  maxWidth: 940,
                  opacity: interpolate(frame, [738, 754], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                }}
              >
                ¡Claro! Recorramos <strong>cada herramienta una por una</strong> en
                acción, empezando por el <strong>API Gateway</strong> para conectar
                tu primera clave en segundos.
              </div>
            )}
          </div>
        </div>

        {/* Pantalla inicial centrada: Título + chips de sugerencia antes de la 1ra consulta */}
        {heroOpacity > 0.01 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: heroOpacity,
              pointerEvents: "none",
            }}
          >
            <div
              style={{
                position: "absolute",
                bottom: 590,
                left: 0,
                right: 0,
                textAlign: "center",
                fontSize: 44,
                fontWeight: 600,
                letterSpacing: "-0.025em",
                color: "#111111",
              }}
            >
              ¿Cómo puede AX ayudarte hoy?
            </div>

            <div
              style={{
                position: "absolute",
                bottom: 356,
                left: 0,
                right: 0,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 10,
              }}
            >
              <div style={{ display: "flex", gap: 10 }}>
                {[
                  "¿Qué es GLYNNE y cómo funciona?",
                  "Enséñame a usar las herramientas del panel.",
                ].map((chip) => (
                  <div
                    key={chip}
                    style={{
                      padding: "8px 16px",
                      borderRadius: 999,
                      backgroundColor: "#F9FAFB",
                      border: "1px solid #E5E7EB",
                      fontSize: 13.5,
                      color: "#374151",
                      fontWeight: 500,
                    }}
                  >
                    {chip}
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", gap: 10 }}>
                {[
                  "¿Cómo puedo obtener una clave API gratuita para un modelo de IA?",
                  "¿Cómo entreno mi propio modelo (QLoRA)?",
                ].map((chip) => (
                  <div
                    key={chip}
                    style={{
                      padding: "8px 16px",
                      borderRadius: 999,
                      backgroundColor: "#F9FAFB",
                      border: "1px solid #E5E7EB",
                      fontSize: 13.5,
                      color: "#374151",
                      fontWeight: 500,
                    }}
                  >
                    {chip}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Input Box (inicia centrado y baja al fondo al enviar el 1er mensaje) */}
        <div
          style={{
            position: "absolute",
            bottom: inputBottom,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: 1080,
              backgroundColor: "#FFFFFF",
              border: isInputFocused
                ? "1.5px solid #111111"
                : "1.5px solid #E5E7EB",
              borderRadius: 20,
              padding: "14px 20px 12px",
              boxShadow: isInputFocused
                ? "0 14px 36px rgba(0,0,0,0.08), 0 0 0 1px rgba(17,17,17,0.12)"
                : "0 12px 32px rgba(0,0,0,0.05)",
              boxSizing: "border-box",
              transition: "border-color 0.15s, box-shadow 0.15s",
            }}
          >
            {/* Text Area with Smooth Streaming & Active Caret */}
            <div
              style={{
                position: "relative",
                minHeight: 34,
                fontSize: 17,
                fontWeight: 400,
                display: "flex",
                alignItems: "center",
              }}
            >
              {activeTurn ? (
                <div
                  style={{
                    width: "100%",
                    color: "#111111",
                    letterSpacing: "-0.005em",
                  }}
                >
                  <StreamingTypedText
                    text={activeTurn.q}
                    frame={frame}
                    startFrame={activeTurn.start}
                    endFrame={activeTurn.endType}
                    showCaret
                    caretWidth={2.2}
                    caretHeight={20}
                    revealFrames={8}
                  />
                </div>
              ) : null}
              {placeholderOpacity > 0.01 && (
                <span
                  style={{
                    position: activeTurn ? "absolute" : "relative",
                    left: activeTurn ? 8 : 0,
                    color: "#9CA3AF",
                    opacity: placeholderOpacity,
                    pointerEvents: "none",
                  }}
                >
                  Pregunte sobre GLYNNE, nuestra metodología o cómo utilizar las
                  herramientas del panel...
                </span>
              )}
            </div>

            {/* Bottom Bar: Attachments, AX Voice badge & Send Button */}
            <div
              style={{
                marginTop: 18,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#6B7280"
                  strokeWidth="1.8"
                >
                  <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />
                </svg>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "5px 12px 5px 7px",
                    borderRadius: 999,
                    border: "1px solid #E5E7EB",
                    backgroundColor: "#F9FAFB",
                    fontSize: 13,
                    fontWeight: 500,
                    color: "#4B5563",
                  }}
                >
                  <span
                    style={{
                      width: 14,
                      height: 14,
                      borderRadius: 999,
                      backgroundColor: "#111111",
                      display: "inline-block",
                    }}
                  />
                  <span>Voz AX</span>
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#6B7280"
                  strokeWidth="1.8"
                >
                  <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
                  <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                  <line x1="12" y1="19" x2="12" y2="23" />
                </svg>

                {/* Send Button */}
                <div
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: 999,
                    backgroundColor: hasText ? "#111111" : "#E5E7EB",
                    color: hasText ? "#FFFFFF" : "#9CA3AF",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 16,
                    fontWeight: 700,
                    transform: `scale(${isClickingSend ? 0.86 : 1})`,
                    boxShadow: hasText
                      ? "0 4px 12px rgba(0,0,0,0.15)"
                      : "none",
                    transition: "background-color 0.15s, transform 0.1s",
                  }}
                >
                  ↑
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Mouse Cursor */}
        {showCursor && (
          <div
            style={{
              position: "absolute",
              left: cursorX,
              top: cursorY,
              transform: `scale(${cursorScale})`,
              pointerEvents: "none",
              zIndex: 40,
            }}
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="#111111"
              stroke="#FFFFFF"
              strokeWidth="1.2"
            >
              <polygon points="4,2 4,20 9,15 14,22 17,20 12,13 19,13" />
            </svg>
          </div>
        )}
      </AbsoluteFill>

      {/* Mensaje de la IA protagonista solo en el centro de la pantalla (estilo Biblioteca de Modelos) */}
      {focusProgress > 0.01 && (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            pointerEvents: "none",
            opacity: focusProgress,
            transform: `scale(${0.86 + focusProgress * 0.14})`,
          }}
        >
          <div
            style={{
              width: 1120,
              backgroundColor: "#FFFFFF",
              border: "1.5px solid #111111",
              padding: "46px 56px",
              boxShadow: "0 28px 80px rgba(0,0,0,0.08)",
            }}
          >
            <div
              style={{
                fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: "0.14em",
                color: "#71717A",
                marginBottom: 18,
                paddingBottom: 14,
                borderBottom: "1px solid #E4E4E7",
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <span>{"/// AXGLYNNE CORE · RESPUESTA EN VIVO"}</span>
              <span>{`0${focusedIndex} / 03`}</span>
            </div>

            {focusedIndex === 1 && (
              <div
                style={{
                  fontSize: 32,
                  lineHeight: 1.45,
                  color: "#111111",
                  display: "flex",
                  flexDirection: "column",
                  gap: 16,
                }}
              >
                <div>
                  Con <strong>Chat IA y AX Conversation</strong> entiendes a
                  fondo cada herramienta desde el primer minuto:
                </div>
                <div style={{ color: "#3F3F46", fontSize: 28 }}>
                  • Te guía por texto o <strong>voz en tiempo real</strong> para
                  configurar, integrar y sacarle el máximo provecho a todo el
                  ecosistema.
                </div>
              </div>
            )}

            {focusedIndex === 2 && (
              <div
                style={{
                  fontSize: 32,
                  lineHeight: 1.45,
                  color: "#111111",
                  display: "flex",
                  flexDirection: "column",
                  gap: 16,
                }}
              >
                <div>
                  Tienes todo en un solo entorno listo para construir con IA:
                </div>
                <div style={{ color: "#3F3F46", fontSize: 28 }}>
                  • <strong>API Gateway unificado</strong>,{" "}
                  <strong>Biblioteca de Modelos abiertos</strong> (Llama, Qwen,
                  DeepSeek) y <strong>Fine-Tuning QLoRA</strong> para entrenar
                  modelos propios.
                </div>
              </div>
            )}

            {focusedIndex === 3 && (
              <div
                style={{
                  fontSize: 32,
                  lineHeight: 1.45,
                  color: "#111111",
                }}
              >
                ¡Claro! Recorramos <strong>cada herramienta una por una</strong>{" "}
                en acción, empezando por el <strong>API Gateway</strong> para
                conectar tu primera clave en segundos.
              </div>
            )}
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

interface GovernanceNodeSpec {
  id: string;
  title: string;
  subtitle: string;
  phase: string;
  col: number;
  x: number;
  y: number;
  visual: "spinner" | "bars" | "cancel" | "chart";
  estado: string;
  dueno: string;
  metrico: string;
}

const GOV_CARD_W = 440;
const GOV_CARD_H = 265;

const GOVERNANCE_NODES: GovernanceNodeSpec[] = [
  {
    id: "biblioteca",
    title: "BIBLIOTECA DE MODELOS",
    subtitle: "Selección de modelo base abierto (Qwen 2.5, Llama 3.2, Phi 3.5).",
    phase: "PASO 1",
    col: 0,
    x: 110,
    y: 180,
    visual: "spinner",
    estado: "Activo",
    dueno: "Catálogo Open",
    metrico: "4-Bit NF4 Base",
  },
  {
    id: "datos",
    title: "DATA & PERSONALIDAD",
    subtitle: "Documentos corporativos, tono fijo y reglas MCP no actualizables.",
    phase: "PASO 1",
    col: 0,
    x: 110,
    y: 605,
    visual: "bars",
    estado: "Indexado",
    dueno: "Groq + Vector",
    metrico: "Dataset Sintético",
  },
  {
    id: "finetuning",
    title: "FINE-TUNING QLORA",
    subtitle: "Ajuste de pesos matemáticos con adaptadores LoRA en Modal GPU.",
    phase: "PASO 2",
    col: 1,
    x: 740,
    y: 392,
    visual: "bars",
    estado: "Optimizando",
    dueno: "Unsloth + Modal",
    metrico: "Ahorro GPU -75%",
  },
  {
    id: "adaptador",
    title: "ADAPTADOR PROPIO",
    subtitle: "Pesos entrenados ligeros listos para inferencia de baja latencia.",
    phase: "RESULTADO",
    col: 2,
    x: 1370,
    y: 180,
    visual: "spinner",
    estado: "Validado",
    dueno: "Sistema AX",
    metrico: "LoRA r=16 (4-bit)",
  },
  {
    id: "despliegue",
    title: "API REST & AGENTE MCP",
    subtitle: "Conexión directa con tu CRM, ERP o chat corporativo AX.",
    phase: "DESPLIEGUE",
    col: 2,
    x: 1370,
    y: 605,
    visual: "chart",
    estado: "Producción",
    dueno: "Sistema AX",
    metrico: "Endpoint Activo",
  },
];

interface GovernanceEdgeSpec {
  from: string;
  to: string;
  label?: string;
  labelT?: number;
  col: number;
}

const GOVERNANCE_EDGES: GovernanceEdgeSpec[] = [
  { from: "biblioteca", to: "finetuning", label: "Modelo Base", labelT: 0.48, col: 0 },
  { from: "datos", to: "finetuning", label: "Dataset + MCP", labelT: 0.48, col: 0 },
  { from: "finetuning", to: "adaptador", label: "Pesos LoRA", labelT: 0.52, col: 1 },
  { from: "finetuning", to: "despliegue", label: "Despliegue", labelT: 0.52, col: 1 },
];

const AxGovernanceFlowPhase: React.FC<{
  frame: number;
  opacity: number;
  ringCollapse: number;
}> = ({ frame, opacity, ringCollapse }) => {
  const { fps, width, height } = useVideoConfig();
  const isVertical = height > width;
  const localFrame = Math.max(0, frame - 832);
  const dashOffset = -localFrame * 1.4;
  const spinnerAngle = localFrame * 4.5;
  const barFillCount = Math.round(
    interpolate(localFrame, [15, 75], [4, 10], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const chartDraw = interpolate(localFrame, [48, 96], [0, 1], {
    easing: EASE,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Circular orbit & Ecosystem Showcase (Claude -> Ollama -> MCP in LM Studio)
  const orbitSpin = Math.max(0, localFrame - 94) * 0.032;
  const orbitFadeOut = interpolate(localFrame, [132, 165], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 1) Claude (localFrame 124..188) - grows continuously as cards fade out
  const claudeScale = interpolate(localFrame, [124, 188], [0.78, 1.18], {
    easing: EASE,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const claudeOpacity = interpolate(
    localFrame,
    [124, 140, 174, 188],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // 2) Ollama (localFrame 184..248) - grows continuously
  const ollamaScale = interpolate(localFrame, [184, 248], [0.78, 1.18], {
    easing: EASE,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ollamaOpacity = interpolate(
    localFrame,
    [184, 200, 234, 248],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // 3) MCP in LM Studio (localFrame 244..315) - grows continuously
  const lmScale = interpolate(localFrame, [244, 315], [0.82, 1.15], {
    easing: EASE,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const lmOpacity = interpolate(
    localFrame,
    [244, 260, 300, 315],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const nodeMap = new Map(GOVERNANCE_NODES.map((n) => [n.id, n]));

  return (
    <AbsoluteFill
      style={{
        opacity,
        backgroundColor: "#FFFFFF",
        fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
      }}
    >
      {/* Topography Background (same as Scene 1) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "#FFFFFF",
          overflow: "hidden",
          pointerEvents: "none",
        }}
      >
        <div style={{ width: "100%", height: "100%", opacity: 0.56 }}>
          <Topography
            lightMode
            color="#8E8E98"
            lineCount={18}
            lineWidth={1.15}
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

      {/* Pipeline + Circular Orbit Container (responsive scaled on 900x1600) */}
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            width: 1920,
            height: 1080,
            position: "relative",
            transform: isVertical ? "scale(0.46)" : "none",
            transformOrigin: "center center",
          }}
        >
          {/* Animated Bezier Dashed Connectors */}
          <svg
            width="1920"
            height="1080"
            style={{
              position: "absolute",
              inset: 0,
              pointerEvents: "none",
              opacity: 1 - ringCollapse * 0.85,
            }}
          >
            {GOVERNANCE_EDGES.map((edge, idx) => {
              const fromNode = nodeMap.get(edge.from)!;
              const toNode = nodeMap.get(edge.to)!;
              const x1 = fromNode.x + GOV_CARD_W;
              const y1 = fromNode.y + GOV_CARD_H / 2;
              const x2 = toNode.x;
              const y2 = toNode.y + GOV_CARD_H / 2;
              const cx = (x1 + x2) / 2;
              const d = `M ${x1} ${y1} C ${cx} ${y1}, ${cx} ${y2}, ${x2} ${y2}`;

              const edgeReveal = interpolate(
                localFrame,
                [12 + edge.col * 12, 26 + edge.col * 12],
                [0, 1],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
              );

              return (
                <path
                  key={`${edge.from}-${edge.to}-${idx}`}
                  d={d}
                  fill="none"
                  stroke="#1F2937"
                  strokeWidth="1.8"
                  strokeDasharray="7 7"
                  strokeDashoffset={dashOffset}
                  opacity={edgeReveal * 0.78}
                />
              );
            })}
          </svg>

          {/* Black Pill Badges on Edges */}
          {GOVERNANCE_EDGES.map((edge, idx) => {
            if (!edge.label) return null;
            const fromNode = nodeMap.get(edge.from)!;
            const toNode = nodeMap.get(edge.to)!;
            const x1 = fromNode.x + GOV_CARD_W;
            const y1 = fromNode.y + GOV_CARD_H / 2;
            const x2 = toNode.x;
            const y2 = toNode.y + GOV_CARD_H / 2;
            const t = edge.labelT ?? 0.5;
            const bx = x1 + (x2 - x1) * t;
            const by = y1 + (y2 - y1) * t;

            const badgeReveal = interpolate(
              localFrame,
              [16 + edge.col * 12, 28 + edge.col * 12],
              [0, 1],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            );

            return (
              <div
                key={`badge-${idx}`}
                style={{
                  position: "absolute",
                  left: bx,
                  top: by,
                  transform: `translate(-50%, -50%) scale(${0.85 + badgeReveal * 0.15})`,
                  backgroundColor: "#111111",
                  color: "#FFFFFF",
                  fontSize: 11.5,
                  fontWeight: 600,
                  padding: "3px 9px",
                  borderRadius: 4,
                  opacity: badgeReveal * (1 - ringCollapse),
                  boxShadow: "0 4px 10px rgba(0,0,0,0.12)",
                  zIndex: 5,
                }}
              >
                {edge.label}
              </div>
            );
          })}

          {/* Circular Orbit Ring behind rotating cards */}
          {ringCollapse > 0.05 && (
            <svg
              width="1920"
              height="1080"
              style={{
                position: "absolute",
                inset: 0,
                pointerEvents: "none",
                opacity: ringCollapse * orbitFadeOut,
              }}
            >
              <circle
                cx="960"
                cy="540"
                r="310"
                fill="none"
                stroke="#111111"
                strokeWidth="1.8"
                strokeDasharray="8 8"
                strokeDashoffset={dashOffset}
                opacity={0.35}
              />
              <circle
                cx="960"
                cy="540"
                r="235"
                fill="none"
                stroke="#9CA3AF"
                strokeWidth="1.2"
                opacity={0.3}
              />
            </svg>
          )}

          {/* 5 Technical Governance Cards -> Circular Orbit */}
          {GOVERNANCE_NODES.map((node, i) => {
            const reveal = interpolate(
              localFrame,
              [node.col * 12, 16 + node.col * 12],
              [0, 1],
              { easing: EASE, extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            );
            const angle = (i / GOVERNANCE_NODES.length) * Math.PI * 2 - Math.PI / 2 + orbitSpin;
            const orbitCenterX = 960 + Math.cos(angle) * 310;
            const orbitCenterY = 540 + Math.sin(angle) * 310;
            const orbitX = orbitCenterX - GOV_CARD_W / 2;
            const orbitY = orbitCenterY - GOV_CARD_H / 2;

            const posX = interpolate(ringCollapse, [0, 1], [node.x, orbitX]);
            const posY = interpolate(ringCollapse, [0, 1], [node.y, orbitY]);
            const cardScale = (0.92 + reveal * 0.08) * (1 - ringCollapse * 0.42);

            return (
              <div
                key={node.id}
                style={{
                  position: "absolute",
                  left: posX,
                  top: posY,
                  width: GOV_CARD_W,
                  height: GOV_CARD_H,
                  backgroundColor: "#FFFFFF",
                  border: "1px solid #E5E7EB",
                  borderRadius: 8 + ringCollapse * 10,
                  padding: "18px 20px",
                  boxSizing: "border-box",
                  boxShadow: "0 10px 28px rgba(0,0,0,0.06)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  opacity: reveal * orbitFadeOut,
                  transform: `scale(${cardScale})`,
                }}
              >
                {/* Card Header */}
                <div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <span
                      style={{
                        fontSize: 16,
                        fontWeight: 700,
                        color: "#111111",
                        letterSpacing: "0.02em",
                      }}
                    >
                      {node.title}
                    </span>
                    <span
                      style={{
                        fontSize: 12,
                        fontWeight: 600,
                        color: "#4B5563",
                        letterSpacing: "0.06em",
                      }}
                    >
                      {node.phase}
                    </span>
                  </div>
                  <div
                    style={{
                      marginTop: 6,
                      fontSize: 13.5,
                      lineHeight: 1.4,
                      color: "#4B5563",
                      fontFamily: "system-ui, -apple-system, sans-serif",
                    }}
                  >
                    {node.subtitle}
                  </div>
                </div>

                {/* Card Center Visual */}
                <div style={{ margin: "6px 0" }}>
                  {node.visual === "spinner" && (
                    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                      <svg
                        width="34"
                        height="34"
                        viewBox="0 0 36 36"
                        style={{ transform: `rotate(${spinnerAngle}deg)` }}
                      >
                        {Array.from({ length: 12 }).map((_, seg) => {
                          const angle = (seg * 30 * Math.PI) / 180;
                          const x1 = 18 + Math.cos(angle) * 9;
                          const y1 = 18 + Math.sin(angle) * 9;
                          const x2 = 18 + Math.cos(angle) * 15;
                          const y2 = 18 + Math.sin(angle) * 15;
                          return (
                            <line
                              key={seg}
                              x1={x1}
                              y1={y1}
                              x2={x2}
                              y2={y2}
                              stroke="#111111"
                              strokeWidth="2.2"
                              strokeLinecap="round"
                              opacity={0.25 + (seg / 12) * 0.75}
                            />
                          );
                        })}
                      </svg>
                      <div>
                        <div
                          style={{
                            fontSize: 13,
                            fontWeight: 700,
                            color: "#111111",
                          }}
                        >
                          68.4%
                        </div>
                        <div
                          style={{
                            fontSize: 10.5,
                            color: "#6B7280",
                            letterSpacing: "0.08em",
                          }}
                        >
                          OPERATIVO
                        </div>
                      </div>
                    </div>
                  )}

                  {node.visual === "bars" && (
                    <div>
                      <div style={{ display: "flex", gap: 3 }}>
                        {Array.from({ length: 18 }).map((_, b) => (
                          <div
                            key={b}
                            style={{
                              flex: 1,
                              height: 15,
                              backgroundColor:
                                b < barFillCount ? "#111111" : "#E5E7EB",
                              borderRadius: 1,
                            }}
                          />
                        ))}
                      </div>
                      <div
                        style={{
                          marginTop: 5,
                          display: "flex",
                          justifyContent: "space-between",
                          fontSize: 10,
                          color: "#6B7280",
                          letterSpacing: "0.05em",
                        }}
                      >
                        <span>
                          {node.id === "finetuning"
                            ? "GPU MODAL -75%"
                            : "DATASET INDEXADO"}
                        </span>
                        <span>
                          {node.id === "finetuning"
                            ? `QLoRA ${Math.round((barFillCount / 18) * 100)}%`
                            : "LISTO 100%"}
                        </span>
                      </div>
                    </div>
                  )}

                  {node.visual === "cancel" && (
                    <div style={{ textAlign: "center", padding: "4px 0" }}>
                      <div
                        style={{
                          fontSize: 11.5,
                          fontWeight: 700,
                          color: "#111111",
                          letterSpacing: "0.08em",
                        }}
                      >
                        CANCELAR
                      </div>
                      <div
                        style={{
                          marginTop: 3,
                          fontSize: 10.5,
                          color: "#6B7280",
                          letterSpacing: "0.06em",
                        }}
                      >
                        CERRAR VENTANA
                      </div>
                    </div>
                  )}

                  {node.visual === "chart" && (
                    <svg width="100%" height="36" viewBox="0 0 330 36">
                      <polygon
                        points="0,34 0,28 70,22 145,25 215,12 275,16 330,6 330,34"
                        fill="rgba(17,17,17,0.08)"
                        opacity={chartDraw}
                      />
                      <polyline
                        points="0,28 70,22 145,25 215,12 275,16 330,6"
                        fill="none"
                        stroke="#111111"
                        strokeWidth="2"
                        strokeDasharray="360"
                        strokeDashoffset={360 * (1 - chartDraw)}
                      />
                    </svg>
                  )}
                </div>

                {/* Card Footer Metadata */}
                <div
                  style={{
                    borderTop: "1px solid #F3F4F6",
                    paddingTop: 8,
                    display: "flex",
                    flexDirection: "column",
                    gap: 3,
                    fontSize: 10.5,
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ color: "#9CA3AF" }}>ESTADO</span>
                    <span style={{ color: "#111111", fontWeight: 600 }}>
                      {node.estado}
                    </span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ color: "#9CA3AF" }}>DUEÑO</span>
                    <span style={{ color: "#111111", fontWeight: 600 }}>
                      {node.dueno}
                    </span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ color: "#9CA3AF" }}>MÉTRICO</span>
                    <span style={{ color: "#111111", fontWeight: 600 }}>
                      {node.metrico}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>

      {/* 1) Claude SVG Reveal in Center (before Ollama) */}
      {localFrame >= 124 && localFrame <= 190 && (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            opacity: claudeOpacity,
            transform: `scale(${claudeScale})`,
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 18,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
              <svg width="108" height="108" viewBox="0 0 120 120" fill="none">
                <g fill="#D97757">
                  <rect x="55" y="10" width="10" height="38" rx="5" transform="rotate(0 60 60)" />
                  <rect x="55" y="10" width="10" height="36" rx="5" transform="rotate(33 60 60)" />
                  <rect x="55" y="10" width="10" height="38" rx="5" transform="rotate(66 60 60)" />
                  <rect x="55" y="10" width="10" height="36" rx="5" transform="rotate(98 60 60)" />
                  <rect x="55" y="10" width="10" height="38" rx="5" transform="rotate(132 60 60)" />
                  <rect x="55" y="10" width="10" height="36" rx="5" transform="rotate(165 60 60)" />
                  <rect x="55" y="10" width="10" height="38" rx="5" transform="rotate(198 60 60)" />
                  <rect x="55" y="10" width="10" height="36" rx="5" transform="rotate(231 60 60)" />
                  <rect x="55" y="10" width="10" height="38" rx="5" transform="rotate(264 60 60)" />
                  <rect x="55" y="10" width="10" height="36" rx="5" transform="rotate(297 60 60)" />
                  <rect x="55" y="10" width="10" height="36" rx="5" transform="rotate(329 60 60)" />
                  <circle cx="60" cy="60" r="14" />
                </g>
              </svg>
              <span
                style={{
                  fontSize: 78,
                  fontWeight: 500,
                  color: "#111111",
                  fontFamily: "Georgia, 'Times New Roman', serif",
                  letterSpacing: "-0.02em",
                }}
              >
                Claude
              </span>
            </div>
            <div
              style={{
                fontSize: 17,
                color: "#4B5563",
                fontFamily: "system-ui, -apple-system, sans-serif",
                fontWeight: 500,
              }}
            >
              Conecta tus modelos y herramientas vía MCP
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* 2) Ollama Local AI SVG Reveal in Center (Transparent / No Background) */}
      {localFrame >= 184 && localFrame <= 250 && (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            opacity: ollamaOpacity,
            transform: `scale(${ollamaScale})`,
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 6,
            }}
          >
            {/* Transparent Ollama Llama Vector Logo */}
            <svg width="210" height="162" viewBox="50 10 140 162" fill="none">
              <path
                d="M84 56 C78 30, 88 18, 98 22 C106 25, 107 40, 104 48"
                stroke="#111111"
                strokeWidth="7.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M90 48 C87 35, 92 28, 97 30"
                stroke="#111111"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <path
                d="M156 56 C162 30, 152 18, 142 22 C134 25, 133 40, 136 48"
                stroke="#111111"
                strokeWidth="7.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M150 48 C153 35, 148 28, 143 30"
                stroke="#111111"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <path
                d="M101 50 C106 38, 134 38, 139 50"
                stroke="#111111"
                strokeWidth="7.5"
                strokeLinecap="round"
              />
              <path
                d="M101 50 C85 48, 72 60, 74 74 C70 84, 72 96, 80 104 C74 114, 74 126, 80 134 C76 144, 76 154, 79 162"
                stroke="#111111"
                strokeWidth="7.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M139 50 C155 48, 168 60, 166 74 C170 84, 168 96, 160 104 C166 114, 166 126, 160 134 C164 144, 164 154, 161 162"
                stroke="#111111"
                strokeWidth="7.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="96" cy="84" r="5.5" fill="#111111" />
              <circle cx="144" cy="84" r="5.5" fill="#111111" />
              <ellipse
                cx="120"
                cy="97"
                rx="20"
                ry="14.5"
                stroke="#111111"
                strokeWidth="6.5"
              />
              <path
                d="M115 93 C117 96, 120 97, 120 97 C120 97, 123 96, 125 93"
                stroke="#111111"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <line
                x1="120"
                y1="97"
                x2="120"
                y2="103"
                stroke="#111111"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
            </svg>

            <div
              style={{
                fontSize: 64,
                fontWeight: 800,
                color: "#111111",
                letterSpacing: "-0.025em",
                lineHeight: 1,
                fontFamily: "system-ui, -apple-system, sans-serif",
              }}
            >
              Ollama
            </div>
            <div
              style={{
                marginTop: 8,
                fontSize: 19,
                color: "#111111",
                fontFamily: "system-ui, -apple-system, sans-serif",
                fontWeight: 600,
                letterSpacing: "0.42em",
                paddingLeft: "0.42em",
              }}
            >
              LOCAL AI
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* 3) LM Studio SVG + Info Cards */}
      {localFrame >= 244 && (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            opacity: lmOpacity,
            transform: `scale(${lmScale})`,
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 22,
            }}
          >
            {/* LM Studio Horizontal Logo (Icon + Wordmark) */}
            <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
              <svg width="112" height="112" viewBox="0 0 120 120" fill="none">
                <defs>
                  <linearGradient id="lmGradScene" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#60A5FA" />
                    <stop offset="45%" stopColor="#6366F1" />
                    <stop offset="100%" stopColor="#5B21B6" />
                  </linearGradient>
                </defs>
                <rect x="8" y="8" width="104" height="104" rx="24" fill="url(#lmGradScene)" />
                <rect x="24" y="24" width="44" height="8" rx="4" fill="#FFFFFF" />
                <rect x="54" y="24" width="24" height="8" rx="4" fill="rgba(255,255,255,0.4)" />
                <rect x="40" y="36" width="42" height="8" rx="4" fill="#FFFFFF" />
                <rect x="70" y="36" width="22" height="8" rx="4" fill="rgba(255,255,255,0.4)" />
                <rect x="34" y="48" width="40" height="8" rx="4" fill="#FFFFFF" />
                <rect x="64" y="48" width="20" height="8" rx="4" fill="rgba(255,255,255,0.4)" />
                <rect x="20" y="60" width="46" height="8" rx="4" fill="#FFFFFF" />
                <rect x="56" y="60" width="22" height="8" rx="4" fill="rgba(255,255,255,0.4)" />
                <rect x="32" y="72" width="44" height="8" rx="4" fill="#FFFFFF" />
                <rect x="64" y="72" width="24" height="8" rx="4" fill="rgba(255,255,255,0.4)" />
                <rect x="50" y="84" width="34" height="8" rx="4" fill="#FFFFFF" />
                <rect x="74" y="84" width="22" height="8" rx="4" fill="rgba(255,255,255,0.4)" />
              </svg>
              <span
                style={{
                  fontSize: 66,
                  fontWeight: 700,
                  color: "#111111",
                  letterSpacing: "-0.025em",
                  fontFamily: "system-ui, -apple-system, sans-serif",
                }}
              >
                LM Studio
              </span>
            </div>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

const ConversationalAIPostBoot: React.FC<{
  mode?: "all" | "builder" | "chat" | "governance";
  frameOffset?: number;
}> = ({ mode = "all", frameOffset = 0 }) => {
  const frame = useCurrentFrame() + frameOffset;
  const { fps, width, height } = useVideoConfig();
  const isVertical = height > width;

  // Phase 2: Step-by-step Interactive QLoRA Studio (55..286)
  const builderOpacity = interpolate(
    frame,
    [55, 68, 274, 286],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const step1Opacity = interpolate(
    frame,
    [55, 68, 122, 132],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const step2Opacity = interpolate(
    frame,
    [128, 140, 220, 230],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const step3Opacity = interpolate(
    frame,
    [226, 236, 276, 286],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const selectedModelIdx = frame >= 92 ? 1 : 0;
  const dataTabIdx = frame >= 198 ? 2 : frame >= 164 ? 1 : 0;

  const cursorOpacity = interpolate(
    frame,
    [68, 76, 206, 218],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const cursorX = interpolate(
    frame,
    [70, 90, 130, 162, 196],
    [1380, 1007, 1180, 1129, 1458],
    { easing: EASE, extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const cursorY = interpolate(
    frame,
    [70, 90, 130, 162, 196],
    [620, 473, 520, 438, 434],
    { easing: EASE, extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const cursorClickScale =
    (frame >= 89 && frame <= 95) ||
      (frame >= 161 && frame <= 167) ||
      (frame >= 195 && frame <= 201)
      ? 0.82
      : 1;

  // Phase 3: Chat Conversation (282..838)
  const chatOpacity = interpolate(
    frame,
    [282, 298, 822, 838],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const chatScrollY = 0;

  // Phase 4: Pipeline -> Circular Orbit -> Claude -> Ollama -> LM Studio (832..1147)
  const pipeOpacity = interpolate(
    frame,
    [832, 846, 1133, 1147],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const fanOut = interpolate(frame, [852, 892], [0, 1], {
    easing: EASE,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ringCollapse = interpolate(frame, [926, 968], [0, 1], {
    easing: EASE,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: mode === "all" ? "transparent" : SURFACE_BG,
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
        overflow: "hidden",
      }}
    >

      {/* Efectos de sonido sutiles en transiciones y clics clave */}
      {(mode === "all" || mode === "builder") && (
        <>
          <SfxCue type="click" from={91 - frameOffset} volume={0.22} />
          <SfxCue type="whoosh" from={128 - frameOffset} volume={0.18} />
          <SfxCue type="click" from={163 - frameOffset} volume={0.22} />
          <SfxCue type="click" from={197 - frameOffset} volume={0.22} />
          <SfxCue type="whoosh" from={226 - frameOffset} volume={0.18} />
          <SfxCue type="success" from={256 - frameOffset} volume={0.22} />
        </>
      )}
      {(mode === "all" || mode === "chat") && (
        <>
          <SfxCue type="click" from={350 - frameOffset} volume={0.2} />
          <SfxCue type="whoosh" from={372 - frameOffset} volume={0.18} />
          <SfxCue type="click" from={536 - frameOffset} volume={0.2} />
          <SfxCue type="whoosh" from={556 - frameOffset} volume={0.18} />
          <SfxCue type="click" from={718 - frameOffset} volume={0.2} />
          <SfxCue type="whoosh" from={738 - frameOffset} volume={0.18} />
        </>
      )}
      {(mode === "all" || mode === "governance") && (
        <>
          <SfxCue type="pop" from={958 - frameOffset} volume={0.2} />
          <SfxCue type="pop" from={1018 - frameOffset} volume={0.2} />
          <SfxCue type="whoosh" from={1078 - frameOffset} volume={0.2} />
        </>
      )}

      {/* PHASE 2: Build, test, and deploy. */}
      {(mode === "all" || mode === "builder") && frame >= 55 && frame <= 290 && (
        <AbsoluteFill style={{ opacity: builderOpacity }}>
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundColor: "#FFFFFF",
              overflow: "hidden",
              pointerEvents: "none",
            }}
          >
            <div style={{ width: "100%", height: "100%", opacity: 0.45 }}>
              <Topography
                lightMode
                color="#8E8E98"
                lineCount={18}
                lineWidth={1.15}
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

          {/* Left Kinetic Headline (estilo API Gateway / Biblioteca de Modelos) */}
          <div
            style={{
              position: "absolute",
              left: isVertical ? 40 : 115,
              right: isVertical ? 40 : undefined,
              top: isVertical ? 110 : 300,
            }}
          >
            <div
              style={{
                fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                fontSize: isVertical ? 13 : 12,
                fontWeight: 700,
                letterSpacing: "0.14em",
                color: "#71717A",
                marginBottom: isVertical ? 12 : 16,
              }}
            >
              {"/// GLYNNE QLORA STUDIO · PIPELINE"}
            </div>
            <div
              style={{
                fontSize: isVertical ? 54 : 78,
                fontWeight: 800,
                lineHeight: 1.05,
                letterSpacing: "-0.03em",
                display: isVertical ? "flex" : "block",
                flexWrap: isVertical ? "wrap" : undefined,
                gap: isVertical ? "6px 14px" : undefined,
              }}
            >
              {["Entrena,", "ajusta,", "y", "despliega."].map((word, idx) => {
                const start = 62 + idx * 14;
                const active = interpolate(frame, [start, start + 14], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                });
                return (
                  <div
                    key={word}
                    style={{
                      color: active > 0.5 ? "#111111" : "#A1A1AA",
                      opacity: 0.35 + active * 0.65,
                      transform: `translateY(${(1 - active) * 10}px)`,
                    }}
                  >
                    {word}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Interactive QLoRA Cards */}
          <div
            style={{
              position: "absolute",
              left: isVertical ? 40 : 600,
              right: isVertical ? 40 : 110,
              top: isVertical ? 320 : 0,
              bottom: isVertical ? 60 : 0,
              display: "flex",
              alignItems: "center",
              overflow: "hidden",
            }}
          >
            {/* Step-by-Step Interactive Panels (one at a time) */}
            <div
              style={{
                position: "relative",
                width: "100%",
                height: 760,
                display: "flex",
                alignItems: "center",
              }}
            >
              {/* STEP 1: 01 // ARQUITECTURA BASE */}
              {frame < 134 && (
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    right: 0,
                    opacity: step1Opacity,
                    transform: `scale(${0.96 + step1Opacity * 0.04})`,
                  }}
                >
                  <GradientCard style={{ width: isVertical ? 820 : 1060 }}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        paddingBottom: 16,
                        borderBottom: "1px dashed #D4D4D8",
                      }}
                    >
                      <div
                        style={{
                          fontSize: 16,
                          fontWeight: 800,
                          fontFamily:
                            "ui-monospace, SFMono-Regular, Menlo, monospace",
                          color: "#111111",
                          letterSpacing: "0.08em",
                        }}
                      >
                        {"/// PASO 01 // ARQUITECTURA BASE"}
                      </div>
                      <div
                        style={{
                          backgroundColor: "#111111",
                          color: "#FFFFFF",
                          padding: "5px 12px",
                          fontSize: 12,
                          fontWeight: 800,
                          letterSpacing: "0.08em",
                          fontFamily:
                            "ui-monospace, SFMono-Regular, Menlo, monospace",
                        }}
                      >
                        [ QLoRA 4-BIT NF4 ]
                      </div>
                    </div>

                    {/* Model Selector Tabs */}
                    <div
                      style={{
                        marginTop: 18,
                        display: "grid",
                        gridTemplateColumns: isVertical ? "repeat(2, 1fr)" : "repeat(4, 1fr)",
                        gap: 8,
                        backgroundColor: "#F4F4F5",
                        border: "1px solid #E4E4E7",
                        padding: 6,
                      }}
                    >
                      {["Qwen 0.5B", "Qwen 1.5B", "Llama 1B", "Phi 3.5"].map(
                        (tab, idx) => {
                          const isActive = idx === selectedModelIdx;
                          const isTabClicking =
                            idx === 1 && frame >= 89 && frame <= 95;
                          return (
                            <div
                              key={tab}
                              style={{
                                textAlign: "center",
                                padding: "11px 14px",
                                fontSize: 15,
                                fontWeight: isActive ? 800 : 600,
                                letterSpacing: "0.04em",
                                fontFamily:
                                  "ui-monospace, SFMono-Regular, Menlo, monospace",
                                backgroundColor: isActive
                                  ? "#111111"
                                  : "#FFFFFF",
                                border: isActive
                                  ? "1px solid #111111"
                                  : "1px solid #E4E4E7",
                                color: isActive ? "#FFFFFF" : "#52525B",
                                transform: isTabClicking
                                  ? "scale(0.95)"
                                  : "scale(1)",
                              }}
                            >
                              {tab}
                            </div>
                          );
                        }
                      )}
                    </div>

                    {/* Active Model Details */}
                    <div
                      style={{
                        marginTop: 18,
                        backgroundColor: "#FAFAFA",
                        border: "1px solid #E4E4E7",
                        padding: "24px 26px",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 12,
                          }}
                        >
                          <span
                            style={{
                              fontSize: 25,
                              fontWeight: 800,
                              letterSpacing: "-0.02em",
                              color: "#111111",
                            }}
                          >
                            {selectedModelIdx === 1
                              ? "Qwen 2.5 (1.5B Instruct)"
                              : "Qwen 2.5 (0.5B Instruct)"}
                          </span>
                          <span
                            style={{
                              border: "1px solid #111111",
                              backgroundColor: "#FFFFFF",
                              padding: "4px 10px",
                              fontSize: 11,
                              fontWeight: 800,
                              letterSpacing: "0.08em",
                              fontFamily:
                                "ui-monospace, SFMono-Regular, Menlo, monospace",
                              color: "#111111",
                            }}
                          >
                            [ ACTIVO ]
                          </span>
                        </div>
                        <span
                          style={{
                            backgroundColor: "#F4F4F5",
                            border: "1px solid #D4D4D8",
                            padding: "5px 14px",
                            fontSize: 12.5,
                            fontWeight: 700,
                            letterSpacing: "0.06em",
                            fontFamily:
                              "ui-monospace, SFMono-Regular, Menlo, monospace",
                            color: "#111111",
                          }}
                        >
                          {selectedModelIdx === 1 ? "BALANCED PRO" : "ULTRA FAST"}
                        </span>
                      </div>
                      <div
                        style={{
                          marginTop: 12,
                          fontSize: 17,
                          lineHeight: 1.5,
                          color: "#52525B",
                        }}
                      >
                        {selectedModelIdx === 1
                          ? "Mayor capacidad de razonamiento manteniendo baja latencia en producción."
                          : "Ideal para pruebas rápidas, respuestas concisas y agentes de baja latencia."}
                      </div>
                      <div
                        style={{
                          marginTop: 18,
                          paddingTop: 14,
                          borderTop: "1px dashed #D4D4D8",
                          fontSize: 13.5,
                          fontFamily:
                            "ui-monospace, SFMono-Regular, Menlo, monospace",
                          color: "#52525B",
                          letterSpacing: "0.04em",
                        }}
                      >
                        {selectedModelIdx === 1
                          ? "PROVEEDOR // Alibaba Cloud / Unsloth · VRAM: 1.2 GB · LoRA r=16"
                          : "PROVEEDOR // Alibaba Cloud / Unsloth · VRAM: 500 MB · LoRA r=16"}
                      </div>
                    </div>
                  </GradientCard>
                </div>
              )}

              {/* STEP 2: 02 // ESTUDIO DE DATOS & GROQ */}
              {frame >= 126 && frame < 232 && (
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    right: 0,
                    opacity: step2Opacity,
                    transform: `scale(${0.96 + step2Opacity * 0.04})`,
                  }}
                >
                  <GradientCard style={{ width: isVertical ? 820 : 1060 }}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        paddingBottom: 16,
                        borderBottom: "1px dashed #D4D4D8",
                      }}
                    >
                      <div
                        style={{
                          fontSize: 16,
                          fontWeight: 800,
                          fontFamily:
                            "ui-monospace, SFMono-Regular, Menlo, monospace",
                          color: "#111111",
                          letterSpacing: "0.08em",
                        }}
                      >
                        {"/// PASO 02 // ESTUDIO DE DATOS & GROQ"}
                      </div>
                      <div
                        style={{
                          fontSize: 12,
                          fontWeight: 700,
                          letterSpacing: "0.08em",
                          fontFamily:
                            "ui-monospace, SFMono-Regular, Menlo, monospace",
                          color: "#52525B",
                        }}
                      >
                        [ 16 EJEMPLOS CARGADOS ]
                      </div>
                    </div>

                    {/* Data Tabs */}
                    <div
                      style={{
                        marginTop: 16,
                        display: "grid",
                        gridTemplateColumns: "repeat(3, 1fr)",
                        gap: 8,
                        backgroundColor: "#F4F4F5",
                        border: "1px solid #E4E4E7",
                        padding: 6,
                      }}
                    >
                      {["PERSONALIDAD", "CONOCIMIENTO", "BUFFER (16)"].map(
                        (tab, idx) => {
                          const isActive = idx === dataTabIdx;
                          const isTabClicking =
                            (idx === 1 && frame >= 161 && frame <= 167) ||
                            (idx === 2 && frame >= 195 && frame <= 201);
                          return (
                            <div
                              key={tab}
                              style={{
                                textAlign: "center",
                                padding: "10px 12px",
                                fontSize: 13.5,
                                fontWeight: isActive ? 800 : 600,
                                letterSpacing: "0.06em",
                                fontFamily:
                                  "ui-monospace, SFMono-Regular, Menlo, monospace",
                                backgroundColor: isActive
                                  ? "#111111"
                                  : "#FFFFFF",
                                border: isActive
                                  ? "1px solid #111111"
                                  : "1px solid #E4E4E7",
                                color: isActive ? "#FFFFFF" : "#52525B",
                                transform: isTabClicking
                                  ? "scale(0.95)"
                                  : "scale(1)",
                              }}
                            >
                              {tab}
                            </div>
                          );
                        }
                      )}
                    </div>

                    {dataTabIdx === 0 && (
                      <>
                        {/* Templates */}
                        <div
                          style={{
                            marginTop: 16,
                            display: "flex",
                            alignItems: "center",
                            gap: 10,
                            fontSize: 12,
                            fontFamily:
                              "ui-monospace, SFMono-Regular, Menlo, monospace",
                            letterSpacing: "0.06em",
                            color: "#71717A",
                          }}
                        >
                          <span style={{ fontWeight: 700 }}>{"PLANTILLA //"}</span>
                          {[
                            "Valentina (Senior)",
                            "Soporte Técnico",
                            "Ventas & ROI",
                          ].map((tpl, idx) => (
                            <span
                              key={tpl}
                              style={{
                                padding: "5px 12px",
                                border:
                                  idx === 0
                                    ? "1px solid #111111"
                                    : "1px solid #D4D4D8",
                                backgroundColor:
                                  idx === 0 ? "#111111" : "#FFFFFF",
                                color: idx === 0 ? "#FFFFFF" : "#3F3F46",
                                fontWeight: 700,
                              }}
                            >
                              {tpl}
                            </span>
                          ))}
                        </div>

                        {/* Personality & Company Data Textarea */}
                        <div
                          style={{
                            marginTop: 14,
                            backgroundColor: "#FAFAFA",
                            border: "1.5px solid #111111",
                            padding: "20px 24px",
                            fontSize: 19,
                            lineHeight: 1.5,
                            color: "#111111",
                            minHeight: 112,
                          }}
                        >
                          <StreamingTypedText
                            text={SYSTEM_PROMPT_TEXT}
                            frame={frame}
                            startFrame={134}
                            endFrame={160}
                            showCaret={frame >= 134 && frame <= 165}
                            caretWidth={2.2}
                            caretHeight={20}
                            revealFrames={7}
                          />
                        </div>

                        <div
                          style={{
                            marginTop: 14,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                          }}
                        >
                          <span
                            style={{
                              padding: "9px 16px",
                              border: "1px solid #D4D4D8",
                              backgroundColor: "#FAFAFA",
                              fontFamily:
                                "ui-monospace, SFMono-Regular, Menlo, monospace",
                              fontSize: 12.5,
                              fontWeight: 700,
                              letterSpacing: "0.04em",
                              color: "#3F3F46",
                            }}
                          >
                            + ADJUNTAR ARCHIVO (.PDF, .TXT, .MD)
                          </span>
                          <span
                            style={{
                              border: "1.5px solid #111111",
                              padding: "9px 18px",
                              fontFamily:
                                "ui-monospace, SFMono-Regular, Menlo, monospace",
                              fontSize: 12.5,
                              fontWeight: 800,
                              letterSpacing: "0.06em",
                              color: "#FFFFFF",
                              backgroundColor: "#111111",
                            }}
                          >
                            → GENERAR DATASET SINTÉTICO CON GROQ
                          </span>
                        </div>
                      </>
                    )}

                    {dataTabIdx === 1 && (
                      <div
                        style={{
                          marginTop: 16,
                          display: "flex",
                          flexDirection: "column",
                          gap: 10,
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            fontFamily:
                              "ui-monospace, SFMono-Regular, Menlo, monospace",
                            fontSize: 12,
                            letterSpacing: "0.06em",
                            color: "#52525B",
                          }}
                        >
                          <span style={{ fontWeight: 700 }}>
                            {"DOCUMENTACIÓN CORPORATIVA INDEXADA //"}
                          </span>
                          <span
                            style={{
                              backgroundColor: "#111111",
                              color: "#FFFFFF",
                              padding: "4px 12px",
                              fontSize: 11.5,
                              fontWeight: 700,
                            }}
                          >
                            TOKENS: 1,420 → 380
                          </span>
                        </div>
                        {[
                          {
                            file: "catalogo_b2b_2026.pdf",
                            meta: "Precios, SLA y planes corporativos · 14 chunks",
                          },
                          {
                            file: "politicas_atencion_cliente.md",
                            meta: "Reglas de escalamiento y tono oficial · 8 chunks",
                          },
                          {
                            file: "manual_integracion_crm.txt",
                            meta: "Webhooks, API REST y seguridad · 11 chunks",
                          },
                        ].map((doc) => (
                          <div
                            key={doc.file}
                            style={{
                              backgroundColor: "#FAFAFA",
                              border: "1px solid #E4E4E7",
                              padding: "13px 18px",
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                            }}
                          >
                            <div>
                              <div
                                style={{
                                  fontFamily:
                                    "ui-monospace, SFMono-Regular, Menlo, monospace",
                                  fontSize: 14.5,
                                  fontWeight: 700,
                                  color: "#111111",
                                }}
                              >
                                {doc.file}
                              </div>
                              <div
                                style={{
                                  fontFamily:
                                    "ui-monospace, SFMono-Regular, Menlo, monospace",
                                  fontSize: 12,
                                  color: "#71717A",
                                  marginTop: 2,
                                }}
                              >
                                {doc.meta}
                              </div>
                            </div>
                            <span
                              style={{
                                border: "1px solid #111111",
                                padding: "3px 10px",
                                fontFamily:
                                  "ui-monospace, SFMono-Regular, Menlo, monospace",
                                fontSize: 11.5,
                                fontWeight: 800,
                                color: "#111111",
                              }}
                            >
                              ✓ LISTO
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    {dataTabIdx === 2 && (
                      <div
                        style={{
                          marginTop: 16,
                          display: "flex",
                          flexDirection: "column",
                          gap: 10,
                        }}
                      >
                        {[
                          {
                            q: '#1: "¿Qué diferencia hay entre fine-tuning y usar solo un prompt?"',
                            a: "El fine-tuning graba el conocimiento en los pesos LoRA y reduce tokens por petición.",
                          },
                          {
                            q: '#2: "¿Cómo garantizan la privacidad de los datos de mi empresa?"',
                            a: "Entrenamiento aislado en Modal GPU con retención controlada y pesos 4-bit propios.",
                          },
                          {
                            q: '#3: "¿Cómo conecto mi modelo QLoRA entrenado con mi CRM?"',
                            a: "Expone un endpoint REST nativo con autenticación OAuth y webhooks automáticos.",
                          },
                        ].map((item) => (
                          <div
                            key={item.q}
                            style={{
                              backgroundColor: "#FAFAFA",
                              border: "1px solid #E4E4E7",
                              padding: "13px 18px",
                            }}
                          >
                            <div
                              style={{
                                fontSize: 15.5,
                                fontWeight: 700,
                                color: "#111111",
                              }}
                            >
                              {item.q}
                            </div>
                            <div
                              style={{
                                marginTop: 4,
                                fontFamily:
                                  "ui-monospace, SFMono-Regular, Menlo, monospace",
                                fontSize: 12.5,
                                color: "#52525B",
                              }}
                            >
                              {item.a}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </GradientCard>
                </div>
              )}

              {/* STEP 3: TERMINAL STUDIO & LOGS */}
              {frame >= 224 && (
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    right: 0,
                    opacity: step3Opacity,
                    transform: `scale(${0.96 + step3Opacity * 0.04})`,
                  }}
                >
                  <GradientCard style={{ width: isVertical ? 820 : 1060 }}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        paddingBottom: 16,
                        borderBottom: "1px dashed #D4D4D8",
                      }}
                    >
                      <div
                        style={{
                          fontSize: 16,
                          fontWeight: 800,
                          letterSpacing: "0.08em",
                          fontFamily:
                            "ui-monospace, SFMono-Regular, Menlo, monospace",
                          color: "#111111",
                        }}
                      >
                        {"/// PASO 03 // TERMINAL STUDIO & LOGS"}
                      </div>
                      <div
                        style={{
                          backgroundColor: "#111111",
                          color: "#FFFFFF",
                          padding: "5px 12px",
                          fontSize: 12.5,
                          fontWeight: 800,
                          letterSpacing: "0.08em",
                          fontFamily:
                            "ui-monospace, SFMono-Regular, Menlo, monospace",
                        }}
                      >
                        PROGRESO:{" "}
                        {Math.round(
                          interpolate(frame, [226, 274], [0, 100], {
                            extrapolateLeft: "clamp",
                            extrapolateRight: "clamp",
                          })
                        )}
                        %
                      </div>
                    </div>

                    <div
                      style={{
                        marginTop: 16,
                        backgroundColor: "#0A0A0A",
                        border: "1px solid #262626",
                        padding: "22px 26px",
                        fontFamily:
                          "ui-monospace, SFMono-Regular, Menlo, monospace",
                        fontSize: 15,
                        lineHeight: 1.8,
                        color: "#D4D4D4",
                        minHeight: 185,
                      }}
                    >
                      <div>
                        <span style={{ color: "#FFFFFF", fontWeight: 700 }}>
                          [GLYNNE CORE]
                        </span>{" "}
                        Conectando con Modal GPU para
                        unsloth/Qwen2.5-1.5B-Instruct...
                      </div>
                      {frame >= 228 && (
                        <div style={{ color: "#A3A3A3" }}>
                          ✓ Uploaded /src/AX_Trainer/AX_QLoRA_Trainer.py ·
                          Created entrenar_qlora_remote
                        </div>
                      )}
                      {frame >= 242 && (
                        <div style={{ color: "#A3A3A3" }}>
                          → Unsloth 2026.10.4: Fast Qwen2 patching · 2x faster
                          finetuning
                        </div>
                      )}
                      {frame >= 256 && (
                        <div style={{ color: "#FFFFFF", fontWeight: 700 }}>
                          ✓ Loading weights: 100% |██████████| 290/290
                          [734.28it/s] · Adaptador QLoRA listo
                        </div>
                      )}
                    </div>

                    {/* Progress bar */}
                    <div
                      style={{
                        marginTop: 16,
                        width: "100%",
                        height: 8,
                        backgroundColor: "#E4E4E7",
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          width: `${interpolate(frame, [226, 274], [0, 100], {
                            extrapolateLeft: "clamp",
                            extrapolateRight: "clamp",
                          })}%`,
                          height: "100%",
                          backgroundColor: "#111111",
                        }}
                      />
                    </div>
                  </GradientCard>
                </div>
              )}
            </div>
          </div>

          {/* Animated Cursor */}
          {cursorOpacity > 0.02 && (
            <div
              style={{
                position: "absolute",
                left: cursorX,
                top: cursorY,
                opacity: cursorOpacity,
                transform: `scale(${cursorClickScale})`,
                pointerEvents: "none",
                zIndex: 20,
              }}
            >
              <svg width="34" height="34" viewBox="0 0 24 24" fill="#111111">
                <polygon points="4,2 4,20 9,15 14,22 17,20 12,13 19,13" />
              </svg>
            </div>
          )}
        </AbsoluteFill>
      )}

      {/* PHASE 3: AX Platform Chat (Light Theme) */}
      {(mode === "all" || mode === "chat") && frame >= 282 && frame <= 838 && (
        <AxPlatformChatPhase
          frame={frame}
          opacity={chatOpacity}
          scrollY={chatScrollY}
        />
      )}

      {/* PHASE 4: AX Governance Flow Diagram -> Circular Orbit -> Claude -> Ollama -> LM Studio */}
      {(mode === "all" || mode === "governance") && frame >= 832 && frame <= 1148 && (
        <AxGovernanceFlowPhase
          frame={frame}
          opacity={pipeOpacity}
          ringCollapse={ringCollapse}
        />
      )}
    </AbsoluteFill>
  );
};

export const QLoRABuilderScene: React.FC = () => (
  <ConversationalAIPostBoot mode="builder" frameOffset={55} />
);

export const AxPlatformChatScene: React.FC = () => (
  <ConversationalAIPostBoot mode="chat" frameOffset={282} />
);

export const AxGovernanceFlowScene: React.FC = () => (
  <ConversationalAIPostBoot mode="governance" frameOffset={832} />
);

export const ConversationalAIScene: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: SURFACE_BG,
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
        overflow: "hidden",
      }}
    >
      {/* Boot Studio QLoRA: Ajuste fino de QLoRA (0..150) */}
      <Sequence from={0} durationInFrames={150}>
        <StudioBootScene />
      </Sequence>

      {/* PHASES 2-4: Entrena, ajusta, y despliega -> Chat -> Pipeline & Ecosistemas (90..1240) */}
      <Sequence from={90} durationInFrames={1150}>
        <ConversationalAIPostBoot />
      </Sequence>
    </AbsoluteFill>
  );
};

