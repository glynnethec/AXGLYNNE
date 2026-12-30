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

const BASE = 210;
const easeOut = Easing.bezier(0.22, 1, 0.36, 1);
const FONT_SANS = 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
const FONT_MONO = '"SFMono-Regular", ui-monospace, Menlo, Monaco, Consolas, monospace';

export const CopilotWhyScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const safeDuration = Math.max(60, durationInFrames);
  const f = (frame / safeDuration) * BASE;

  const sceneOpacity = interpolate(f, [0, 12, BASE - 14, BASE], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Beat 1 (0..104): Understand how it works + run the entire process assisted by AI
  const beat1Opacity = interpolate(f, [0, 14, 90, 104], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const beat1Spring = spring({
    frame: f,
    fps,
    config: { damping: 20, stiffness: 140 },
  });
  const checksOpacity = interpolate(f, [22, 38], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Beat 2 (100..210): "Por eso lleva Copilot en el nombre."
  const beat2Opacity = interpolate(f, [100, 114, 196, 210], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const beat2Spring = spring({
    frame: Math.max(0, f - 100),
    fps,
    config: { damping: 19, stiffness: 135 },
  });

  const mergeP = interpolate(f, [118, 156], [0, 1], {
    easing: easeOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cueOpacity = interpolate(f, [146, 164], [0, 1], {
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
            "radial-gradient(ellipse 70% 66% at 50% 50%, rgba(255,255,255,0.05) 0%, rgba(7,7,9,0.58) 62%, rgba(7,7,9,0.96) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* =================================================================== */}
      {/* BEAT 1: UNDERSTAND + EXECUTE FULLY ASSISTED INSIDE THE CHAT         */}
      {/* =================================================================== */}
      {beat1Opacity > 0.01 && (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            padding: "0 120px",
            opacity: beat1Opacity,
            transform: `translateY(${(1 - beat1Spring) * 18}px)`,
            zIndex: 10,
          }}
        >
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 13.5,
              fontWeight: 500,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#A1A1AA",
              marginBottom: 24,
            }}
          >
            Inside the ALYSA chat
          </div>

          <div
            style={{
              fontSize: 60,
              fontWeight: 300,
              letterSpacing: "-0.032em",
              lineHeight: 1.18,
              textAlign: "center",
              color: "#FFFFFF",
              maxWidth: 1340,
              marginBottom: 46,
            }}
          >
            Understand how each step works and run{" "}
            <span style={{ fontWeight: 400 }}>the entire process assisted by AI.</span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 36,
              fontFamily: FONT_MONO,
              fontSize: 14,
              fontWeight: 400,
              letterSpacing: "0.06em",
              color: "#A1A1AA",
              opacity: checksOpacity,
            }}
          >
            <span>✓ LIVE GUIDANCE &amp; EXPLANATION</span>
            <span style={{ color: "#3F3F46" }}>·</span>
            <span>✓ END-TO-END ASSISTED EXECUTION</span>
          </div>
        </AbsoluteFill>
      )}

      {/* =================================================================== */}
      {/* BEAT 2: THAT'S WHY IT'S CALLED "COPILOT"                            */}
      {/* =================================================================== */}
      {beat2Opacity > 0.01 && (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            padding: "0 120px",
            opacity: beat2Opacity,
            transform: `translateY(${(1 - beat2Spring) * 20}px)`,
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
            You never work alone on the catalog:
          </div>

          <div
            style={{
              fontSize: 78,
              fontWeight: 400,
              letterSpacing: "-0.036em",
              lineHeight: 1.08,
              color: "#FFFFFF",
              textAlign: "center",
              marginBottom: 50,
            }}
          >
            that&apos;s why it&apos;s called Copilot.
          </div>

          {/* Minimalist Architectural Convergence Diagram (Tú decides + ALYSA ejecuta -> SERVEX COPILOT) */}
          <svg
            viewBox="0 0 680 116"
            style={{ width: 680, height: 116, marginBottom: 34, overflow: "visible" }}
          >
            <text x="0" y="24" fontSize="12" fontWeight="500" fill="#A1A1AA" letterSpacing="0.12em" fontFamily={FONT_MONO}>
              YOU DECIDE THE CHANGES
            </text>
            <text x="0" y="102" fontSize="12" fontWeight="500" fill="#A1A1AA" letterSpacing="0.12em" fontFamily={FONT_MONO}>
              ALYSA GUIDES &amp; RUNS
            </text>
            <text x="680" y="62" textAnchor="end" fontSize="13" fontWeight="500" fill="#FFFFFF" letterSpacing="0.14em" fontFamily={FONT_MONO}>
              SERVEX COPILOT
            </text>

            {/* Two sleek lines merging into one shared path */}
            <path
              d="M 210 20 C 310 20, 340 58, 430 58 L 520 58"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1.6"
              strokeDasharray="360"
              strokeDashoffset={interpolate(mergeP, [0, 1], [360, 0])}
              opacity={0.85}
            />
            <path
              d="M 210 96 C 310 96, 340 58, 430 58 L 520 58"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1.6"
              strokeDasharray="360"
              strokeDashoffset={interpolate(mergeP, [0, 1], [360, 0])}
              opacity={0.85}
            />
            <circle cx="520" cy="58" r="5" fill="#FFFFFF" opacity={mergeP} />
            <circle cx="520" cy="58" r="12" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1" opacity={mergeP} />
          </svg>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 24,
              fontFamily: FONT_MONO,
              fontSize: 13.5,
              fontWeight: 400,
              letterSpacing: "0.06em",
              color: "#A1A1AA",
              opacity: cueOpacity,
            }}
          >
            <span>ASK</span>
            <span style={{ color: "#3F3F46" }}>·</span>
            <span>LEARN</span>
            <span style={{ color: "#3F3F46" }}>·</span>
            <span style={{ color: "#FFFFFF", fontWeight: 500 }}>EXECUTE IN CHAT →</span>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
