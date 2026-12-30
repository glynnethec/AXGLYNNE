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

const BASE = 300;
const easeOut = Easing.bezier(0.22, 1, 0.36, 1);
const FONT_SANS =
  'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
const FONT_MONO =
  '"SFMono-Regular", ui-monospace, Menlo, Monaco, Consolas, monospace';

export const ServexPricebookBridgeScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const safeDuration = Math.max(90, durationInFrames);
  const f = (frame / safeDuration) * BASE;

  const sceneOpacity = interpolate(f, [0, 12, BASE - 14, BASE], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Beat 1 (0..154): Client Price List (PDF / Excel / CSV, even split across files)
  const beat1Opacity = interpolate(f, [0, 14, 138, 154], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const beat1Spring = spring({
    frame: f,
    fps,
    config: { damping: 20, stiffness: 140 },
  });
  const checks1Opacity = interpolate(f, [26, 44], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Beat 2 (148..300): Drop files + tell ALYSA -> end-to-end execution
  const beat2Opacity = interpolate(f, [148, 164, BASE - 14, BASE], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const beat2Spring = spring({
    frame: Math.max(0, f - 148),
    fps,
    config: { damping: 19, stiffness: 135 },
  });
  const logoScale = interpolate(f, [156, 188], [0.92, 1], {
    easing: easeOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const checks2Opacity = interpolate(f, [186, 206], [0, 1], {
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
      {/* Full-bleed Dark-Mode Topography (matching Scene 23 / 25) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.28,
          pointerEvents: "none",
        }}
      >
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

      {/* BEAT 1: UPLOAD PRICE LIST AS SENT BY CLIENT (EXCEL / PDF / CSV) */}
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
            UNIVERSAL PRICE LIST INGESTION
          </div>

          <div
            style={{
              fontSize: 56,
              fontWeight: 300,
              letterSpacing: "-0.03em",
              lineHeight: 1.16,
              textAlign: "center",
              color: "#FFFFFF",
              maxWidth: 1380,
              marginBottom: 24,
            }}
          >
            Upload the client&apos;s price list as-is —{" "}
            <span style={{ fontWeight: 400, color: "#A1A1AA" }}>
              Excel, PDF, or CSV.
            </span>
          </div>

          <div
            style={{
              fontSize: 24,
              fontWeight: 300,
              lineHeight: 1.45,
              textAlign: "center",
              color: "#A1A1AA",
              maxWidth: 1120,
              marginBottom: 44,
            }}
          >
            Even across separate files, as long as the data matches your XML,
            the engine reconciles the schema and previews every price difference
            first.
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 32,
              fontFamily: FONT_MONO,
              fontSize: 13.5,
              fontWeight: 400,
              letterSpacing: "0.06em",
              color: "#A1A1AA",
              opacity: checks1Opacity,
            }}
          >
            <span>✓ EXCEL · PDF · CSV</span>
            <span style={{ color: "#3F3F46" }}>·</span>
            <span>✓ MULTI-FILE MATCHING</span>
            <span style={{ color: "#3F3F46" }}>·</span>
            <span>✓ FULL DIFF PREVIEW</span>
          </div>
        </AbsoluteFill>
      )}

      {/* BEAT 2: DROP FILES + LET ALYSA EXECUTE THE ENTIRE PIPELINE */}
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
              fontSize: 38,
              fontWeight: 300,
              letterSpacing: "-0.024em",
              color: "#A1A1AA",
              textAlign: "center",
              marginBottom: 26,
            }}
          >
            Just drop the files, run the command, and
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 28,
              flexWrap: "nowrap",
              marginBottom: 30,
            }}
          >
            <span
              style={{
                fontSize: 64,
                fontWeight: 300,
                letterSpacing: "-0.034em",
                color: "#FFFFFF",
                lineHeight: 1.05,
              }}
            >
              let
            </span>

            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "14px 28px",
                borderRadius: 16,
                backgroundColor: "rgba(255, 255, 255, 0.055)",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                boxShadow: "0 18px 60px rgba(0, 0, 0, 0.55)",
                transform: `scale(${logoScale})`,
              }}
            >
              <Img
                src={staticFile("alysa_wordmark_white.svg")}
                style={{ height: 50, width: "auto", display: "block" }}
              />
            </div>

            <span
              style={{
                fontSize: 64,
                fontWeight: 400,
                letterSpacing: "-0.034em",
                color: "#FFFFFF",
                lineHeight: 1.05,
              }}
            >
              execute everything.
            </span>
          </div>

          <div
            style={{
              fontSize: 22,
              fontWeight: 300,
              color: "#A1A1AA",
              textAlign: "center",
              maxWidth: 1080,
              marginBottom: 40,
            }}
          >
            From XML destructuring and reconciliation to audit reports, XML
            injection, and CET Designer preparation.
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 32,
              fontFamily: FONT_MONO,
              fontSize: 13.5,
              letterSpacing: "0.06em",
              color: "#A1A1AA",
              opacity: checks2Opacity,
            }}
          >
            <span>✓ ZERO MANUAL REFORMATTING</span>
            <span style={{ color: "#3F3F46" }}>·</span>
            <span>✓ END-TO-END CET READY</span>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
