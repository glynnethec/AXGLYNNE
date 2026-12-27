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
import { BORDER_LIGHT, LIGHT_BG } from "./shared";

const WAVEFORM_BARS = Array.from({ length: 46 }).map((_, i) =>
  18 + Math.round((Math.sin(i * 0.7) * 0.5 + 0.5) * 65)
);

export const StudioTimelineEndScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ease = Easing.bezier(0.22, 1, 0.36, 1);

  const windowSpring = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 145 },
  });

  const timelineZoom = interpolate(frame, [88, 132], [1, 1.52], {
    easing: ease,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const timelineShiftX = interpolate(frame, [88, 132], [0, 120], {
    easing: ease,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const timelineShiftY = interpolate(frame, [88, 132], [0, -240], {
    easing: ease,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const deepBgOpacity = interpolate(frame, [85, 125], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const logoEndOpacity = interpolate(frame, [215, 226], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const logoEndSpring = spring({
    frame: frame - 216,
    fps,
    config: { damping: 18, stiffness: 160 },
  });

  const imgStyle: React.CSSProperties = {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block",
  };

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#FFFFFF",
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
        overflow: "hidden",
      }}
    >
      {/* Deep dark architectural glow backdrop for timeline zoom */}
      <AbsoluteFill
        style={{
          opacity: deepBgOpacity,
          background:
            "radial-gradient(circle at 20% 80%, #1E293B 0%, #090D16 55%, #020408 100%)",
        }}
      />

      {/* Phase 1 & 2: GLYNNE Corporate Architecture Window + Timeline Zoom */}
      {frame < 224 && (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            opacity: interpolate(frame, [214, 224], [1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <div
            style={{
              width: 1460,
              height: 910,
              backgroundColor: "#FFFFFF",
              borderRadius: 24,
              boxShadow: "0 40px 100px rgba(0,0,0,0.22)",
              display: "flex",
              flexDirection: "column",
              overflow: "hidden",
              transform: `translate(${timelineShiftX}px, ${timelineShiftY}px) scale(${(0.92 + windowSpring * 0.08) * timelineZoom})`,
            }}
          >
            {/* Top Bar */}
            <div
              style={{
                height: 62,
                borderBottom: `1px solid ${BORDER_LIGHT}`,
                padding: "0 24px",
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
                  fontSize: 16,
                  fontWeight: 700,
                  color: "#111111",
                }}
              >
                <Img
                  src={staticFile("GLYNNE.svg")}
                  style={{ width: 20, height: 20, objectFit: "contain" }}
                />
                <span>GLYNNE · Frontier AI Lab</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ fontSize: 14, color: "#52525B", padding: "6px 12px" }}>
                  Colombia
                </span>
                <span
                  style={{
                    backgroundColor: "#111111",
                    color: "#FFFFFF",
                    fontSize: 14,
                    fontWeight: 600,
                    padding: "7px 16px",
                    borderRadius: 10,
                  }}
                >
                  GLYNNE S.A.S.
                </span>
              </div>
            </div>

            {/* Middle Split: Corporate Manifesto + Visual */}
            <div style={{ flex: 1, display: "flex", minHeight: 0 }}>
              <div
                style={{
                  flex: 1,
                  padding: "36px 46px",
                  borderRight: `1px solid ${BORDER_LIGHT}`,
                  display: "flex",
                  flexDirection: "column",
                  gap: 20,
                }}
              >
                <div
                  style={{
                    fontSize: 18,
                    fontWeight: 700,
                    color: "#111111",
                    borderLeft: "3px solid #111111",
                    paddingLeft: 14,
                  }}
                >
                  GLYNNE is an AI Research &amp; Engineering Corporation.
                </div>
                <div
                  style={{
                    fontSize: 16,
                    color: "#71717A",
                    borderLeft: "2px solid #E4E4E7",
                    paddingLeft: 14,
                    lineHeight: 1.5,
                  }}
                >
                  Founded by Alexander Quiroga, specializing in high-impact AI architecture and
                  software architecture experience.
                </div>
                <div
                  style={{
                    fontSize: 16,
                    color: "#71717A",
                    borderLeft: "2px solid #E4E4E7",
                    paddingLeft: 14,
                    lineHeight: 1.5,
                  }}
                >
                  We transform legacy enterprise workflows into deterministic,
                  self-executing AI ecosystems.
                </div>
                <div
                  style={{
                    fontSize: 16,
                    color: "#A1A1AA",
                    borderLeft: "2px solid #E4E4E7",
                    paddingLeft: 14,
                  }}
                >
                  Powered by NVIDIA H100 compute and open-weights alignment.
                </div>
                <div
                  style={{
                    fontSize: 16,
                    color: "#A1A1AA",
                    borderLeft: "2px solid #E4E4E7",
                    paddingLeft: 14,
                    lineHeight: 1.5,
                  }}
                >
                  Built in Colombia to eliminate operational friction with 100%
                  data sovereignty.
                </div>
              </div>

              <div
                style={{
                  width: 650,
                  padding: "22px 26px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <div
                  style={{
                    width: "100%",
                    height: "100%",
                    borderRadius: 10,
                    overflow: "hidden",
                    backgroundColor: "#090D16",
                  }}
                >
                  <Img src={staticFile("glynne/nvidia_h100_exploded.jpg")} style={imgStyle} />
                </div>
              </div>
            </div>

            {/* Transport Bar */}
            <div
              style={{
                height: 54,
                borderTop: `1px solid ${BORDER_LIGHT}`,
                borderBottom: `1px solid ${BORDER_LIGHT}`,
                padding: "0 26px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <span style={{ fontSize: 14, color: "#71717A", fontFamily: "ui-monospace, monospace" }}>
                NIT 901966512
              </span>
              <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                <span style={{ color: "#52525B", fontSize: 16 }}>↺</span>
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 999,
                    backgroundColor: "#111111",
                    color: "#FFFFFF",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    fontSize: 13,
                  }}
                >
                  ▶
                </div>
                <span style={{ color: "#52525B", fontSize: 16 }}>↻</span>
              </div>
              <span style={{ fontSize: 14, color: "#71717A" }}>100% Sovereign</span>
            </div>

            {/* Multi-Track Architecture Timeline */}
            <div
              style={{
                height: 310,
                padding: "16px 26px",
                display: "flex",
                flexDirection: "column",
                gap: 12,
                backgroundColor: "#FAFAFA",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: 13,
                  color: "#71717A",
                  paddingRight: 180,
                }}
              >
                <span>01 Audit</span>
                <span>02 Architecture</span>
                <span>03 Alignment</span>
                <span>04 Autonomy</span>
                <span>05 Sovereignty</span>
              </div>

              <div style={{ display: "flex", gap: 8, height: 50 }}>
                <div style={{ width: 280, borderRadius: 8, overflow: "hidden" }}>
                  <Img src={staticFile("glynne/industries_hero_portrait.jpg")} style={imgStyle} />
                </div>
                <div style={{ width: 420, borderRadius: 8, overflow: "hidden" }}>
                  <Img src={staticFile("glynne/robot_head.jpg")} style={imgStyle} />
                </div>
                <div style={{ flex: 1, borderRadius: 8, overflow: "hidden" }}>
                  <Img src={staticFile("glynne/nvidia_h100_exploded.jpg")} style={imgStyle} />
                </div>
              </div>

              <div style={{ display: "flex", gap: 10, height: 48 }}>
                {["Process Optimization", "Open-Weights Alignment"].map((label, idx) => (
                  <div
                    key={label}
                    style={{
                      flex: idx === 0 ? 1.1 : 1,
                      backgroundColor: "#FBF1E8",
                      border: "1px solid #F3DEC8",
                      borderRadius: 10,
                      padding: "6px 14px",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    }}
                  >
                    <span style={{ fontSize: 12, color: "#78716C", fontWeight: 500 }}>
                      {label}
                    </span>
                    <div style={{ display: "flex", alignItems: "flex-end", gap: 3, height: 18 }}>
                      {WAVEFORM_BARS.slice(0, 32).map((h, i) => (
                        <div
                          key={i}
                          style={{
                            width: 3,
                            height: `${h}%`,
                            backgroundColor: "#E5D3C0",
                            borderRadius: 2,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ display: "flex", gap: 220, paddingLeft: 140, height: 44 }}>
                {["NVIDIA H100 Compute", "Deterministic Guardrails"].map((label, idx) => (
                  <div
                    key={idx}
                    style={{
                      width: 240,
                      backgroundColor: "#EEF2FF",
                      border: "1px solid #E0E7FF",
                      borderRadius: 10,
                      padding: "5px 12px",
                      fontSize: 12,
                      color: "#4338CA",
                    }}
                  >
                    {label}
                  </div>
                ))}
              </div>

              <div
                style={{
                  height: 48,
                  backgroundColor: "#EEF2FF",
                  border: "1px solid #E0E7FF",
                  borderRadius: 10,
                  padding: "6px 14px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <span style={{ fontSize: 12, color: "#64748B", fontWeight: 500 }}>
                  Enterprise Data Sovereignty · Zero Data Retention
                </span>
                <div style={{ display: "flex", alignItems: "flex-end", gap: 4, height: 18 }}>
                  {WAVEFORM_BARS.map((h, i) => (
                    <div
                      key={i}
                      style={{
                        width: 4,
                        height: `${h}%`,
                        backgroundColor: "#C7D2FE",
                        borderRadius: 2,
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* Phase 3: Final GLYNNE 360x360px Grid Frame */}
      {frame >= 214 && (
        <AbsoluteFill
          style={{
          backgroundColor: "transparent",
            justifyContent: "center",
            alignItems: "center",
            opacity: logoEndOpacity,
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage:
                "linear-gradient(to right, rgba(0,0,0,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.14) 1px, transparent 1px)",
              backgroundSize: "352px 346px",
              backgroundPosition: "center center",
            }}
          />

          <div
            style={{
              position: "absolute",
              width: 1030,
              height: 580,
              border: "1.5px dashed #A3A3A3",
              pointerEvents: "none",
            }}
          />

          <div
            style={{
              position: "relative",
              transform: `scale(${0.92 + logoEndSpring * 0.08})`,
            }}
          >
            <div
              style={{
                position: "absolute",
                top: -28,
                left: 0,
                fontSize: 16,
                color: "#737373",
                fontFamily: "ui-monospace, SFMono-Regular, monospace",
              }}
            >
              360x360px
            </div>
            <div
              style={{
                width: 360,
                height: 360,
                backgroundColor: "#000000",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                boxShadow: "0 24px 60px rgba(0,0,0,0.22)",
              }}
            >
              <Img
                src={staticFile("GLYNNE.svg")}
                style={{
                  width: 210,
                  height: 210,
                  objectFit: "contain",
                  filter: "invert(1)",
                }}
              />
            </div>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
