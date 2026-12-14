import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import Topography from "../../effects/Topography";

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

interface CrmMessageItem {
  company: string;
  ticket: string;
  preview: string;
  time: string;
  badge: string;
  unread?: boolean;
  selected?: boolean;
}

const CRM_MESSAGES: CrmMessageItem[] = [
  {
    company: "Solis Group",
    ticket: "#4821",
    preview: "The exact same proposal was sent twice to the client.",
    time: "2m",
    badge: "DUPLICATE",
    unread: true,
    selected: true,
  },
  {
    company: "Andean Alliance",
    ticket: "#4819",
    preview: "Still waiting since yesterday for a shipping confirmation.",
    time: "11m",
    badge: "DELAY 4H",
    unread: true,
  },
  {
    company: "South Freight",
    ticket: "#4815",
    preview: "The file exported from the system arrived with empty fields.",
    time: "19m",
    badge: "MANUAL",
    unread: true,
  },
  {
    company: "Beta Engineering",
    ticket: "#4812",
    preview: "The bot replied without checking available inventory.",
    time: "28m",
    badge: "NO DATA",
    unread: true,
  },
  {
    company: "Austral Capital",
    ticket: "#4809",
    preview: "Has anyone validated the pending compliance files yet?",
    time: "36m",
    badge: "BLOCKED",
  },
  {
    company: "Urban Commerce",
    ticket: "#4804",
    preview: "Still requires human sign-off before issuing the invoice.",
    time: "44m",
    badge: "PENDING",
  },
  {
    company: "Prisma Manufacturing",
    ticket: "#4798",
    preview: "340 customer records are waiting to be updated.",
    time: "1h",
    badge: "QUEUE +99",
  },
];

const EXTRA_QUEUE_MESSAGES: CrmMessageItem[] = [
  ...CRM_MESSAGES,
  {
    company: "West Grid Corp",
    ticket: "#4795",
    preview: "The assistant hallucinated a price missing from the catalog.",
    time: "1h",
    badge: "HALLUCINATION",
  },
  {
    company: "Rios Agroindustries",
    ticket: "#4791",
    preview: "Warehouse stock still needs manual spreadsheet reconciliation.",
    time: "1h",
    badge: "MANUAL SHEET",
  },
  {
    company: "Nexus Systems",
    ticket: "#4788",
    preview: "The agent lacks connected permissions to close the ticket.",
    time: "2h",
    badge: "NO ACCESS",
  },
  {
    company: "Central Bank",
    ticket: "#4782",
    preview: "Blocked by privacy policies when relying on external cloud.",
    time: "2h",
    badge: "RESTRICTED",
  },
  {
    company: "North Supply Co",
    ticket: "#4779",
    preview: "Another email sent without reading the client's history.",
    time: "3h",
    badge: "REWORK",
  },
  {
    company: "United Fibers",
    ticket: "#4774",
    preview: "Team overwhelmed: 86 quotes waiting for review.",
    time: "3h",
    badge: "OVERLOADED",
  },
  {
    company: "BioHealth Corp",
    ticket: "#4769",
    preview: "Formatting error when copying records from legacy ERP.",
    time: "4h",
    badge: "ERP ERROR",
  },
  {
    company: "K Imports Ltd",
    ticket: "#4761",
    preview: "How much longer to approve our commercial agreement?",
    time: "5h",
    badge: "WAIT 5H",
  },
];

export const AxPlatformShowcaseScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames, width, height } = useVideoConfig();
  const isVertical = height > width;

  const safeDuration = Math.max(60, durationInFrames);
  const f = (frame / safeDuration) * 300;

  const sceneOpacity = interpolate(f, [0, 12, 286, 300], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const beatCascadeOp = interpolate(f, [0, 14, 148, 162], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const beat3Op = interpolate(f, [152, 166, 286, 300], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const sp = (delay: number, damping = 18, stiffness = 110) =>
    spring({
      frame: Math.max(0, frame - (delay / 300) * safeDuration),
      fps,
      config: { damping, stiffness, mass: 0.9 },
    });

  const orbitSp = sp(156, 18, 105);
  const orbitRot = interpolate(f, [152, 300], [0, 65], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#FFFFFF",
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
        overflow: "hidden",
        opacity: sceneOpacity,
      }}
    >
      {/* Static Topography Background matching Video 20 / Video 2 */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "#FFFFFF",
          overflow: "hidden",
          pointerEvents: "none",
        }}
      >
        <div style={{ width: "100%", height: "100%", opacity: 0.36 }}>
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
      </div>

      {/* ================= BEAT 2: Cascada Infinita de Cola Ineficiente ================= */}
      {beatCascadeOp > 0.01 && (
        <AbsoluteFill
          style={{
            opacity: beatCascadeOp,
            overflow: "hidden",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            style={{
              width: isVertical ? 780 : 1680,
              height: isVertical ? 1520 : 1080,
              display: "grid",
              gridTemplateColumns: isVertical ? "1fr" : "1fr 1fr 1fr",
              gap: isVertical ? 20 : 24,
              maskImage:
                "linear-gradient(to bottom, transparent 0%, black 14%, black 86%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, transparent 0%, black 14%, black 86%, transparent 100%)",
            }}
          >
            {(isVertical ? [0] : [0, 1, 2]).map((colIdx) => {
              const colCards = [...EXTRA_QUEUE_MESSAGES, ...EXTRA_QUEUE_MESSAGES];
              const dir = colIdx === 1 ? 1 : -1;
              const speed = colIdx === 1 ? 6.5 : 8.2;
              const offsetY =
                dir * ((f - 74) * speed) + (colIdx === 1 ? -950 : -120);

              return (
                <div
                  key={`cascade-col-${colIdx}`}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 16,
                    transform: `translateY(${offsetY}px)`,
                  }}
                >
                  {colCards.map((msg, cardIdx) => {
                    const cardEnter = sp(
                      74 + (cardIdx % 8) * 3 + colIdx * 4,
                      18,
                      120
                    );
                    return (
                      <div
                        key={`c-${colIdx}-${cardIdx}`}
                        style={{
                          padding: isVertical ? "22px 26px" : "18px 20px",
                          borderRadius: isVertical ? 14 : 10,
                          backgroundColor: "#FFFFFF",
                          border: "1px solid #E5E7EB",
                          boxShadow: "0 8px 24px rgba(0, 0, 0, 0.04)",
                          opacity: clamp(cardEnter * 1.4, 0, 1),
                          transform: `scale(${interpolate(cardEnter, [0, 1], [0.95, 1])})`,
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: isVertical ? 10 : 8,
                            }}
                          >
                            <span
                              style={{
                                width: isVertical ? 8 : 6,
                                height: isVertical ? 8 : 6,
                                borderRadius: "50%",
                                backgroundColor: "#111111",
                              }}
                            />
                            <span
                              style={{
                                fontSize: isVertical ? 20 : 14,
                                fontWeight: 700,
                                color: "#111111",
                              }}
                            >
                              {msg.company}
                            </span>
                            <span
                              style={{
                                fontSize: isVertical ? 15 : 11,
                                color: "#6B7280",
                                fontFamily: "ui-monospace, monospace",
                              }}
                            >
                              {msg.ticket}
                            </span>
                          </div>
                          <span
                            style={{
                              padding: isVertical ? "4px 10px" : "2px 7px",
                              borderRadius: 4,
                              backgroundColor: "#111111",
                              color: "#FFFFFF",
                              fontSize: isVertical ? 13 : 10,
                              fontWeight: 700,
                              fontFamily: "ui-monospace, monospace",
                            }}
                          >
                            {msg.badge}
                          </span>
                        </div>
                        <div
                          style={{
                            marginTop: isVertical ? 10 : 8,
                            fontSize: isVertical ? 19 : 13.5,
                            color: "#4B5563",
                            lineHeight: 1.4,
                          }}
                        >
                          {msg.preview}
                        </div>
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>

          {/* Clean Monochrome Center Statement */}
          <div
            style={{
              position: "absolute",
              maxWidth: isVertical ? 800 : undefined,
              padding: isVertical ? "28px 32px" : "22px 40px",
              borderRadius: isVertical ? 16 : 12,
              backgroundColor: "rgba(255, 255, 255, 0.96)",
              border: "1px solid #111111",
              boxShadow: "0 24px 60px rgba(0, 0, 0, 0.1)",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                fontSize: isVertical ? 15 : 12,
                letterSpacing: "0.16em",
                color: "#6B7280",
              }}
            >
              /// ENDLESS QUEUE · LIMITED CONNECTION
            </div>
            <div
              style={{
                marginTop: 8,
                fontSize: isVertical ? 36 : 34,
                fontWeight: 700,
                letterSpacing: "-0.025em",
                color: "#111111",
              }}
            >
              High operating costs and zero independence
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* ================= BEAT 4: Concentric Orbital Rings "¿Qué IA usar?" ================= */}
      {beat3Op > 0.01 && (() => {
        const cx = isVertical ? 450 : 960;
        const cy = isVertical ? 800 : 540;
        const ringScale = isVertical ? 0.76 : 1;
        const logoMult = isVertical ? 1.12 : 1;
        return (
        <AbsoluteFill
          style={{
            opacity: beat3Op,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <svg
            viewBox={isVertical ? "0 0 900 1600" : "0 0 1920 1080"}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
            }}
          >
            <g transform={`rotate(${orbitRot} ${cx} ${cy})`}>
              <circle
                cx={cx}
                cy={cy}
                r={215 * ringScale * orbitSp}
                fill="none"
                stroke="#111111"
                strokeWidth={1.4}
              />
              <circle
                cx={cx}
                cy={cy}
                r={365 * ringScale * orbitSp}
                fill="none"
                stroke="#9CA3AF"
                strokeWidth={1.1}
                strokeDasharray="240 80 140 60"
              />
              <circle
                cx={cx}
                cy={cy}
                r={520 * ringScale * orbitSp}
                fill="none"
                stroke="#D1D5DB"
                strokeWidth={0.9}
                strokeDasharray="300 120"
              />
            </g>
          </svg>

          <div
            style={{
              textAlign: "center",
              transform: `scale(${0.9 + orbitSp * 0.1})`,
              maxWidth: isVertical ? 320 : 380,
            }}
          >
            <div
              style={{
                fontSize: isVertical ? 46 : 48,
                fontWeight: 700,
                letterSpacing: "-0.03em",
                color: "#111111",
                lineHeight: 1.08,
              }}
            >
              Which model to choose?
            </div>
            <div
              style={{
                marginTop: 8,
                fontSize: isVertical ? 24 : 22,
                fontWeight: 400,
                letterSpacing: "-0.01em",
                color: "#6B7280",
              }}
            >
              The flaw is not in the engine.
            </div>
          </div>

          {/* All exact AI model SVGs (top & open-source/free from Video 21) without containers */}
          {[
            {
              angle: -135 + orbitRot * 0.6,
              r: 340,
              src: "logosAlfa/openai.svg",
              w: 130,
              h: 52,
              filter: "brightness(0)",
            },
            {
              angle: -45 + orbitRot * 0.6,
              r: 340,
              src: "logosAlfa/anthropic.svg",
              w: 135,
              h: 48,
              filter: "brightness(0)",
            },
            {
              angle: 45 + orbitRot * 0.6,
              r: 340,
              src: "logosAlfa/google.svg",
              w: 120,
              h: 48,
              filter: "brightness(0)",
            },
            {
              angle: 135 + orbitRot * 0.6,
              r: 340,
              src: "logosAlfa/x.svg",
              w: 54,
              h: 54,
              filter: "brightness(0)",
            },
            {
              angle: -90 + orbitRot * 0.4,
              r: 505,
              src: "logosIA/images (3).svg",
              w: 76,
              h: 76,
              filter: "brightness(0)",
            },
            {
              angle: -30 + orbitRot * 0.4,
              r: 505,
              src: "logosIA/images (4).svg",
              w: 76,
              h: 76,
              filter: "brightness(0)",
            },
            {
              angle: 30 + orbitRot * 0.4,
              r: 505,
              src: "logosIA/images (5).svg",
              w: 76,
              h: 76,
              filter: "brightness(0)",
            },
            {
              angle: 90 + orbitRot * 0.4,
              r: 505,
              src: "logosIA/images (6).svg",
              w: 76,
              h: 76,
              filter: "brightness(0)",
            },
            {
              angle: 150 + orbitRot * 0.4,
              r: 505,
              src: "logosIA/images (7).svg",
              w: 76,
              h: 76,
              filter: "brightness(0)",
            },
            {
              angle: 210 + orbitRot * 0.4,
              r: 505,
              src: "logosIA/images (8).svg",
              w: 76,
              h: 76,
              filter: "brightness(0)",
            },
          ].map((node, idx) => {
            const rad = (node.angle * Math.PI) / 180;
            const nx = cx + Math.cos(rad) * node.r * ringScale * orbitSp;
            const ny = cy + Math.sin(rad) * node.r * ringScale * orbitSp;
            const w = node.w * logoMult;
            const h = node.h * logoMult;
            return (
              <img
                key={`orb-logo-${idx}`}
                src={staticFile(node.src)}
                style={{
                  position: "absolute",
                  left: nx - w / 2,
                  top: ny - h / 2,
                  width: w,
                  height: h,
                  objectFit: "contain",
                  filter: node.filter,
                }}
              />
            );
          })}
        </AbsoluteFill>
        );
      })()}
    </AbsoluteFill>
  );
};
