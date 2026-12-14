import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import Topography from "../../effects/Topography";
import { StreamingTypedText } from "../../animations/typing";
import { SfxCue } from "../../audio/SfxCue";

const EASE = Easing.bezier(0.22, 1, 0.36, 1);
const MONO = "ui-monospace, SFMono-Regular, Menlo, monospace";

const INITIAL_KEY_TEXT = "Production Client Key 3";
const NEW_KEY_TEXT = "GLYNNE api";
const GENERATED_SECRET = "gly_pub_live_a282971e1217499d81ee8733c1";

export const ApiGatewayScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames, width, height } = useVideoConfig();
  const isVertical = height > width;

  // Normalizamos a 490 frames para soportar cualquier duración asignada en el editor
  const safeDuration = Math.max(60, durationInFrames);
  const f = (frame / safeDuration) * 490;

  const sceneOpacity = interpolate(f, [0, 14, 474, 490], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Fases del flujo:
  // 0..34: Vista principal + cursor viaja a "+ Crear clave API" y hace click en f=32
  // 34..132: Modal 1 "Create new API Key" (selecciona, limpia, escribe "GLYNNE api" en 62..88, click en "Crear Clave" en f=127)
  // 132..394: Modal 2 "Save your secret API key" (click en "Copiar" f=165 -> OpenAI centro f=170..228 -> split OpenAI izq + Código der 4s f=248..368 -> click "Listo / Cerrar" f=387)
  // 394..490: Cierra modal y aparece la nueva fila "GLYNNE api" activa en la tabla

  const isModal1Open = f >= 34 && f < 132;
  const isModal2Open = f >= 132 && f < 394;
  const isAnyModalOpen = isModal1Open || isModal2Open;
  const showNewRow = f >= 394;
  const isCopied = f >= 165;

  // Fases del input en Modal 1: muestra valor inicial -> selecciona Cmd+A (48..57) -> limpia (57..62) -> escribe "GLYNNE api" (62..88)
  const isKeyInitialPhase = f < 57;
  const isKeySelected = f >= 48 && f < 57;

  // Animación de entrada de modales y nueva fila
  const modal1Spring = spring({
    frame: Math.max(0, f - 34),
    fps,
    config: { damping: 18, stiffness: 180 },
  });
  const modal2Spring = spring({
    frame: Math.max(0, f - 132),
    fps,
    config: { damping: 18, stiffness: 180 },
  });
  const newRowSpring = spring({
    frame: Math.max(0, f - 394),
    fps,
    config: { damping: 16, stiffness: 160 },
  });

  // Zoom suave hacia el modal cuando está abierto
  const modalZoom = interpolate(
    f,
    [32, 48, 386, 406],
    [1, 1.09, 1.09, 1],
    {
      easing: EASE,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  // Escena unificada: OpenAI entra en el centro (170..228), se desplaza y reduce a la mitad izquierda (228..248) mientras aparece la card del código a la derecha y se mantiene 4s (248..368)
  const openaiOpacity = interpolate(
    f,
    [172, 184, 368, 382],
    [0, 1, 1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );
  const splitProgress = interpolate(f, [228, 248], [0, 1], {
    easing: EASE,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const openaiCenterX = interpolate(splitProgress, [0, 1], [960, 440]);
  const openaiIntroScale = interpolate(f, [172, 228], [0.84, 1.04], {
    easing: EASE,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const openaiScale = openaiIntroScale * interpolate(splitProgress, [0, 1], [1, 0.78]);

  const openaiOrbitSpin = Math.max(0, f - 170) * 0.028;
  const openaiOrbitOpacity = interpolate(
    f,
    [170, 182, 368, 382],
    [0, 1, 1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );
  const openaiOrbitRadius =
    interpolate(f, [170, 190], [350, 295], {
      easing: EASE,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) * interpolate(splitProgress, [0, 1], [1, 0.72]);

  const openaiCaptionOpacity = interpolate(
    f,
    [188, 200, 368, 380],
    [0, 1, 1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );
  const openaiCaptionY = interpolate(f, [188, 202], [10, 0], {
    easing: EASE,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Tarjeta del código entra en la mitad derecha durante el split y dura 4s junto al logo (234..382)
  const codeFocusProgress = interpolate(
    f,
    [234, 248, 368, 382],
    [0, 1, 1, 0],
    {
      easing: EASE,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  // La interfaz y el modal permanecen ocultos de forma continua durante toda la escena combinada (170..382)
  const interfaceHideProgress = interpolate(
    f,
    [170, 182, 370, 382],
    [0, 1, 1, 0],
    {
      easing: EASE,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  // Trayectoria del cursor en coordenadas 1920x1080
  // Botón "+ CREATE API KEY" está en (1702, 282)
  // Input nombre en Modal 1 está en (960, 405)
  // Botón "CREATE KEY" en Modal 1 está en (1155, 684)
  // Botón "COPY" en Modal 2 está en (1200, 456)
  // Botón "DONE / CLOSE" en Modal 2 está en (1175, 745)
  const cursorX = interpolate(
    f,
    [0, 10, 28, 38, 48, 92, 122, 138, 160, 330, 378, 404],
    [1200, 1200, 1702, 1702, 960, 960, 1155, 1155, 1200, 1200, 1175, 1340],
    { easing: EASE, extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const cursorY = interpolate(
    f,
    [0, 10, 28, 38, 48, 92, 122, 138, 160, 330, 378, 404],
    [540, 540, 282, 282, 405, 405, 684, 684, 456, 456, 745, 580],
    { easing: EASE, extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const isClicking =
    (f >= 29 && f <= 35) ||
    (f >= 124 && f <= 130) ||
    (f >= 162 && f <= 168) ||
    (f >= 384 && f <= 390);

  const cursorScale = isClicking ? 0.82 : 1;
  const cursorOpacity = interpolate(f, [6, 14, 455, 470], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const existingRows = [
    {
      name: "Production Client Key 2",
      client: "gly_live_...e04f47",
      model: "llama-3.3-70b-versatile",
      created: "November 18, 2026",
      limits: "120 RPM · 5,000,000 tok",
      usage: "Used: 75 tok",
    },
    {
      name: "glynne1",
      client: "gly_live_...e48f06",
      model: "mixtral-8x7b-32768",
      created: "November 12, 2026",
      limits: "120 RPM · 5,000,000 tok",
      usage: null,
    },
  ];

  const rowsToRender = showNewRow
    ? [
      {
        name: "GLYNNE api",
        client: "gly_live_...e6f2b1",
        model: "llama-3.3-70b-versatile",
        created: "November 18, 2026",
        limits: "120 RPM · 5,000,000 tok",
        usage: null,
        isNew: true,
      },
      ...existingRows.map((r) => ({ ...r, isNew: false })),
    ]
    : existingRows.map((r) => ({ ...r, isNew: false }));

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#FFFFFF",
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
        opacity: sceneOpacity,
        overflow: "hidden",
      }}
    >
      {/* Efectos de sonido sutiles en acciones clave */}
      <SfxCue type="click" from={31} baseDuration={490} volume={0.24} />
      <SfxCue type="click" from={126} baseDuration={490} volume={0.22} />
      <SfxCue type="success" from={164} baseDuration={490} volume={0.2} />
      <SfxCue type="whoosh" from={172} baseDuration={490} volume={0.22} />
      <SfxCue type="whoosh" from={232} baseDuration={490} volume={0.18} />

      {/* Fondo topográfico igual al de Biblioteca de Modelos */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.45,
          pointerEvents: "none",
        }}
      >
        <Topography
          lightMode
          color="#B8B8C2"
          lineCount={16}
          lineWidth={0.85}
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

      {/* Contenedor principal con zoom suave cuando se abre el modal */}
      <AbsoluteFill
        style={{
          transform: `scale(${modalZoom * (1 - interfaceHideProgress * 0.05)})`,
          transformOrigin: "50% 50%",
          padding: isVertical ? "56px 36px" : "56px 96px",
          display: "flex",
          flexDirection: "column",
          gap: isVertical ? 22 : 28,
          filter: isAnyModalOpen ? "blur(3px)" : "none",
          opacity: (isAnyModalOpen ? 0.5 : 1) * (1 - interfaceHideProgress),
        }}
      >
        {/* Header estilo Biblioteca de Modelos */}
        <div>
          <div
            style={{
              fontFamily: MONO,
              fontSize: isVertical ? 14 : 12,
              fontWeight: 700,
              letterSpacing: "0.14em",
              color: "#71717A",
              marginBottom: 10,
            }}
          >
            {"/// GLYNNE AI PROVIDER GATEWAY · GATEWAY SUB-API"}
          </div>
          <h1
            style={{
              margin: 0,
              fontSize: isVertical ? 44 : 54,
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: "#111111",
            }}
          >
            Connect AI Directly to Your Projects
          </h1>
          <p
            style={{
              margin: "10px 0 0",
              fontSize: isVertical ? 20 : 16,
              lineHeight: 1.55,
              color: "#52525B",
              maxWidth: isVertical ? 820 : 1060,
              fontFamily: MONO,
            }}
          >
            Create API access to the ideal model for your project and
            integrate it with full compatibility across the fastest LLMs on the
            market.
          </p>
        </div>

        {/* Tarjeta API Keys */}
        <div
          style={{
            backgroundColor: "#FFFFFF",
            border: "1.5px solid #111111",
            padding: "26px 30px",
            boxShadow: "0 14px 36px rgba(0,0,0,0.05)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "space-between",
              marginBottom: 20,
            }}
          >
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span
                  style={{
                    fontSize: 22,
                    fontWeight: 800,
                    color: "#111111",
                    letterSpacing: "-0.02em",
                  }}
                >
                  API Keys
                </span>
                <span
                  style={{
                    fontFamily: MONO,
                    fontSize: 10.5,
                    fontWeight: 700,
                    padding: "4px 8px",
                    backgroundColor: "#F4F4F5",
                    color: "#3F3F46",
                    border: "1px solid #E4E4E7",
                    letterSpacing: "0.06em",
                  }}
                >
                  [ GATEWAY V1 ]
                </span>
              </div>
              <p
                style={{
                  margin: "6px 0 0",
                  fontSize: 13,
                  color: "#71717A",
                  fontFamily: MONO,
                }}
              >
                Administra tus claves API para conectar proyectos, agentes o
                clientes externos al Gateway de GLYNNE.
              </p>
            </div>

            <div
              style={{
                backgroundColor: f >= 29 && f <= 35 ? "#27272A" : "#111111",
                color: "#FFFFFF",
                fontFamily: MONO,
                fontSize: 12.5,
                fontWeight: 800,
                letterSpacing: "0.06em",
                padding: "12px 20px",
                display: "flex",
                alignItems: "center",
                gap: 8,
                transform: f >= 29 && f <= 35 ? "scale(0.94)" : "scale(1)",
                boxShadow:
                  f >= 26 && f <= 35
                    ? "0 0 0 3px rgba(17, 17, 17, 0.16)"
                    : "none",
              }}
            >
              <span>+ CREATE API KEY</span>
            </div>
          </div>

          {/* Tabla */}
          <div style={{ width: "100%", fontSize: 13 }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "2.1fr 1.6fr 1.6fr 1.4fr 1.6fr 0.8fr 1.1fr",
                padding: "10px 14px",
                backgroundColor: "#F4F4F5",
                borderTop: "1px solid #E4E4E7",
                borderBottom: "1px solid #E4E4E7",
                color: "#71717A",
                fontFamily: MONO,
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.08em",
              }}
            >
              <span>{"NAME //"}</span>
              <span>{"CLIENT API //"}</span>
              <span>{"MODELO ASIGNADO //"}</span>
              <span>{"CREATED //"}</span>
              <span>{"LIMITS //"}</span>
              <span>{"STATUS //"}</span>
              <span style={{ textAlign: "right" }}>{"ACCIONES //"}</span>
            </div>

            {rowsToRender.map((row) => (
              <div
                key={row.name}
                style={{
                  display: "grid",
                  gridTemplateColumns:
                    "2.1fr 1.6fr 1.6fr 1.4fr 1.6fr 0.8fr 1.1fr",
                  alignItems: "center",
                  padding: "14px 14px",
                  borderBottom: "1px solid #E4E4E7",
                  backgroundColor: row.isNew
                    ? `rgba(17, 17, 17, ${interpolate(
                      newRowSpring,
                      [0, 0.5, 1],
                      [0.09, 0.05, 0.02]
                    )})`
                    : "transparent",
                  opacity: row.isNew ? newRowSpring : 1,
                  transform: row.isNew
                    ? `translateY(${(1 - newRowSpring) * -14}px)`
                    : "none",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    fontWeight: 700,
                    color: "#111111",
                  }}
                >
                  <span style={{ fontFamily: MONO, fontSize: 11, color: "#71717A" }}>
                    [KEY]
                  </span>
                  <span>{row.name}</span>
                </div>

                <div>
                  <span
                    style={{
                      fontFamily: MONO,
                      fontSize: 12,
                      backgroundColor: "#F4F4F5",
                      border: "1px solid #E4E4E7",
                      padding: "4px 8px",
                      color: "#3F3F46",
                    }}
                  >
                    {row.client}
                  </span>
                </div>

                <div>
                  <span
                    style={{
                      fontFamily: MONO,
                      fontSize: 11.5,
                      border: "1px solid #E4E4E7",
                      backgroundColor: "#F4F4F5",
                      padding: "4px 8px",
                      color: "#111111",
                      fontWeight: 600,
                    }}
                  >
                    {row.model}
                  </span>
                </div>

                <span style={{ color: "#52525B", fontFamily: MONO, fontSize: 12 }}>
                  {row.created}
                </span>

                <div style={{ fontSize: 12, color: "#3F3F46", fontFamily: MONO }}>
                  <div>{row.limits}</div>
                  {row.usage && (
                    <div style={{ color: "#111111", fontWeight: 700, fontSize: 11 }}>
                      {row.usage}
                    </div>
                  )}
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    color: "#16A34A",
                    fontWeight: 700,
                    fontFamily: MONO,
                    fontSize: 12,
                  }}
                >
                  <span
                    style={{
                      width: 6,
                      height: 6,
                      backgroundColor: "#22C55E",
                    }}
                  />
                  <span>ACTIVA</span>
                </div>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "flex-end",
                    alignItems: "center",
                  }}
                >
                  <span
                    style={{
                      border: "1px solid #111111",
                      padding: "6px 12px",
                      fontFamily: MONO,
                      fontSize: 11.5,
                      fontWeight: 700,
                      color: "#111111",
                      backgroundColor: "#FFFFFF",
                    }}
                  >
                    &lt;&gt; VIEW CODE
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sección inferior */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isVertical ? "1fr" : "1.65fr 1fr",
            gap: isVertical ? 18 : 24,
          }}
        >
          <div
            style={{
              backgroundColor: "#FFFFFF",
              border: "1px solid #E4E4E7",
              padding: "20px 24px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: 17, fontWeight: 800, color: "#111111" }}>
                Chat Playground &amp; Model Testing
              </span>
              <span
                style={{
                  fontFamily: MONO,
                  fontSize: 10.5,
                  fontWeight: 700,
                  padding: "3px 8px",
                  backgroundColor: "#F4F4F5",
                  border: "1px solid #E4E4E7",
                  color: "#52525B",
                }}
              >
                [ REAL-TIME ]
              </span>
            </div>
            <p
              style={{
                margin: "6px 0 14px",
                fontSize: 12.5,
                color: "#71717A",
                fontFamily: MONO,
              }}
            >
              Validate latency, reasoning, and multimodal vision before
              shipping them with your API.
            </p>
            <span
              style={{
                display: "inline-block",
                fontFamily: MONO,
                fontSize: 12,
                padding: "5px 10px",
                backgroundColor: "#F4F4F5",
                border: "1px solid #E4E4E7",
                color: "#111111",
                fontWeight: 700,
              }}
            >
              ● llama-3.3-70b-versatile
            </span>
          </div>

          <div
            style={{
              backgroundColor: "#FFFFFF",
              border: "1px solid #E4E4E7",
              padding: "20px 24px",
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
              <span style={{ fontSize: 16, fontWeight: 800, color: "#111111" }}>
                Enabled Models Catalog
              </span>
              <span style={{ fontSize: 11, color: "#71717A", fontFamily: MONO }}>
                CAMBIAR MODEL //
              </span>
            </div>
            <div
              style={{
                border: "1px solid #E4E4E7",
                backgroundColor: "#F4F4F5",
                padding: "10px 14px",
                fontSize: 12.5,
                fontFamily: MONO,
                color: "#111111",
                fontWeight: 600,
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <span>Voz y chat en tiempo real</span>
              <span style={{ color: "#71717A" }}>[ 70B ]</span>
            </div>
          </div>
        </div>
      </AbsoluteFill>

      {/* Backdrop oscuro cuando hay modal */}
      {isAnyModalOpen && (
        <AbsoluteFill
          style={{
            backgroundColor: "rgba(246, 246, 248, 0.68)",
            justifyContent: "center",
            alignItems: "center",
            opacity: 1 - interfaceHideProgress,
            transform: `scale(${1 - interfaceHideProgress * 0.05})`,
          }}
        >
          {/* MODAL 1: Create new API Key */}
          {isModal1Open && (
            <div
              style={{
                width: isVertical ? 820 : 600,
                backgroundColor: "#FFFFFF",
                border: "1.5px solid #111111",
                padding: isVertical ? "32px 28px" : "30px 32px",
                boxShadow: "0 28px 70px rgba(0,0,0,0.28)",
                transform: `scale(${0.92 + modal1Spring * 0.08})`,
                opacity: modal1Spring,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  marginBottom: 22,
                  borderBottom: "1px solid #E4E4E7",
                  paddingBottom: 14,
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: MONO,
                      fontSize: 10.5,
                      fontWeight: 700,
                      letterSpacing: "0.08em",
                      color: "#71717A",
                      marginBottom: 4,
                    }}
                  >
                    {"/// STEP 1 OF 2: CONFIGURATION"}
                  </div>
                  <div
                    style={{
                      fontSize: 22,
                      fontWeight: 800,
                      color: "#111111",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    Create new API Key
                  </div>
                </div>
                <span style={{ fontSize: 18, color: "#71717A", fontFamily: MONO }}>
                  [✕]
                </span>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <div>
                  <label
                    style={{
                      display: "block",
                      fontFamily: MONO,
                      fontSize: 11,
                      fontWeight: 700,
                      letterSpacing: "0.06em",
                      color: "#52525B",
                      marginBottom: 6,
                    }}
                  >
                    {"NOMBRE DE LA CLAVE / PROYECTO //"}
                  </label>
                  <div
                    style={{
                      border: "1.5px solid #111111",
                      backgroundColor: "#FFFFFF",
                      padding: "11px 14px",
                      fontSize: 15,
                      fontFamily: MONO,
                      color: "#111111",
                      minHeight: 44,
                      display: "flex",
                      alignItems: "center",
                    }}
                  >
                    {isKeyInitialPhase ? (
                      <span
                        style={{
                          backgroundColor: isKeySelected
                            ? "rgba(37, 99, 235, 0.16)"
                            : "transparent",
                          padding: isKeySelected ? "1px 4px" : 0,
                          borderRadius: isKeySelected ? 3 : 0,
                        }}
                      >
                        {INITIAL_KEY_TEXT}
                      </span>
                    ) : (
                      <StreamingTypedText
                        text={NEW_KEY_TEXT}
                        frame={f}
                        startFrame={62}
                        endFrame={88}
                        showCaret
                        caretWidth={2.2}
                        caretHeight={18}
                        revealFrames={8}
                      />
                    )}
                  </div>
                </div>

                <div>
                  <label
                    style={{
                      display: "block",
                      fontFamily: MONO,
                      fontSize: 11,
                      fontWeight: 700,
                      letterSpacing: "0.06em",
                      color: "#52525B",
                      marginBottom: 6,
                    }}
                  >
                    {"MODELO OBJETIVO ASIGNADO //"}
                  </label>
                  <div
                    style={{
                      border: "1px solid #E4E4E7",
                      backgroundColor: "#F4F4F5",
                      padding: "11px 14px",
                      fontSize: 13.5,
                      fontFamily: MONO,
                      color: "#111111",
                      display: "flex",
                      justifyContent: "space-between",
                    }}
                  >
                    <span>Llama 3.3 70B — Voz y chat en tiempo real</span>
                    <span style={{ color: "#71717A" }}>▾</span>
                  </div>
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 14,
                  }}
                >
                  <div>
                    <label
                      style={{
                        display: "block",
                        fontFamily: MONO,
                        fontSize: 11,
                        fontWeight: 700,
                        letterSpacing: "0.06em",
                        color: "#52525B",
                        marginBottom: 6,
                      }}
                    >
                      {"LIMIT (RPM) //"}
                    </label>
                    <div
                      style={{
                        border: "1px solid #E4E4E7",
                        backgroundColor: "#F4F4F5",
                        padding: "10px 14px",
                        fontSize: 14,
                        fontFamily: MONO,
                        color: "#111111",
                        fontWeight: 700,
                      }}
                    >
                      120
                    </div>
                  </div>
                  <div>
                    <label
                      style={{
                        display: "block",
                        fontFamily: MONO,
                        fontSize: 11,
                        fontWeight: 700,
                        letterSpacing: "0.06em",
                        color: "#52525B",
                        marginBottom: 6,
                      }}
                    >
                      {"TOKEN QUOTA //"}
                    </label>
                    <div
                      style={{
                        border: "1px solid #E4E4E7",
                        backgroundColor: "#F4F4F5",
                        padding: "10px 14px",
                        fontSize: 14,
                        fontFamily: MONO,
                        color: "#111111",
                        fontWeight: 700,
                      }}
                    >
                      5,000,000
                    </div>
                  </div>
                </div>
              </div>

              <div
                style={{
                  marginTop: 24,
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: 10,
                }}
              >
                <div
                  style={{
                    padding: "10px 18px",
                    border: "1px solid #E4E4E7",
                    fontFamily: MONO,
                    fontSize: 12.5,
                    fontWeight: 700,
                    color: "#3F3F46",
                  }}
                >
                  CANCEL
                </div>
                <div
                  style={{
                    padding: "10px 22px",
                    backgroundColor: "#111111",
                    color: "#FFFFFF",
                    fontFamily: MONO,
                    fontSize: 12.5,
                    fontWeight: 800,
                    letterSpacing: "0.06em",
                    transform:
                      f >= 124 && f <= 130 ? "scale(0.95)" : "scale(1)",
                  }}
                >
                  CREATE KEY
                </div>
              </div>
            </div>
          )}

          {/* MODAL 2: Save your secret API key */}
          {isModal2Open && (
            <div
              style={{
                width: isVertical ? 820 : 650,
                backgroundColor: "#FFFFFF",
                border: "1.5px solid #111111",
                padding: isVertical ? "32px 28px" : "28px 32px",
                boxShadow: "0 28px 70px rgba(0,0,0,0.28)",
                transform: `scale(${0.92 + modal2Spring * 0.08})`,
                opacity: modal2Spring,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  marginBottom: 16,
                  borderBottom: "1px solid #E4E4E7",
                  paddingBottom: 14,
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: MONO,
                      fontSize: 10.5,
                      fontWeight: 700,
                      letterSpacing: "0.08em",
                      color: "#71717A",
                      marginBottom: 4,
                    }}
                  >
                    {"/// PASO 2 DE 2: CLAVE GENERADA"}
                  </div>
                  <div
                    style={{
                      fontSize: 22,
                      fontWeight: 800,
                      color: "#111111",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    Save your secret API key
                  </div>
                </div>
                <span style={{ fontSize: 18, color: "#71717A", fontFamily: MONO }}>
                  [✕]
                </span>
              </div>

              {/* Banner advertencia */}
              <div
                style={{
                  backgroundColor: "#F5F5F5",
                  border: "1px solid #111111",
                  padding: "11px 14px",
                  fontSize: 12.5,
                  fontFamily: MONO,
                  lineHeight: 1.45,
                  color: "#111111",
                  marginBottom: 16,
                }}
              >
                <strong>SAVE THIS KEY NOW:</strong> For security, you will not
                be able to view it in full again after closing this window.
              </div>

              {/* Clave secreta + Copiar */}
              <div style={{ marginBottom: 16 }}>
                <div
                  style={{
                    fontFamily: MONO,
                    fontSize: 10.5,
                    fontWeight: 700,
                    letterSpacing: "0.06em",
                    color: "#71717A",
                    marginBottom: 6,
                  }}
                >
                  {"TU CLAVE SECRETA (SOLO SE MUESTRA UNA VEZ) //"}
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <div
                    style={{
                      flex: 1,
                      backgroundColor: "#F5F5F5",
                      border: "1px solid #D4D4D4",
                      padding: "10px 14px",
                      fontFamily: MONO,
                      fontSize: 13,
                      color: "#111111",
                    }}
                  >
                    {GENERATED_SECRET}
                  </div>
                  <div
                    style={{
                      backgroundColor: isCopied ? "#FFFFFF" : "#111111",
                      color: isCopied ? "#111111" : "#FFFFFF",
                      border: "1.5px solid #111111",
                      padding: "10px 18px",
                      fontFamily: MONO,
                      fontSize: 12.5,
                      fontWeight: 800,
                      letterSpacing: "0.06em",
                      display: "flex",
                      alignItems: "center",
                      transform:
                        f >= 162 && f <= 168 ? "scale(0.95)" : "scale(1)",
                    }}
                  >
                    <span>{isCopied ? "✓ COPIED!" : "COPY"}</span>
                  </div>
                </div>
              </div>

              {/* Bloque de código Python */}
              <div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 8,
                  }}
                >
                  <span
                    style={{
                      fontFamily: MONO,
                      fontSize: 10.5,
                      fontWeight: 700,
                      letterSpacing: "0.06em",
                      color: "#71717A",
                    }}
                  >
                    {"QUICK PYTHON IMPLEMENTATION //"}
                  </span>
                  <div
                    style={{
                      display: "flex",
                      gap: 6,
                      fontFamily: MONO,
                      fontSize: 10.5,
                      fontWeight: 700,
                    }}
                  >
                    <span
                      style={{
                        backgroundColor: "#111111",
                        color: "#FFFFFF",
                        padding: "3px 8px",
                      }}
                    >
                      PYTHON
                    </span>
                    <span style={{ color: "#71717A", padding: "3px 6px" }}>
                      NODE.JS
                    </span>
                    <span style={{ color: "#71717A", padding: "3px 6px" }}>
                      CURL
                    </span>
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: "#0A0A0A",
                    border: "1px solid #262626",
                    padding: "14px 16px",
                    fontFamily: MONO,
                    fontSize: 12.5,
                    lineHeight: 1.6,
                    color: "#D4D4D4",
                    filter: "invert(1) hue-rotate(180deg)",
                  }}
                >
                  <div>
                    <span style={{ color: "#FFFFFF", fontWeight: 700 }}>
                      from
                    </span>{" "}
                    openai{" "}
                    <span style={{ color: "#FFFFFF", fontWeight: 700 }}>
                      import
                    </span>{" "}
                    OpenAI
                  </div>
                  <div style={{ color: "#737373", marginTop: 4 }}>
                    # Connect client applications directly to GLYNNE AI Gateway
                  </div>
                  <div>
                    client ={" "}
                    <span style={{ color: "#FFFFFF", fontWeight: 700 }}>
                      OpenAI
                    </span>
                    (
                  </div>
                  <div style={{ paddingLeft: 18 }}>
                    <span style={{ color: "#A3A3A3" }}>base_url=</span>
                    <span style={{ color: "#FFFFFF" }}>
                      &quot;https://api.glynneai.com/api/gateway/v1&quot;
                    </span>
                    ,
                  </div>
                  <div style={{ paddingLeft: 18 }}>
                    <span style={{ color: "#A3A3A3" }}>api_key=</span>
                    <span style={{ color: "#FFFFFF" }}>
                      &quot;{GENERATED_SECRET}&quot;
                    </span>
                  </div>
                  <div>)</div>
                  <div style={{ marginTop: 4 }}>
                    response = client.chat.completions.
                    <span style={{ color: "#FFFFFF", fontWeight: 700 }}>
                      create
                    </span>
                    (
                  </div>
                  <div style={{ paddingLeft: 18 }}>
                    <span style={{ color: "#A3A3A3" }}>model=</span>
                    <span style={{ color: "#FFFFFF" }}>
                      &quot;llama-3.3-70b-versatile&quot;
                    </span>
                    ,
                  </div>
                  <div>)</div>
                </div>
              </div>

              <div
                style={{
                  marginTop: 20,
                  display: "flex",
                  justifyContent: "flex-end",
                }}
              >
                <div
                  style={{
                    backgroundColor: "#111111",
                    color: "#FFFFFF",
                    padding: "10px 22px",
                    fontFamily: MONO,
                    fontSize: 12.5,
                    fontWeight: 800,
                    letterSpacing: "0.06em",
                    transform:
                      f >= 384 && f <= 390 ? "scale(0.95)" : "scale(1)",
                  }}
                >
                  DONE / CLOSE
                </div>
              </div>
            </div>
          )}
        </AbsoluteFill>
      )}

      {/* Spotlight Derecha: Card del código Python en la mitad derecha junto al logo de OpenAI (4s) */}
      {codeFocusProgress > 0.01 && (
        <AbsoluteFill
          style={{
            justifyContent: isVertical ? "flex-end" : "center",
            alignItems: isVertical ? "center" : "flex-end",
            paddingRight: isVertical ? 0 : 96,
            paddingBottom: isVertical ? 140 : 0,
            pointerEvents: "none",
            opacity: codeFocusProgress,
            zIndex: 40,
          }}
        >
          <div
            style={{
              width: isVertical ? 820 : 980,
              backgroundColor: "#FFFFFF",
              border: "1.5px solid #111111",
              padding: isVertical ? "28px 28px" : "32px 38px",
              boxShadow: "0 32px 90px rgba(0,0,0,0.12)",
              transform: `translateX(${(1 - codeFocusProgress) * 56}px) scale(${0.94 + codeFocusProgress * 0.06})`,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                paddingBottom: 16,
                marginBottom: 20,
                borderBottom: "1px solid #E5E5E5",
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: MONO,
                    fontSize: 11.5,
                    fontWeight: 700,
                    letterSpacing: "0.14em",
                    color: "#737373",
                    marginBottom: 5,
                  }}
                >
                  {"/// QUICK IMPLEMENTATION · API KEY COPIED"}
                </div>
                <div
                  style={{
                    fontSize: 24,
                    fontWeight: 800,
                    color: "#111111",
                    letterSpacing: "-0.02em",
                  }}
                >
                  Direct Python Integration
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  fontFamily: MONO,
                  fontSize: 11.5,
                  fontWeight: 700,
                }}
              >
                <span
                  style={{
                    backgroundColor: "#111111",
                    color: "#FFFFFF",
                    padding: "6px 12px",
                  }}
                >
                  PYTHON
                </span>
                <span
                  style={{
                    border: "1px solid #D4D4D4",
                    color: "#737373",
                    padding: "6px 12px",
                  }}
                >
                  NODE.JS
                </span>
                <span
                  style={{
                    border: "1px solid #D4D4D4",
                    color: "#737373",
                    padding: "6px 12px",
                  }}
                >
                  CURL
                </span>
              </div>
            </div>

            <div
              style={{
                backgroundColor: "#0A0A0A",
                border: "1px solid #262626",
                padding: "24px 28px",
                fontFamily: MONO,
                fontSize: 18.5,
                lineHeight: 1.65,
                color: "#D4D4D4",
                filter: "invert(1) hue-rotate(180deg)",
              }}
            >
              <div>
                <span style={{ color: "#FFFFFF", fontWeight: 700 }}>from</span>{" "}
                openai{" "}
                <span style={{ color: "#FFFFFF", fontWeight: 700 }}>
                  import
                </span>{" "}
                OpenAI
              </div>
              <div style={{ color: "#737373", marginTop: 8 }}>
                # Connect client applications directly to GLYNNE AI Gateway
              </div>
              <div>
                client ={" "}
                <span style={{ color: "#FFFFFF", fontWeight: 700 }}>
                  OpenAI
                </span>
                (
              </div>
              <div style={{ paddingLeft: 24 }}>
                <span style={{ color: "#A3A3A3" }}>base_url=</span>
                <span style={{ color: "#FFFFFF" }}>
                  &quot;https://api.glynneai.com/api/gateway/v1&quot;
                </span>
                ,
              </div>
              <div style={{ paddingLeft: 24 }}>
                <span style={{ color: "#A3A3A3" }}>api_key=</span>
                <span style={{ color: "#FFFFFF" }}>
                  &quot;{GENERATED_SECRET}&quot;
                </span>
              </div>
              <div>)</div>
              <div style={{ marginTop: 8 }}>
                response = client.chat.completions.
                <span style={{ color: "#FFFFFF", fontWeight: 700 }}>
                  create
                </span>
                (
              </div>
              <div style={{ paddingLeft: 24 }}>
                <span style={{ color: "#A3A3A3" }}>model=</span>
                <span style={{ color: "#FFFFFF" }}>
                  &quot;llama-3.3-70b-versatile&quot;
                </span>
                ,
              </div>
              <div>)</div>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* Spotlight Izquierda/Centro: Logo OpenAI / ChatGPT con órbita técnica que entra centrado y se desliza a la mitad izquierda */}
      {(openaiOpacity > 0.01 || openaiOrbitOpacity > 0.01) && (
        <AbsoluteFill
          style={{
            pointerEvents: "none",
            zIndex: 42,
          }}
        >
          {/* Anillo y nodos orbitales rodeando el logo de OpenAI */}
          {openaiOrbitOpacity > 0.01 && (() => {
            const orbitCenterX = isVertical ? 450 : openaiCenterX;
            const orbitCenterY = isVertical
              ? interpolate(splitProgress, [0, 1], [760, 410])
              : 540;
            const activeOrbitRadius =
              openaiOrbitRadius * (isVertical ? 0.86 : 1);

            return (
              <AbsoluteFill style={{ opacity: openaiOrbitOpacity }}>
                <svg
                  width={isVertical ? 900 : 1920}
                  height={isVertical ? 1600 : 1080}
                  viewBox={isVertical ? "0 0 900 1600" : "0 0 1920 1080"}
                  style={{ position: "absolute", inset: 0 }}
                >
                  <circle
                    cx={orbitCenterX}
                    cy={orbitCenterY}
                    r={activeOrbitRadius}
                    fill="none"
                    stroke="#D4D4D8"
                    strokeWidth="1.2"
                    strokeDasharray="6 8"
                  />
                  <circle
                    cx={orbitCenterX}
                    cy={orbitCenterY}
                    r={activeOrbitRadius * 0.72}
                    fill="none"
                    stroke="#E4E4E7"
                    strokeWidth="1"
                  />
                </svg>

                {[
                  { tag: "01 // SDK", title: "OPENAI PYTHON", sub: "Drop-in client" },
                  { tag: "02 // ROUTE", title: "/GATEWAY/V1", sub: "Standard endpoint" },
                  { tag: "03 // AUTH", title: "BEARER KEY", sub: "gly_pub_live_*" },
                  { tag: "04 // STREAM", title: "SSE TOKENS", sub: "Low latency" },
                  { tag: "05 // MODELS", title: "OPEN WEIGHTS", sub: "Llama · Qwen · R1" },
                ].map((node, idx, arr) => {
                  const angle =
                    (idx / arr.length) * Math.PI * 2 -
                    Math.PI / 2 +
                    openaiOrbitSpin;
                  const cardW = 196;
                  const cardH = 74;
                  const orbitCardScale = interpolate(splitProgress, [0, 1], [1, 0.78]);
                  const x =
                    orbitCenterX + Math.cos(angle) * activeOrbitRadius - cardW / 2;
                  const y = orbitCenterY + Math.sin(angle) * activeOrbitRadius - cardH / 2;

                  return (
                    <div
                      key={node.title}
                      style={{
                        position: "absolute",
                        left: x,
                        top: y,
                        width: cardW,
                        height: cardH,
                        backgroundColor: "#FFFFFF",
                        border: "1px solid #111111",
                        boxShadow: "0 10px 26px rgba(0, 0, 0, 0.07)",
                        padding: "10px 14px",
                        boxSizing: "border-box",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        transform: `scale(${orbitCardScale})`,
                      }}
                    >
                      <div
                        style={{
                          fontFamily: MONO,
                          fontSize: 9,
                          fontWeight: 700,
                          letterSpacing: "0.08em",
                          color: "#71717A",
                        }}
                      >
                        {node.tag}
                      </div>
                      <div
                        style={{
                          fontFamily: MONO,
                          fontSize: 12,
                          fontWeight: 800,
                          color: "#111111",
                          letterSpacing: "0.03em",
                        }}
                      >
                        {node.title}
                      </div>
                      <div
                        style={{
                          fontFamily: MONO,
                          fontSize: 9.5,
                          color: "#52525B",
                        }}
                      >
                        {node.sub}
                      </div>
                    </div>
                  );
                })}
              </AbsoluteFill>
            );
          })()}

          {/* Centro / Mitad izquierda: primero entra el logo de OpenAI, después el texto pequeño debajo */}
          {openaiOpacity > 0.01 && (
            <div
              style={{
                position: "absolute",
                left: isVertical ? 450 : openaiCenterX,
                top: isVertical
                  ? interpolate(splitProgress, [0, 1], [760, 410])
                  : 540,
                transform: `translate(-50%, -50%) scale(${openaiScale})`,
                opacity: openaiOpacity,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 14,
              }}
            >
              <svg width="150" height="150" viewBox="0 0 24 24" fill="#111111">
                <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z" />
              </svg>

              <div
                style={{
                  fontSize: 16,
                  fontWeight: 500,
                  color: "#52525B",
                  letterSpacing: "0.01em",
                  textAlign: "center",
                  whiteSpace: "nowrap",
                  fontFamily: "system-ui, -apple-system, sans-serif",
                  opacity: openaiCaptionOpacity,
                  transform: `translateY(${openaiCaptionY}px)`,
                }}
              >
                OpenAI Gateway Standard Compatible API
              </div>
            </div>
          )}
        </AbsoluteFill>
      )}

      {/* Cursor animado */}
      {cursorOpacity * (1 - interfaceHideProgress) > 0.02 && (
        <div
          style={{
            position: "absolute",
            left: cursorX,
            top: cursorY,
            opacity: cursorOpacity * (1 - interfaceHideProgress),
            transform: `scale(${cursorScale})`,
            pointerEvents: "none",
            zIndex: 50,
            filter: "drop-shadow(0 3px 6px rgba(0,0,0,0.28))",
          }}
        >
          <svg width="30" height="30" viewBox="0 0 24 24" fill="#111111">
            <polygon
              points="4,2 4,20 9,15 14,22 17,20 12,13 19,13"
              stroke="#FFFFFF"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      )}
    </AbsoluteFill>
  );
};
