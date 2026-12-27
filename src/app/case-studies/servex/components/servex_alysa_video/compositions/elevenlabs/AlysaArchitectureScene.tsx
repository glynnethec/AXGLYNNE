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
import Topography from "../../effects/Topography";

const BASE = 420;
const easeOut = Easing.bezier(0.22, 1, 0.36, 1);
const FONT_SANS = 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
const FONT_MONO = '"SFMono-Regular", ui-monospace, Menlo, Monaco, Consolas, monospace';

const SPECIALIZED_AGENTS = [
  { id: "AI-01", name: "XML Parsing", role: "Structures SKUs & surcharges", delay: 34 },
  { id: "AI-02", name: "Orchestration", role: "Filters and batch updates", delay: 46 },
  { id: "AI-03", name: "Auditing", role: "Anomaly detection", delay: 58 },
  { id: "AI-04", name: "Injection", role: "Zero-error surgical diff", delay: 70 },
];

const TOOL_SIGNATURES = [
  "parseXML()",
  "liveMatrix()",
  "filterCommands(/)",
  "batchUpdate()",
  "executeProcess()",
  "injectXML()",
];

export const AlysaArchitectureScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const safeDuration = Math.max(120, durationInFrames);
  const f = (frame / safeDuration) * BASE;

  const sceneOpacity = interpolate(f, [0, 12, BASE - 14, BASE], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // =========================================================================
  // BEAT 1 (0..142): ALYSA is NOT one AI — it's multiple specialized AIs
  // =========================================================================
  const beat1Opacity = interpolate(f, [0, 14, 126, 142], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const beat1Spring = spring({
    frame: f,
    fps,
    config: { damping: 20, stiffness: 135 },
  });
  const fanProgress = interpolate(f, [24, 72], [0, 1], {
    easing: easeOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // =========================================================================
  // BEAT 2 (138..290): Connected via Model Context Protocol (MCP) -> SERVEXCOPILOT Harness
  // =========================================================================
  const beat2Opacity = interpolate(f, [138, 152, 274, 290], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const beat2Spring = spring({
    frame: Math.max(0, f - 138),
    fps,
    config: { damping: 20, stiffness: 135 },
  });
  const mcpFlow = interpolate(f, [158, 224], [0, 1], {
    easing: easeOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pulsePos = ((f - 150) * 8) % 340;

  // =========================================================================
  // BEAT 3 (286..420): Redirect directly to the Pillars Wheel (Flujo ALYSA)
  // =========================================================================
  const beat3Opacity = interpolate(f, [286, 300, 404, 420], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const beat3Spring = spring({
    frame: Math.max(0, f - 286),
    fps,
    config: { damping: 19, stiffness: 135 },
  });
  const redirectOpacity = interpolate(f, [340, 360], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#070709",
        fontFamily: FONT_SANS,
        color: "#FFFFFF",
        opacity: sceneOpacity,
        overflow: "hidden",
      }}
    >
      {/* Full-bleed Dark-Mode Topography */}
      <div style={{ position: "absolute", inset: 0, opacity: 0.28, pointerEvents: "none" }}>
        <Topography
          lightMode={false}
          color="#52525B"
          lineCount={16}
          lineWidth={1}
          elevation={1}
          foreground={0.2}
          tilt={90}
          speed={0}
          direction="right"
          morph={0}
          glow={0}
          depthOfField={0}
          fog={0.44}
          mouseInteraction={false}
          intro={false}
          scale={0.72}
          opacity={0.34}
          markers="plus"
          style={{ width: "100%", height: "100%" }}
        />
      </div>

      {/* Dark radial spotlight */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 68% 64% at 50% 50%, rgba(255,255,255,0.05) 0%, rgba(7,7,9,0.56) 62%, rgba(7,7,9,0.96) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Minimal Top Anchor */}
      <div
        style={{
          position: "absolute",
          top: 44,
          left: 76,
          right: 76,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          zIndex: 20,
        }}
      >
        <Img
          src={staticFile("alysa_wordmark_white.svg")}
          style={{ width: 112, height: 44, objectFit: "contain", opacity: 0.9 }}
        />
        <span
          style={{
            fontFamily: FONT_MONO,
            fontSize: 12.5,
            fontWeight: 500,
            letterSpacing: "0.14em",
            color: "#71717A",
          }}
        >
          MCP ARCHITECTURE · SERVEXCOPILOT HARNESS
        </span>
      </div>

      {/* =================================================================== */}
      {/* BEAT 1: NOT ONE AI — MULTIPLE SPECIALIZED AIs IN SYNC               */}
      {/* =================================================================== */}
      {beat1Opacity > 0.01 && (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            padding: "0 110px",
            opacity: beat1Opacity,
            transform: `translateY(${(1 - beat1Spring) * 18}px)`,
            zIndex: 10,
          }}
        >
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 13,
              fontWeight: 500,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "#A1A1AA",
              marginBottom: 20,
            }}
          >
            Multi-agent artificial intelligence engine
          </div>

          <div
            style={{
              fontSize: 54,
              fontWeight: 300,
              letterSpacing: "-0.03em",
              lineHeight: 1.15,
              textAlign: "center",
              color: "#A1A1AA",
              maxWidth: 1380,
              marginBottom: 8,
            }}
          >
            ALYSA is not a single artificial intelligence.
          </div>

          <div
            style={{
              fontSize: 66,
              fontWeight: 400,
              letterSpacing: "-0.035em",
              lineHeight: 1.12,
              textAlign: "center",
              color: "#FFFFFF",
              maxWidth: 1380,
              marginBottom: 46,
            }}
          >
            Multiple AIs working in sync.
          </div>

          {/* Hairline Fan-out Diagram (ALYSA Core -> 4 Specialized Agents) */}
          <svg
            viewBox="0 0 1200 120"
            style={{ width: 1120, height: 110, marginBottom: 18, overflow: "visible" }}
          >
            <circle cx="600" cy="14" r="5" fill="#FFFFFF" />
            {[150, 450, 750, 1050].map((targetX, i) => (
              <path
                key={i}
                d={`M 600 18 C 600 72, ${targetX} 52, ${targetX} 106`}
                fill="none"
                stroke="rgba(255,255,255,0.45)"
                strokeWidth="1.2"
                strokeDasharray="480"
                strokeDashoffset={interpolate(fanProgress, [0, 1], [480, 0])}
              />
            ))}
          </svg>

          {/* 4 Borderless Specialized Agent Columns */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              width: 1200,
              gap: 32,
            }}
          >
            {SPECIALIZED_AGENTS.map((agent) => {
              const s = spring({
                frame: Math.max(0, f - agent.delay),
                fps,
                config: { damping: 18, stiffness: 140 },
              });
              const op = interpolate(f, [agent.delay, agent.delay + 12], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });

              return (
                <div
                  key={agent.id}
                  style={{
                    borderTop: "1px solid rgba(255,255,255,0.22)",
                    paddingTop: 16,
                    textAlign: "center",
                    opacity: op,
                    transform: `translateY(${(1 - s) * 16}px)`,
                  }}
                >
                  <div
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 12,
                      fontWeight: 500,
                      letterSpacing: "0.14em",
                      color: "#71717A",
                      marginBottom: 8,
                    }}
                  >
                    {agent.id}
                  </div>
                  <div
                    style={{
                      fontSize: 24,
                      fontWeight: 400,
                      letterSpacing: "-0.02em",
                      color: "#FFFFFF",
                      marginBottom: 6,
                    }}
                  >
                    {agent.name}
                  </div>
                  <div style={{ fontSize: 15.5, fontWeight: 300, color: "#A1A1AA" }}>
                    {agent.role}
                  </div>
                </div>
              );
            })}
          </div>
        </AbsoluteFill>
      )}

      {/* =================================================================== */}
      {/* BEAT 2: MODEL CONTEXT PROTOCOL (MCP) -> SERVEXCOPILOT HARNESS       */}
      {/* =================================================================== */}
      {beat2Opacity > 0.01 && (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            padding: "0 100px",
            opacity: beat2Opacity,
            transform: `translateY(${(1 - beat2Spring) * 18}px)`,
            zIndex: 10,
          }}
        >
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 13,
              fontWeight: 500,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "#A1A1AA",
              marginBottom: 20,
            }}
          >
            Model Context Protocol (MCP)
          </div>

          <div
            style={{
              fontSize: 56,
              fontWeight: 300,
              letterSpacing: "-0.032em",
              lineHeight: 1.16,
              textAlign: "center",
              color: "#FFFFFF",
              maxWidth: 1420,
              marginBottom: 68,
            }}
          >
            Connected via <span style={{ fontWeight: 400 }}>MCP</span> to{" "}
            <span style={{ fontWeight: 400 }}>SERVEXCOPILOT</span>, the harness with the exact tools.
          </div>

          {/* Borderless Horizontal Architecture: ALYSA  ==== MCP ====>  SERVEXCOPILOT */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "360px 360px 420px",
              alignItems: "center",
              justifyItems: "center",
              gap: 24,
              marginBottom: 56,
            }}
          >
            {/* Left Node: ALYSA Multi-Agent Brain */}
            <div style={{ textAlign: "right", width: "100%" }}>
              <Img
                src={staticFile("alysa_wordmark_white.svg")}
                style={{
                  width: 210,
                  height: 84,
                  objectFit: "contain",
                  marginLeft: "auto",
                  marginBottom: 12,
                }}
              />
              <div style={{ fontSize: 18, fontWeight: 300, color: "#D4D4D8" }}>
                Multi-AI engine
              </div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 12.5, color: "#71717A", marginTop: 4 }}>
                REASONING &amp; DECISION
              </div>
            </div>

            {/* Center Bridge: Model Context Protocol (MCP) animated data rail */}
            <div style={{ width: 340, display: "flex", flexDirection: "column", alignItems: "center" }}>
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 13,
                  fontWeight: 500,
                  letterSpacing: "0.14em",
                  color: "#FFFFFF",
                  marginBottom: 14,
                }}
              >
                MODEL CONTEXT PROTOCOL
              </div>

              <svg width="340" height="24" viewBox="0 0 340 24">
                <line x1="0" y1="12" x2="340" y2="12" stroke="rgba(255,255,255,0.2)" strokeWidth="1.2" />
                <line
                  x1="0"
                  y1="12"
                  x2={340 * mcpFlow}
                  y2="12"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                />
                {/* Moving protocol pulse */}
                <circle cx={pulsePos} cy="12" r="4" fill="#FFFFFF" />
                <circle cx={pulsePos} cy="12" r="9" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
              </svg>

              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 11.5,
                  letterSpacing: "0.1em",
                  color: "#71717A",
                  marginTop: 12,
                }}
              >
                DETERMINISTIC EXECUTION · ZERO GUESSWORK
              </div>
            </div>

            {/* Right Node: SERVEXCOPILOT Harness */}
            <div style={{ textAlign: "left", width: "100%" }}>
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 30,
                  fontWeight: 500,
                  letterSpacing: "0.06em",
                  color: "#FFFFFF",
                  marginBottom: 10,
                }}
              >
                SERVEXCOPILOT
              </div>
              <div style={{ fontSize: 18, fontWeight: 300, color: "#D4D4D8" }}>
                Specialized tool harness
              </div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 12.5, color: "#71717A", marginTop: 4 }}>
                EXACT SOFTWARE FOR CET CATALOGS
              </div>
            </div>
          </div>

          <div
            style={{
              fontSize: 21,
              fontWeight: 300,
              color: "#A1A1AA",
              textAlign: "center",
              maxWidth: 1060,
              lineHeight: 1.48,
            }}
          >
            Agents never guess or blindly edit text: they invoke real software tools purpose-built for the OFDA XML structure.
          </div>
        </AbsoluteFill>
      )}

      {/* =================================================================== */}
      {/* BEAT 3: BRIDGE DIRECTLY INTO THE PILLARS WHEEL (FLUJO ALYSA)        */}
      {/* =================================================================== */}
      {beat3Opacity > 0.01 && (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            padding: "0 110px",
            opacity: beat3Opacity,
            transform: `translateY(${(1 - beat3Spring) * 18}px)`,
            zIndex: 10,
          }}
        >
          <div
            style={{
              fontSize: 44,
              fontWeight: 300,
              letterSpacing: "-0.026em",
              color: "#A1A1AA",
              textAlign: "center",
              marginBottom: 12,
            }}
          >
            Artificial intelligence executing
          </div>

          <div
            style={{
              fontSize: 72,
              fontWeight: 400,
              letterSpacing: "-0.036em",
              lineHeight: 1.08,
              color: "#FFFFFF",
              textAlign: "center",
              maxWidth: 1360,
              marginBottom: 52,
            }}
          >
            specialized software tools.
          </div>

          {/* Sleek Monochrome Tool Signatures */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexWrap: "wrap",
              gap: 14,
              maxWidth: 1200,
              marginBottom: 56,
            }}
          >
            {TOOL_SIGNATURES.map((tool, i) => {
              const tStart = 304 + i * 7;
              const op = interpolate(f, [tStart, tStart + 10], [0.15, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              return (
                <span
                  key={tool}
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 15,
                    fontWeight: 400,
                    letterSpacing: "0.04em",
                    color: "#E4E4E7",
                    padding: "8px 16px",
                    borderRadius: 999,
                    border: "1px solid rgba(255,255,255,0.2)",
                    opacity: op,
                  }}
                >
                  {tool}
                </span>
              );
            })}
          </div>

          {/* Direct Redirect Cue to the Pillars Wheel */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 14,
              fontFamily: FONT_MONO,
              fontSize: 14,
              fontWeight: 500,
              letterSpacing: "0.14em",
              color: "#FFFFFF",
              opacity: redirectOpacity,
            }}
          >
            <span>THESE ARE THE TOOLS ALYSA EXECUTES</span>
            <span style={{ fontSize: 18 }}>→</span>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
