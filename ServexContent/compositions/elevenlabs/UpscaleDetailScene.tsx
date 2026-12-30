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

export const UpscaleDetailScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ease = Easing.bezier(0.22, 1, 0.36, 1);

  const expandProgress = interpolate(frame, [10, 56], [0, 1], {
    easing: ease,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cardW = interpolate(expandProgress, [0, 1], [680, 1480]);
  const cardH = interpolate(expandProgress, [0, 1], [400, 840]);
  const resW = Math.round(interpolate(expandProgress, [0, 1], [1145, 1920]));
  const resH = Math.round(interpolate(expandProgress, [0, 1], [696, 1048]));

  const modalSpring = spring({
    frame: frame - 74,
    fps,
    config: { damping: 18, stiffness: 150 },
  });
  const modalOpacity = interpolate(frame, [74, 86, 134, 146], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const stackSpring = spring({
    frame: frame - 142,
    fps,
    config: { damping: 16, stiffness: 145 },
  });
  const stackOpacity = interpolate(frame, [140, 152], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const imgStyle: React.CSSProperties = {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block",
  };

  const sceneOpacity = interpolate(frame, [0, 12, 174, 189], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#FFFFFF",
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
        overflow: "hidden",
      }}
    >
      <AbsoluteFill style={{ opacity: sceneOpacity }}>
      {/* Phase 1: Wireframe Scale */}
      {frame < 84 && (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            opacity: interpolate(frame, [72, 84], [1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <svg
            width="1920"
            height="1080"
            style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity: 0.35 }}
          >
            <line x1="0" y1="0" x2={960 - cardW / 2} y2={540 - cardH / 2} stroke="#A3A3A3" strokeWidth="1.5" />
            <line x1="1920" y1="0" x2={960 + cardW / 2} y2={540 - cardH / 2} stroke="#A3A3A3" strokeWidth="1.5" />
            <line x1="0" y1="1080" x2={960 - cardW / 2} y2={540 + cardH / 2} stroke="#A3A3A3" strokeWidth="1.5" />
            <line x1="1920" y1="1080" x2={960 + cardW / 2} y2={540 + cardH / 2} stroke="#A3A3A3" strokeWidth="1.5" />
          </svg>

          <div style={{ position: "relative" }}>
            <div
              style={{
                position: "absolute",
                top: -34,
                left: 0,
                fontSize: 22,
                color: "#737373",
                fontFamily: "ui-monospace, SFMono-Regular, monospace",
              }}
            >
              {resW}x{resH}px
            </div>
            <div
              style={{
                width: cardW,
                height: cardH,
                border: "2px solid #737373",
                boxShadow: "0 30px 80px rgba(0,0,0,0.18)",
                overflow: "hidden",
                backgroundColor: "#090D16",
              }}
            >
              <Img src={staticFile("glynne/nvidia_h100_exploded.jpg")} style={imgStyle} />
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* Phase 2: GLYNNE Corporate Profile Modal */}
      {frame >= 72 && frame < 148 && (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            opacity: modalOpacity,
          }}
        >
          <div
            style={{
              width: 1320,
              height: 820,
              backgroundColor: "#FFFFFF",
              borderRadius: 22,
              boxShadow: "0 40px 100px rgba(0,0,0,0.22)",
              display: "flex",
              overflow: "hidden",
              transform: `scale(${0.92 + modalSpring * 0.08})`,
            }}
          >
            {/* Left Identity Panel */}
            <div
              style={{
                width: 360,
                borderRight: `1px solid ${BORDER_LIGHT}`,
                padding: "24px 24px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div style={{ fontSize: 13, color: "#71717A", fontWeight: 600 }}>
                  GLYNNE S.A.S. · NIT 901966512
                </div>
                <div style={{ fontSize: 12, color: "#A1A1AA", marginTop: 18 }}>
                  Who We Are
                </div>
                <div
                  style={{
                    fontSize: 15,
                    lineHeight: 1.52,
                    color: "#18181B",
                    marginTop: 6,
                  }}
                >
                  We are GLYNNE, a frontier Artificial Intelligence and B2B
                  process engineering corporation based in Colombia. We turn
                  legacy corporate workflows into deterministic, auditable
                  autonomous systems while preserving 100% enterprise data
                  sovereignty.
                </div>

                <div
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: 10,
                    overflow: "hidden",
                    marginTop: 18,
                    backgroundColor: "#111",
                  }}
                >
                  <Img src={staticFile("glynne/AlexanderCEO.png")} style={imgStyle} />
                </div>

                <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
                  <span
                    style={{
                      fontSize: 12,
                      backgroundColor: "#F4F4F5",
                      padding: "4px 10px",
                      borderRadius: 8,
                      color: "#3F3F46",
                    }}
                  >
                    Open-Weights
                  </span>
                  <span
                    style={{
                      fontSize: 12,
                      backgroundColor: "#F4F4F5",
                      padding: "4px 10px",
                      borderRadius: 8,
                      color: "#3F3F46",
                    }}
                  >
                    Zero Data Retention
                  </span>
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {["Our Mission", "Process Research", "Data Sovereignty"].map((btn) => (
                  <div
                    key={btn}
                    style={{
                      border: `1px solid ${BORDER_LIGHT}`,
                      borderRadius: 10,
                      padding: "10px 14px",
                      textAlign: "center",
                      fontSize: 14,
                      fontWeight: 600,
                      color: "#111111",
                    }}
                  >
                    {btn}
                  </div>
                ))}
                <div
                  style={{
                    backgroundColor: "#111111",
                    color: "#FFFFFF",
                    borderRadius: 10,
                    padding: "11px 14px",
                    textAlign: "center",
                    fontSize: 14,
                    fontWeight: 600,
                  }}
                >
                  GLYNNE Engineering
                </div>
              </div>
            </div>

            {/* Right Visual */}
            <div style={{ flex: 1, backgroundColor: "#090D16", position: "relative" }}>
              <Img src={staticFile("glynne/nvidia_h100_exploded.jpg")} style={imgStyle} />
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* Phase 3: 3 Overlapping GLYNNE Pillars Cards */}
      {frame >= 138 && (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            opacity: stackOpacity,
          }}
        >
          <div style={{ position: "relative", width: 1000, height: 520 }}>
            <div
              style={{
                position: "absolute",
                left: 60,
                top: 40,
                width: 480,
                height: 290,
                overflow: "hidden",
                backgroundColor: "#090D16",
                boxShadow: "0 24px 60px rgba(0,0,0,0.22)",
                transform: `translateX(${(1 - stackSpring) * -60}px)`,
              }}
            >
              <Img src={staticFile("glynne/industries_hero_portrait.jpg")} style={imgStyle} />
            </div>
            <div
              style={{
                position: "absolute",
                left: 250,
                top: 90,
                width: 500,
                height: 300,
                overflow: "hidden",
                backgroundColor: "#090D16",
                boxShadow: "0 28px 65px rgba(0,0,0,0.24)",
                transform: `scale(${0.92 + stackSpring * 0.08})`,
              }}
            >
              <Img src={staticFile("glynne/robot_head.jpg")} style={imgStyle} />
            </div>
            <div
              style={{
                position: "absolute",
                left: 440,
                top: 150,
                width: 520,
                height: 310,
                overflow: "hidden",
                backgroundColor: "#090D16",
                boxShadow: "0 32px 75px rgba(0,0,0,0.28)",
                transform: `translateX(${(1 - stackSpring) * 60}px)`,
              }}
            >
              <Img src={staticFile("glynne/nvidia_h100_schematic.jpg")} style={imgStyle} />
            </div>
          </div>
        </AbsoluteFill>
      )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
