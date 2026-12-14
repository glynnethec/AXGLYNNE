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
const smoothScrollEase = Easing.bezier(0.25, 1, 0.5, 1);
const easeOut = Easing.bezier(0.22, 1, 0.36, 1);
const FONT_SANS = 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
const FONT_MONO = '"SFMono-Regular", ui-monospace, Menlo, Monaco, Consolas, monospace';

interface WorkflowStep {
  code: string;
  tag: string;
  title: string;
  detail: string;
  bullets: [string, string];
}

// 100% faithful to SERVEX_AI — User simply says what they want; ALYSA autonomously deconstructs, builds & delivers everything
const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    code: "00",
    tag: "INPUT",
    title: "OFDA XML Catalog",
    detail: "Original file exported from Configura CET.",
    bullets: ["OFDA XML schema", "Original base intact"],
  },
  {
    code: "01",
    tag: "< 2 SEC",
    title: "Automatic deconstruction",
    detail:
      "Just upload the .xml and say what you need. ALYSA reads and deconstructs the entire catalog in memory in under 2 seconds.",
    bullets: [
      "Extracts every SKU, base family ($0), active surcharges (> $0), and references",
      "Maps the full structure without opening Catalogue Creator",
    ],
  },
  {
    code: "02",
    tag: "AUTO MATRIX",
    title: "Live matrix construction",
    detail:
      "ALYSA automatically builds a live interactive matrix with the full catalog organized by products and options.",
    bullets: [
      "Organizes base prices and surcharge columns ready for instant editing",
      "Keeps every field synced in real time with its exact XML node",
    ],
  },
  {
    code: "03",
    tag: "NATURAL LANGUAGE",
    title: "Autonomous filter & detection",
    detail:
      "Simply type which group to adjust; ALYSA parses the command, filters the catalog, and detects errors.",
    bullets: [
      "Automatically isolates chairs, tables, desks, configurables, or a specific option",
      "Finds products missing price, weight, or category before editing",
    ],
  },
  {
    code: "04",
    tag: "AI EDITING",
    title: "Bulk change execution",
    detail:
      "Describe the change in one sentence; ALYSA recalculates hundreds or thousands of SKUs, options, adds, and drops in seconds.",
    bullets: [
      "Applies % increases, +$ surcharges, new products, and removals in one step",
      "Keeps the struck-through original value to validate or revert in 1 click",
    ],
  },
  {
    code: "05",
    tag: "AI AUDIT",
    title: "Automated schema audit",
    detail:
      "Before touching the original file, ALYSA compares the initial matrix against everything it just built.",
    bullets: [
      "Generates an exact variance report and flags anomalies or $0 prices",
      "Verifies commercial integrity and full OFDA XML compatibility",
    ],
  },
  {
    code: "06",
    tag: "SURGICAL DIFF",
    title: "Surgical XML injection",
    detail:
      "ALYSA rebuilds and surgically injects only the approved changes into the original XML tree.",
    bullets: [
      "Preserves 3D models (.cmsym), textures (.gm), and relations intact",
      "Shows the exact diff of every updated line with full traceability",
    ],
  },
  {
    code: "07",
    tag: "READY FOR CET",
    title: "Certified XML delivery",
    detail:
      "ALYSA compiles and delivers the verified catalog, ready to load straight into Configura CET Designer.",
    bullets: [
      "Download the certified .xml without manual edits in legacy tools",
      "Automatically generates a styled Excel (.xlsx) matrix for the client",
    ],
  },
  {
    code: "08",
    tag: "DEPLOYMENT",
    title: "Catalog ready in CET",
    detail: "Ready to publish on Configura Marketplace.",
    bullets: ["Zero schema errors", "Updated in minutes"],
  },
];

export const AlysaWorkflowWheelScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const safeDuration = Math.max(120, durationInFrames);
  const f = (frame / safeDuration) * BASE;

  const sceneOpacity = interpolate(f, [0, 14, BASE - 18, BASE], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Smooth slide of ALYSA logo from center toward the left column at the start
  const logoSlideP = interpolate(f, [0, 26], [0, 1], {
    easing: easeOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const logoOffsetX = interpolate(logoSlideP, [0, 1], [340, 0]);
  const logoScale = interpolate(logoSlideP, [0, 1], [1.1, 1]);

  const wheelInOpacity = interpolate(f, [14, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Step through real steps 1 -> 7 with crisp holds and smooth PillarsWheel glides
  const activeIndex = interpolate(
    f,
    [0, 62, 76, 118, 132, 174, 188, 230, 244, 286, 300, 342, 356, 404],
    [1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7],
    {
      easing: smoothScrollEase,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const scrollFogExit = interpolate(f, [396, 420], [0, 1], {
    easing: Easing.bezier(0.18, 1, 0.32, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const rowHeight = 92;
  const currentRounded = Math.min(7, Math.max(1, Math.round(activeIndex)));
  const currentStep = WORKFLOW_STEPS[currentRounded];

  const stepStarts = [0, 0, 70, 126, 182, 238, 294, 350];
  const localStepFrame = Math.max(0, f - (stepStarts[currentRounded] ?? 0));
  const detailSpring = spring({
    frame: localStepFrame,
    fps,
    config: { damping: 20, stiffness: 150 },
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

      {/* Dark radial vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 68% 64% at 50% 50%, rgba(255,255,255,0.04) 0%, rgba(7,7,9,0.58) 62%, rgba(7,7,9,0.96) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* BALANCED CENTERED SPLIT LAYOUT (1640px max-width centered cleanly in 1920px DOM) */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          width: "100%",
          maxWidth: 1660,
          height: "100%",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "640px 1px 1fr",
          alignItems: "center",
          padding: "0 48px",
          gap: 64,
          boxSizing: "border-box",
          transform: `translateY(${-scrollFogExit * 180}px)`,
          filter: scrollFogExit > 0.02 ? `blur(${scrollFogExit * 14}px)` : "none",
        }}
      >
        {/* LEFT COLUMN: White ALYSA Logo + Detailed Step Breakdown */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            transform: `translateX(${logoOffsetX}px)`,
          }}
        >
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 12.5,
              fontWeight: 500,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "#A1A1AA",
              marginBottom: 18,
              opacity: wheelInOpacity,
            }}
          >
            SERVEX AI · YOU ASK, ALYSA BUILDS IT ALL
          </div>

          <Img
            src={staticFile("alysa_wordmark_white.svg")}
            style={{
              width: 276,
              height: 110,
              objectFit: "contain",
              transform: `scale(${logoScale})`,
              transformOrigin: "left center",
              filter: "drop-shadow(0 0 32px rgba(255, 255, 255, 0.12))",
              marginBottom: 34,
            }}
          />

          {/* Detailed borderless breakdown synced with the active wheel step */}
          <div
            style={{
              borderTop: "1px solid rgba(255, 255, 255, 0.14)",
              paddingTop: 24,
              width: "100%",
              opacity: wheelInOpacity,
              transform: `translateY(${(1 - detailSpring) * 10}px)`,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                fontFamily: FONT_MONO,
                fontSize: 12.5,
                fontWeight: 500,
                letterSpacing: "0.12em",
                color: "#A1A1AA",
                marginBottom: 14,
              }}
            >
              <span style={{ color: "#FFFFFF" }}>STEP {currentStep.code} / 07</span>
              <span style={{ color: "#3F3F46" }}>·</span>
              <span>{currentStep.tag}</span>
            </div>

            <div
              style={{
                fontSize: 22,
                fontWeight: 300,
                lineHeight: 1.46,
                color: "#F4F4F5",
                marginBottom: 20,
                minHeight: 96,
              }}
            >
              {currentStep.detail}
            </div>

            {/* Concrete Process Sub-Details (What ALYSA shows, does & delivers) */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 11,
                minHeight: 74,
              }}
            >
              {currentStep.bullets.map((b, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 10,
                    fontSize: 15.5,
                    fontWeight: 300,
                    lineHeight: 1.4,
                    color: "#A1A1AA",
                  }}
                >
                  <span style={{ color: "#FFFFFF", fontSize: 12, marginTop: 3 }}>—</span>
                  <span>{b}</span>
                </div>
              ))}
            </div>

            {/* Minimalist 7-step progress indicator */}
            <div style={{ display: "flex", gap: 6, marginTop: 28, width: 320 }}>
              {[1, 2, 3, 4, 5, 6, 7].map((stepNum) => (
                <div
                  key={stepNum}
                  style={{
                    height: 2,
                    flex: stepNum === currentRounded ? 2.4 : 1,
                    backgroundColor:
                      stepNum === currentRounded
                        ? "#FFFFFF"
                        : stepNum < currentRounded
                        ? "rgba(255,255,255,0.42)"
                        : "rgba(255,255,255,0.14)",
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* SUBTLE VERTICAL ARCHITECTURAL DIVIDER */}
        <div
          style={{
            height: 460,
            width: 1,
            background:
              "linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.14) 50%, rgba(255,255,255,0) 100%)",
            opacity: wheelInOpacity,
          }}
        />

        {/* RIGHT COLUMN: PILLARS-STYLE VERTICAL WHEEL (COMPACT SHORT UNDERLINE) */}
        <div
          style={{
            height: 740,
            position: "relative",
            overflow: "hidden",
            opacity: wheelInOpacity,
          }}
        >
          {/* Top & Bottom Feathered Dark Masks */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: 150,
              background: "linear-gradient(180deg, #070709 10%, rgba(7,7,9,0) 100%)",
              zIndex: 12,
              pointerEvents: "none",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: 150,
              background: "linear-gradient(0deg, #070709 10%, rgba(7,7,9,0) 100%)",
              zIndex: 12,
              pointerEvents: "none",
            }}
          />

          {/* Center Active Focus Row with SHORT, refined underline */}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: "50%",
              transform: "translateY(-50%)",
              height: rowHeight,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              zIndex: 10,
              pointerEvents: "none",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <svg width="13" height="13" viewBox="0 0 16 16" fill="#FFFFFF" style={{ flexShrink: 0 }}>
                <path d="M4 3L13 8L4 13V3Z" />
              </svg>
              <div style={{ display: "inline-flex", flexDirection: "column", gap: 8 }}>
                <span
                  style={{
                    fontSize: 40,
                    fontWeight: 400,
                    letterSpacing: "-0.03em",
                    color: "#FFFFFF",
                    lineHeight: 1.05,
                  }}
                >
                  {currentStep.title}
                </span>
                {/* Short, refined fading hairline underline (not full width) */}
                <span
                  style={{
                    display: "block",
                    width: 190,
                    height: 1,
                    background:
                      "linear-gradient(90deg, rgba(255,255,255,0.65) 0%, rgba(255,255,255,0) 100%)",
                  }}
                />
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                fontFamily: FONT_MONO,
                fontSize: 11.5,
                fontWeight: 500,
                letterSpacing: "0.1em",
                color: "#A1A1AA",
                flexShrink: 0,
              }}
            >
              <span>{currentStep.tag}</span>
              <span
                style={{
                  width: 5,
                  height: 5,
                  borderRadius: "50%",
                  backgroundColor: "#FFFFFF",
                }}
              />
            </div>
          </div>

          {/* Scrolling Wheel Track */}
          <div
            style={{
              position: "absolute",
              left: 29,
              right: 0,
              top: "50%",
              transform: `translateY(${-activeIndex * rowHeight - rowHeight / 2}px)`,
            }}
          >
            {WORKFLOW_STEPS.map((item, idx) => {
              const dist = Math.abs(idx - activeIndex);
              const isSelected = dist < 0.45;
              return (
                <div
                  key={item.code}
                  style={{
                    height: rowHeight,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    fontSize: 38,
                    fontWeight: 300,
                    letterSpacing: "-0.03em",
                    color: "#71717A",
                    opacity: isSelected ? 0 : Math.max(0.14, 0.7 - dist * 0.2),
                  }}
                >
                  <span>{item.title}</span>
                  <span
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 11.5,
                      letterSpacing: "0.1em",
                      color: "#52525B",
                    }}
                  >
                    {item.code}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Dark Mist Exit Overlay */}
      {scrollFogExit > 0.01 && (
        <AbsoluteFill
          style={{
            pointerEvents: "none",
            opacity: scrollFogExit,
            background:
              "radial-gradient(ellipse at 50% 50%, rgba(7,7,9,0.8) 0%, rgba(7,7,9,0.96) 65%, #070709 100%)",
          }}
        />
      )}
    </AbsoluteFill>
  );
};
