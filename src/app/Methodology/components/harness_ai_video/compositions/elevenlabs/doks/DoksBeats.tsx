import React from "react";
import { Easing, interpolate, spring, staticFile, useVideoConfig } from "remotion";
import {
  AskAiSparkleIcon,
  SearchMagnifierIcon,
} from "./DoksIcons";
import {
  DoksGreenHeaderCard,
  DoksInlineCard,
} from "./DoksCards";

const FONT_FAMILY = "Inter, system-ui, -apple-system, BlinkMacSystemFont, sans-serif";

/* ═══════════════════════════════════════════════════════════════════════════
 * BEAT 1: Hero Title ("Doks.ai / AI chatbot") + Tilted Glass Card + Whip-Out
 * ═══════════════════════════════════════════════════════════════════════════ */
export const Beat1Hero: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: localFrame,
    fps,
    config: { damping: 18, stiffness: 130 },
  });

  // Card rises at start, then whips down/zooms out at frames 40..54
  const cardRise = interpolate(localFrame, [0, 20], [160, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const exitProgress = interpolate(localFrame, [40, 54], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });

  const titleY = (1 - enter) * 28 - exitProgress * 320;
  const titleScale = 1 - exitProgress * 0.16;
  const cardExitY = exitProgress * 460;
  const cardTilt = interpolate(exitProgress, [0, 1], [28, 42]);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: "transparent",
        overflow: "hidden",
        fontFamily: FONT_FAMILY,
        opacity: 1 - exitProgress * 0.85,
      }}
    >
      {/* Brand + Headline */}
      <div
        style={{
          position: "absolute",
          top: 135,
          left: 0,
          right: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 16,
          transform: `translateY(${titleY}px) scale(${titleScale})`,
        }}
      >
        <img
          src={staticFile("GLYNNE.svg")}
          style={{
            width: 112,
            height: 112,
            objectFit: "contain",
            filter: "invert(0.28)",
          }}
        />
        <div
          style={{
            fontSize: 108,
            fontWeight: 800,
            letterSpacing: "-0.035em",
            lineHeight: 1.05,
            background: "linear-gradient(180deg, #111111 0%, #3F3F46 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Ingeniería de Harness
        </div>
      </div>

      {/* 3D-Tilted Glass Card */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: 560,
          transform: `translateX(-50%) translateY(${cardRise + cardExitY}px) perspective(1100px) rotateX(${cardTilt}deg)`,
          transformOrigin: "50% 0%",
          width: 1060,
          borderRadius: 34,
          background:
            "linear-gradient(180deg, rgba(255, 255, 255, 0.96) 0%, rgba(244, 244, 245, 0.92) 100%)",
          backdropFilter: "blur(16px)",
          border: "1.5px solid rgba(17, 17, 17, 0.14)",
          boxShadow: "inset 0 1.5px 0 #FFFFFF",
          padding: "38px 46px 60px",
          boxSizing: "border-box",
        }}
      >
        {/* Specular Top Edge Highlight */}
        <div
          style={{
            position: "absolute",
            top: -1,
            right: 90,
            width: 200,
            height: 2.5,
            background:
              "linear-gradient(90deg, transparent, #111111, #71717A, transparent)",
            borderRadius: 99,
            opacity: 0.38,
          }}
        />
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingBottom: 28,
            borderBottom: "1px solid #E5E7EB",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <SearchMagnifierIcon size={28} color="#71717A" />
            <span
              style={{
                fontSize: 30,
                color: "#737373",
                fontStyle: "italic",
              }}
            >
              ¿Cómo diseñamos tu harness IA?...
            </span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "12px 26px",
              borderRadius: 12,
              border: "1px solid #111111",
              background: "#111111",
            }}
          >
            <AskAiSparkleIcon size={22} color="#FFFFFF" />
            <span style={{ fontSize: 22, fontWeight: 500, color: "#FFFFFF" }}>
              Consultar
            </span>
          </div>
        </div>

        <div style={{ marginTop: 28, display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: "50%",
                border: "1.5px solid #D4D4D8",
                background: "#F9FAFB",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#71717A",
                fontSize: 18,
              }}
            >
              ○
            </div>
            <div
              style={{
                padding: "14px 26px",
                borderRadius: 12,
                border: "1px solid #E5E7EB",
                background: "#F9FAFB",
                fontSize: 24,
                color: "#111111",
              }}
            >
              ¿Por qué GLYNNE es líder creando harness para IA?
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "flex-start", gap: 18, opacity: 0.82 }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: "50%",
                background: "#111111",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#FFFFFF",
                fontSize: 15,
                fontWeight: 600,
              }}
            >
              IA
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <span style={{ fontSize: 24, color: "#111111", fontWeight: 500 }}>
                Somos la ingeniería líder en harness empresariales:
              </span>
              <span style={{ fontSize: 21, color: "#52525B" }}>
                1. Creamos el entorno exacto para cualquier modelo en:
              </span>
              <div
                style={{
                  alignSelf: "flex-start",
                  padding: "10px 20px",
                  borderRadius: 8,
                  background: "#F4F4F5",
                  border: "1px solid #E4E4E7",
                  fontFamily: "monospace",
                  fontSize: 20,
                  color: "#111111",
                }}
              >
                axglynne.com
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════════════════════════════════════
 * BEAT 2: Search Pill + 3 Stacked Cards + Cursor Click + Deep Zoom into Ask AI
 * ═══════════════════════════════════════════════════════════════════════════ */
export const Beat2StackedSearch: React.FC<{ localFrame: number }> = ({
  localFrame,
}) => {
  const rise = (start: number, end: number, dist: number) =>
    interpolate(localFrame, [start, end], [dist, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });

  const fade = (start: number, end: number) =>
    interpolate(localFrame, [start, end], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  const c1Rise = rise(2, 24, 520);
  const c2Rise = rise(10, 32, 560);
  const c3Rise = rise(18, 40, 600);
  const c4Rise = rise(26, 48, 640);
  const c5Rise = rise(34, 56, 680);

  const handoffOpacity = interpolate(localFrame, [86, 96], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const stackBadge = (dark = false) => (
    <div
      style={{
        width: 34,
        height: 34,
        borderRadius: "50%",
        background: dark ? "#FFFFFF" : "#111111",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      <img
        src={staticFile("GLYNNE.svg")}
        style={{
          width: 22,
          height: 22,
          objectFit: "contain",
          filter: dark ? "brightness(0)" : "brightness(0) invert(1)",
        }}
      />
    </div>
  );

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: "transparent",
        overflow: "hidden",
        fontFamily: FONT_FAMILY,
        opacity: handoffOpacity,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* 5 Centered Stacked 3D-Tilted Cards */}
      <div
        style={{
          position: "relative",
          width: 920,
          height: 820,
          display: "flex",
          justifyContent: "center",
        }}
      >
        {/* Card 1 (Backmost): GLYNNE Harness Core */}
        <div
          style={{
            position: "absolute",
            top: c1Rise,
            width: 670,
            height: 110,
            borderRadius: "22px 22px 0 0",
            background: "#F4F4F5",
            border: "1.5px solid #E4E4E7",
            padding: "18px 26px",
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            boxSizing: "border-box",
            opacity: fade(2, 12),
            transform: "perspective(1000px) rotateX(10deg)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            {stackBadge(false)}
            <span style={{ fontSize: 21, fontWeight: 600, color: "#111111" }}>
              GLYNNE Harness Core
            </span>
          </div>
          <span
            style={{
              fontSize: 13,
              fontWeight: 600,
              color: "#71717A",
              background: "#FFFFFF",
              border: "1px solid #E4E4E7",
              padding: "5px 12px",
              borderRadius: 999,
            }}
          >
            Arquitectura Base
          </span>
        </div>

        {/* Card 2: Reglas & Validación Determinista */}
        <div
          style={{
            position: "absolute",
            top: 72 + c2Rise,
            width: 720,
            height: 115,
            borderRadius: "22px 22px 0 0",
            background: "#FFFFFF",
            border: "1.5px solid #E5E7EB",
            boxShadow: "0 -8px 28px rgba(17, 17, 17, 0.06)",
            padding: "18px 26px",
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            boxSizing: "border-box",
            opacity: fade(10, 20),
            transform: "perspective(1000px) rotateX(9deg)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            {stackBadge(false)}
            <span style={{ fontSize: 22, fontWeight: 600, color: "#111111" }}>
              Reglas & Validación Determinista
            </span>
          </div>
          <span
            style={{
              fontSize: 13,
              fontWeight: 600,
              color: "#111111",
              background: "#F4F4F5",
              padding: "5px 12px",
              borderRadius: 999,
            }}
          >
            Reglas Exactas
          </span>
        </div>

        {/* Card 3: Orquestador de Harness */}
        <div
          style={{
            position: "absolute",
            top: 146 + c3Rise,
            opacity: fade(18, 28),
            transform: "perspective(1000px) rotateX(8deg)",
          }}
        >
          <DoksGreenHeaderCard width={770} />
        </div>

        {/* Card 4: Ajuste al Modelo Específico */}
        <div
          style={{
            position: "absolute",
            top: 220 + c4Rise,
            width: 820,
            height: 120,
            borderRadius: "24px 24px 0 0",
            background: "linear-gradient(180deg, #FAFAFA 0%, #F4F4F5 100%)",
            border: "1.5px solid #D4D4D8",
            boxShadow: "0 -12px 32px rgba(17, 17, 17, 0.08)",
            padding: "20px 28px",
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            boxSizing: "border-box",
            opacity: fade(26, 36),
            transform: "perspective(1000px) rotateX(7deg)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            {stackBadge(false)}
            <span style={{ fontSize: 22, fontWeight: 600, color: "#111111" }}>
              Ajuste al Modelo Específico
            </span>
          </div>
          <span
            style={{
              fontSize: 13,
              fontWeight: 600,
              color: "#52525B",
              background: "#FFFFFF",
              border: "1px solid #E4E4E7",
              padding: "5px 12px",
              borderRadius: 999,
            }}
          >
            OpenAI · Anthropic · Gemini · Local
          </span>
        </div>

        {/* Card 5 (Front Hero Card): GLYNNE Harness Engine */}
        <div
          style={{
            position: "absolute",
            top: 294 + c5Rise,
            opacity: fade(34, 44),
            transform: "perspective(1000px) rotateX(5deg)",
          }}
        >
          <DoksInlineCard width={870} />
        </div>
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════════════════════════════════════
 * BEAT 3: Morphing Glowing Bar → User Bubble + Expanding AI Stream + 3D Pull-Out
 * ═══════════════════════════════════════════════════════════════════════════ */
export const Beat3ChatStream: React.FC<{ localFrame: number }> = ({
  localFrame,
}) => {
  const { fps } = useVideoConfig();

  // Morph progress: 0 (bright glowing mint-cyan bar) → 1 (dark bordered User bubble)
  const morph = interpolate(localFrame, [10, 26], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const barScaleIn = interpolate(localFrame, [0, 10], [1.18, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const aiExpand = spring({
    frame: Math.max(0, localFrame - 28),
    fps,
    config: { damping: 20, stiffness: 120 },
  });

  const step1Opacity = interpolate(localFrame, [42, 54], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const codeOpacity = interpolate(localFrame, [58, 72], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Kinetic 3D swing-out to Beat 4 (frames 86..102)
  const exitSwing = interpolate(localFrame, [86, 102], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });

  const containerScale = barScaleIn * (1 - exitSwing * 0.25);
  const containerRotY = exitSwing * -26;
  const containerX = exitSwing * -620;

  const gridCols = [220, 520, 820, 1120, 1420, 1720];
  const gridRows = [180, 440, 700, 940];

  const barTop = interpolate(morph, [0, 1], [440, 260]);
  const barHeight = interpolate(morph, [0, 1], [175, 112]);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: "transparent",
        overflow: "hidden",
        fontFamily: FONT_FAMILY,
        opacity: 1 - exitSwing * 0.85,
      }}
    >
      {/* Subtle Tech Grid + Diamond Intersection Markers */}
      <svg
        width="1920"
        height="1080"
        style={{ position: "absolute", inset: 0, opacity: 0.85 }}
      >
        {gridCols.map((x) => (
          <line
            key={`vc-${x}`}
            x1={x}
            y1={0}
            x2={x}
            y2={1080}
            stroke="rgba(17, 17, 17, 0.08)"
            strokeWidth="1"
          />
        ))}
        {gridRows.map((y) => (
          <line
            key={`hr-${y}`}
            x1={0}
            y1={y}
            x2={1920}
            y2={y}
            stroke="rgba(17, 17, 17, 0.08)"
            strokeWidth="1"
          />
        ))}
        {gridCols.map((x) =>
          gridRows.map((y) => (
            <rect
              key={`dia-${x}-${y}`}
              x={x - 6}
              y={y - 6}
              width={12}
              height={12}
              fill="rgba(17, 17, 17, 0.11)"
              transform={`rotate(45 ${x} ${y})`}
            />
          ))
        )}
      </svg>

      {/* Center Soft Atmospheric Radial Halo */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "44%",
          width: 1100,
          height: 620,
          transform: "translate(-50%, -50%)",
          background:
            "radial-gradient(circle, rgba(17, 17, 17, 0.07) 0%, rgba(113, 113, 122, 0.03) 48%, transparent 75%)",
          filter: "blur(55px)",
        }}
      />

      {/* Morphing Chat Container */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: barTop,
          width: 1020,
          transform: `translateX(-50%) translateX(${containerX}px) perspective(1200px) rotateY(${containerRotY}deg) scale(${containerScale})`,
          display: "flex",
          flexDirection: "column",
          gap: 44,
        }}
      >
        {/* User Prompt Row (morphs seamlessly from dark pill bar) */}
        <div style={{ display: "flex", alignItems: "center", gap: 36 }}>
          <div
            style={{
              width: 82,
              height: 82,
              borderRadius: "50%",
              border: "1.5px solid #D4D4D8",
              background: "#F4F4F5",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 8px 24px rgba(17, 17, 17, 0.06)",
              flexShrink: 0,
            }}
          >
            {morph < 0.45 ? (
              <AskAiSparkleIcon size={34} color="#111111" />
            ) : (
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="8.5" r="3.6" stroke="#111111" strokeWidth="1.7" />
                <path
                  d="M5 20C6.2 16.5 8.8 14.8 12 14.8C15.2 14.8 17.8 16.5 19 20"
                  stroke="#111111"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </div>

          <div
            style={{
              position: "relative",
              flex: 1,
              height: barHeight,
              borderRadius: 16,
              background: "#FFFFFF",
              border: "1.8px solid #111111",
              boxShadow: `0 16px ${interpolate(morph, [0, 1], [48, 30])}px rgba(17, 17, 17, ${interpolate(morph, [0, 1], [0.16, 0.08])})`,
              display: "flex",
              alignItems: "center",
              padding: "0 44px",
              overflow: "hidden",
              boxSizing: "border-box",
            }}
          >
            {/* Dark monochrome gradient overlay that fades away as text appears */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(90deg, #111111 0%, #27272A 100%)",
                opacity: 1 - morph,
              }}
            />
            <span
              style={{
                position: "relative",
                fontSize: 36,
                fontWeight: 400,
                color: "#111111",
                letterSpacing: "-0.015em",
                opacity: interpolate(morph, [0.45, 1], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              }}
            >
              ¿Cómo creamos y ajustamos tu harness en GLYNNE?
            </span>
          </div>
        </div>

        {/* AI Response Row */}
        {localFrame >= 24 && (
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: 36,
              opacity: aiExpand,
              transform: `translateY(${(1 - aiExpand) * 26}px)`,
            }}
          >
            <div
              style={{
                width: 82,
                height: 82,
                borderRadius: "50%",
                background: "#111111",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 10px 26px rgba(17, 17, 17, 0.16)",
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  padding: "4px 8px",
                  borderRadius: 6,
                  border: "1.5px solid #FFFFFF",
                  color: "#FFFFFF",
                  fontSize: 18,
                  fontWeight: 700,
                }}
              >
                IA
              </div>
            </div>

            <div
              style={{
                flex: 1,
                padding: "40px 44px 54px",
                borderRadius: 16,
                background:
                  "linear-gradient(180deg, rgba(255, 255, 255, 0.96) 0%, rgba(249, 250, 251, 0.92) 100%)",
                backdropFilter: "blur(14px)",
                border: "1.5px solid rgba(17, 17, 17, 0.12)",
                boxShadow:
                  "0 24px 64px rgba(17, 17, 17, 0.12), 0 6px 18px rgba(17, 17, 17, 0.06), inset 0 1.5px 0 #FFFFFF",
                display: "flex",
                flexDirection: "column",
                gap: 26,
              }}
            >
              <div style={{ fontSize: 34, fontWeight: 600, color: "#111111" }}>
                La mejor ingeniería creando harness para IA:
              </div>

              <div
                style={{
                  opacity: step1Opacity,
                  fontSize: 31,
                  lineHeight: 1.5,
                  color: "#52525B",
                }}
              >
                1. Diseñamos reglas exactas y ajustamos tu modelo
                <br />
                desplegando directamente desde:
              </div>

              <div
                style={{
                  opacity: codeOpacity,
                  alignSelf: "flex-start",
                  padding: "16px 26px",
                  borderRadius: 12,
                  background: "#F4F4F5",
                  border: "1px solid #E4E4E7",
                  fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                  fontSize: 28,
                  color: "#111111",
                }}
              >
                axglynne.com
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════════════════════════════════════
 * BEAT 6: Split Reveal ("El futuro de tu empresa ya está aquí")
 * ═══════════════════════════════════════════════════════════════════════════ */
export const Beat6Finale: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const { fps } = useVideoConfig();

  const scaleIn = spring({
    frame: localFrame,
    fps,
    config: { damping: 16, stiffness: 130 },
  });

  const splitReveal = spring({
    frame: Math.max(0, localFrame - 8),
    fps,
    config: { damping: 18, stiffness: 120 },
  });
  const phase1Opacity = interpolate(localFrame, [4, 16, 66, 80], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: "transparent",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: FONT_FAMILY,
      }}
    >
      {/* Subtle bottom horizon wash */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          bottom: -140,
          width: 1920,
          height: 300,
          transform: "translateX(-50%)",
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(17, 17, 17, 0.08) 0%, transparent 72%)",
          filter: "blur(38px)",
        }}
      />

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 18,
          transform: `scale(${0.86 + scaleIn * 0.14})`,
        }}
      >
        <span
          style={{
            fontSize: 60,
            fontWeight: 500,
            letterSpacing: "-0.02em",
            opacity: phase1Opacity,
            transform: `translateX(${(1 - splitReveal) * 80}px)`,
            whiteSpace: "nowrap",
          }}
        >
          <span style={{ color: "#737373" }}>El futuro de tu </span>
          <span style={{ color: "#111111", fontWeight: 700 }}>empresa</span>
        </span>

        <span
          style={{
            fontSize: 60,
            fontWeight: 500,
            letterSpacing: "-0.02em",
            color: "#111111",
            opacity: phase1Opacity,
            transform: `translateX(${-(1 - splitReveal) * 80}px)`,
            whiteSpace: "nowrap",
          }}
        >
          ya está aquí
        </span>
      </div>
    </div>
  );
};
