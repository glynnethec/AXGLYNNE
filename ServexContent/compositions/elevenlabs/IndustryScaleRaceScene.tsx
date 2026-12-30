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

const BASE = 330;
const easeOut = Easing.bezier(0.22, 1, 0.36, 1);
const FONT_SANS = 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';

/** Minimalist monochrome person icon for the headcount matrix */
const PersonSilhouette: React.FC<{ active: boolean; emphasis?: boolean }> = ({
  active,
  emphasis = false,
}) => (
  <svg width="30" height="36" viewBox="0 0 28 34">
    <circle
      cx="14"
      cy="8"
      r="4.5"
      fill={active ? (emphasis ? "#111111" : "#27272A") : "#E4E4E7"}
    />
    <path
      d="M5.5 29 C5.5 21.5 9.2 17 14 17 C18.8 17 22.5 21.5 22.5 29 Z"
      fill={active ? (emphasis ? "#111111" : "#27272A") : "#E4E4E7"}
    />
  </svg>
);

export const IndustryScaleRaceScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const safeDuration = Math.max(90, durationInFrames);
  const f = (frame / safeDuration) * BASE;

  // Global scene fade
  const sceneOpacity = interpolate(f, [0, 12, BASE - 14, BASE], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // =========================================================================
  // BEAT 1 (0..112): Headcount Army ("ejército de personas" en Servex / Riverstone)
  // =========================================================================
  const beat1Opacity = interpolate(f, [0, 14, 96, 112], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const beat1Y = interpolate(
    spring({ frame: f, fps, config: { damping: 20, stiffness: 140 } }),
    [0, 1],
    [22, 0]
  );

  const totalOperators = 48; // 3 rows x 16 cols
  const activeOperators = Math.min(
    totalOperators,
    Math.max(
      1,
      Math.floor(
        interpolate(f, [14, 86], [1, totalOperators], {
          easing: easeOut,
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      )
    )
  );

  // =========================================================================
  // BEAT 2 (108..228): Linear Scale Trap (Equipo más grande = Contratos de valor)
  // =========================================================================
  const beat2Opacity = interpolate(f, [108, 122, 212, 228], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const beat2Spring = spring({
    frame: Math.max(0, f - 108),
    fps,
    config: { damping: 20, stiffness: 140 },
  });

  const pillars = [
    {
      step: "01",
      title: "Larger team",
      metric: "+ Operations staff",
      detail: "More analysts and designers dedicated to editing catalogues manually.",
      delay: 118,
    },
    {
      step: "02",
      title: "More clients & catalogues",
      metric: "+ Volume & SKUs",
      detail: "Greater capacity to absorb brands, product lines, and updates.",
      delay: 134,
    },
    {
      step: "03",
      title: "Higher-value contracts",
      metric: "+ Enterprise accounts",
      detail: "Whoever absorbs more operational load wins the largest deals.",
      delay: 150,
    },
  ];

  // =========================================================================
  // BEAT 3 (224..330): Endless Race ("Una carrera interminable por liderar la industria")
  // =========================================================================
  const beat3Opacity = interpolate(f, [224, 238, 314, 330], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const beat3Spring = spring({
    frame: Math.max(0, f - 224),
    fps,
    config: { damping: 20, stiffness: 135 },
  });

  // Smooth continuous loop progress for the infinity track pulse
  const loopAngle = ((f - 224) * 0.065) % (Math.PI * 2);
  const dot1X = 360 + 210 * Math.cos(loopAngle);
  const dot1Y = 120 + 78 * Math.sin(loopAngle * 2) * 0.65;
  const dot2X = 360 + 210 * Math.cos(loopAngle + Math.PI);
  const dot2Y = 120 + 78 * Math.sin((loopAngle + Math.PI) * 2) * 0.65;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#FFFFFF",
        fontFamily: FONT_SANS,
        color: "#111111",
        opacity: sceneOpacity,
        overflow: "hidden",
      }}
    >
      {/* Subtle monochrome architectural topography background */}
      <div style={{ position: "absolute", inset: 0, opacity: 0.24, pointerEvents: "none" }}>
        <Topography
          lightMode
          color="#8A8A94"
          lineCount={16}
          lineWidth={1.1}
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
          scale={0.72}
          opacity={0.32}
          markers="plus"
          style={{ width: "100%", height: "100%" }}
        />
      </div>

      {/* =================================================================== */}
      {/* BEAT 1: HEADCOUNT ARMY                                              */}
      {/* =================================================================== */}
      {beat1Opacity > 0.01 && (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            padding: "0 110px",
            opacity: beat1Opacity,
            transform: `translateY(${beat1Y}px)`,
          }}
        >
          {/* Eyebrow */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "8px 18px",
              borderRadius: 999,
              border: "1px solid #D4D4D8",
              backgroundColor: "#FAFAFA",
              fontSize: 14,
              fontWeight: 500,
              letterSpacing: "0.09em",
              textTransform: "uppercase",
              color: "#3F3F46",
              marginBottom: 28,
            }}
          >
            <span style={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: "#111111" }} />
            <span>The bottleneck · Servex · Riverstone</span>
          </div>

          {/* Headline */}
          <div
            style={{
              fontSize: 64,
              fontWeight: 300,
              letterSpacing: "-0.03em",
              lineHeight: 1.14,
              textAlign: "center",
              color: "#111111",
              maxWidth: 1380,
              marginBottom: 46,
            }}
          >
            Operating these processes requires an{" "}
            <span
              style={{
                fontWeight: 400,
                borderBottom: "2px solid #111111",
                paddingBottom: 2,
              }}
            >
              army of people
            </span>
          </div>

          {/* Minimalist Headcount Matrix Card */}
          <div
            style={{
              width: 1180,
              backgroundColor: "rgba(255, 255, 255, 0.94)",
              border: "1.5px solid #E4E4E7",
              borderRadius: 20,
              padding: "30px 38px",
              boxShadow: "0 20px 60px rgba(0, 0, 0, 0.06)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 24,
                paddingBottom: 16,
                borderBottom: "1px solid #F4F4F5",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <span style={{ fontSize: 14, fontWeight: 500, letterSpacing: "0.06em", textTransform: "uppercase", color: "#52525B" }}>
                  Required manual operational capacity
                </span>
                <span style={{ fontSize: 13, fontWeight: 400, color: "#71717A", backgroundColor: "#F4F4F5", padding: "3px 10px", borderRadius: 999 }}>
                  Catalogues · Pricing · Options · Validation
                </span>
              </div>
              <div style={{ fontSize: 28, fontWeight: 400, letterSpacing: "-0.025em", color: "#111111" }}>
                {activeOperators}
                <span style={{ fontSize: 16, fontWeight: 300, color: "#71717A", marginLeft: 6 }}>
                  active operators
                </span>
              </div>
            </div>

            {/* 3 x 16 Operator Grid */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(16, 1fr)",
                gap: "16px 12px",
                justifyItems: "center",
              }}
            >
              {Array.from({ length: totalOperators }).map((_, i) => {
                const isActive = i < activeOperators;
                const isLatest = i === activeOperators - 1;
                return (
                  <div
                    key={i}
                    style={{
                      transform: isLatest ? "scale(1.16)" : "scale(1)",
                      opacity: isActive ? 1 : 0.45,
                    }}
                  >
                    <PersonSilhouette active={isActive} emphasis={isLatest} />
                  </div>
                );
              })}
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* =================================================================== */}
      {/* BEAT 2: LINEAR SCALE TRAP (BIGGER TEAM = BIGGER CONTRACTS)          */}
      {/* =================================================================== */}
      {beat2Opacity > 0.01 && (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            padding: "0 96px",
            opacity: beat2Opacity,
            transform: `translateY(${(1 - beat2Spring) * 20}px)`,
          }}
        >
          <div
            style={{
              fontSize: 14,
              fontWeight: 500,
              letterSpacing: "0.09em",
              textTransform: "uppercase",
              color: "#71717A",
              marginBottom: 18,
            }}
          >
            The rule of the legacy model
          </div>

          <div
            style={{
              fontSize: 58,
              fontWeight: 300,
              letterSpacing: "-0.03em",
              lineHeight: 1.16,
              textAlign: "center",
              color: "#111111",
              maxWidth: 1440,
              marginBottom: 52,
            }}
          >
            With legacy tech, the largest team captures the highest-value contracts.
          </div>

          {/* 3 Connected Editorial Cards */}
          <div
            style={{
              display: "flex",
              alignItems: "stretch",
              justifyContent: "center",
              gap: 24,
              width: "100%",
              maxWidth: 1540,
            }}
          >
            {pillars.map((item, idx) => {
              const cardSpring = spring({
                frame: Math.max(0, f - item.delay),
                fps,
                config: { damping: 18, stiffness: 135 },
              });
              const cardOpacity = interpolate(f, [item.delay, item.delay + 12], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });

              return (
                <React.Fragment key={item.step}>
                  <div
                    style={{
                      flex: 1,
                      backgroundColor: idx === 2 ? "#111111" : "#FFFFFF",
                      color: idx === 2 ? "#FFFFFF" : "#111111",
                      border: idx === 2 ? "1.5px solid #111111" : "1.5px solid #D4D4D8",
                      borderRadius: 20,
                      padding: "32px 30px",
                      boxShadow:
                        idx === 2
                          ? "0 24px 60px rgba(0, 0, 0, 0.16)"
                          : "0 14px 40px rgba(0, 0, 0, 0.05)",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      opacity: cardOpacity,
                      transform: `translateY(${(1 - cardSpring) * 26}px)`,
                    }}
                  >
                    <div>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          marginBottom: 20,
                        }}
                      >
                        <span
                          style={{
                            fontSize: 13,
                            fontWeight: 500,
                            letterSpacing: "0.08em",
                            padding: "4px 10px",
                            borderRadius: 999,
                            backgroundColor: idx === 2 ? "rgba(255,255,255,0.14)" : "#F4F4F5",
                            color: idx === 2 ? "#E4E4E7" : "#52525B",
                          }}
                        >
                          {item.metric}
                        </span>
                        <span
                          style={{
                            fontSize: 14,
                            fontWeight: 400,
                            color: idx === 2 ? "#A1A1AA" : "#A1A1AA",
                          }}
                        >
                          {item.step}
                        </span>
                      </div>

                      <div
                        style={{
                          fontSize: 30,
                          fontWeight: 400,
                          letterSpacing: "-0.02em",
                          lineHeight: 1.2,
                          marginBottom: 14,
                        }}
                      >
                        {item.title}
                      </div>

                      <div
                        style={{
                          fontSize: 18,
                          fontWeight: 300,
                          lineHeight: 1.48,
                          color: idx === 2 ? "#D4D4D8" : "#52525B",
                        }}
                      >
                        {item.detail}
                      </div>
                    </div>
                  </div>

                  {idx < 2 && (
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 28,
                        fontWeight: 400,
                        color: "#A1A1AA",
                        opacity: cardOpacity,
                      }}
                    >
                      →
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </AbsoluteFill>
      )}

      {/* =================================================================== */}
      {/* BEAT 3: THE ENDLESS INDUSTRY RACE                                   */}
      {/* =================================================================== */}
      {beat3Opacity > 0.01 && (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            padding: "0 110px",
            opacity: beat3Opacity,
            transform: `translateY(${(1 - beat3Spring) * 18}px)`,
          }}
        >
          {/* Minimalist Infinity Loop Diagram */}
          <div style={{ marginBottom: 34 }}>
            <svg width="720" height="240" viewBox="0 0 720 240">
              {/* Infinity / endless cycle path */}
              <path
                d="M 150 120 C 150 45, 275 45, 360 120 C 445 195, 570 195, 570 120 C 570 45, 445 45, 360 120 C 275 195, 150 195, 150 120 Z"
                fill="none"
                stroke="#D4D4D8"
                strokeWidth="3"
              />
              <path
                d="M 150 120 C 150 45, 275 45, 360 120 C 445 195, 570 195, 570 120 C 570 45, 445 45, 360 120 C 275 195, 150 195, 150 120 Z"
                fill="none"
                stroke="#111111"
                strokeWidth="2.5"
                strokeDasharray="14 14"
                strokeDashoffset={-frame * 2.2}
              />

              {/* Moving chase nodes */}
              <circle cx={dot1X} cy={dot1Y} r="9" fill="#111111" />
              <circle cx={dot1X} cy={dot1Y} r="17" fill="none" stroke="#111111" strokeWidth="1.5" opacity="0.3" />
              <circle cx={dot2X} cy={dot2Y} r="7" fill="#52525B" />

              {/* Left & Right Cycle Labels */}
              <text x="150" y="34" textAnchor="middle" fontSize="14" fontWeight="500" fill="#111111" letterSpacing="0.06em">
                MORE CLIENTS &amp; CATALOGUES
              </text>
              <text x="570" y="34" textAnchor="middle" fontSize="14" fontWeight="500" fill="#111111" letterSpacing="0.06em">
                MORE OPERATIONS STAFF
              </text>
              <text x="360" y="224" textAnchor="middle" fontSize="13" fontWeight="400" fill="#71717A" letterSpacing="0.1em">
                ENDLESS CYCLE · LINEAR COST
              </text>
            </svg>
          </div>

          {/* Closing Statement */}
          <div
            style={{
              fontSize: 66,
              fontWeight: 300,
              letterSpacing: "-0.032em",
              lineHeight: 1.14,
              textAlign: "center",
              color: "#111111",
              maxWidth: 1360,
              marginBottom: 20,
            }}
          >
            An endless race to lead the industry.
          </div>

          <div
            style={{
              fontSize: 23,
              fontWeight: 300,
              color: "#52525B",
              textAlign: "center",
              maxWidth: 980,
              lineHeight: 1.45,
            }}
          >
            Scaling by hiring more people multiplies costs, but never removes the bottleneck.
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
