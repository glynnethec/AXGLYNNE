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
import { WBS_XML_LINES } from "./wbsXmlLines";

const BASE = 460;
const LINE_HEIGHT = 34;
const TOTAL_LINES = WBS_XML_LINES.length; // 7,771 real lines from WBS.XML

const easeInOutExpo = Easing.bezier(0.76, 0, 0.24, 1);
const easeOut = Easing.bezier(0.22, 1, 0.36, 1);
const FONT_SANS = 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
const FONT_MONO = '"SFMono-Regular", ui-monospace, Menlo, Monaco, Consolas, monospace';

interface StopConfig {
  index: string;
  side: "left" | "right";
  centerLine: number;
  range: [number, number];
  keyLines: number[];
  baseIndent: number;
  eyebrow: string;
  title: string;
  copy: string;
  echoTop: string;
  echoMain: string;
  echoSub: string;
}

const STOPS: StopConfig[] = [
  {
    index: "01",
    side: "left",
    centerLine: 48,
    range: [40, 57],
    keyLines: [40, 41, 42, 44, 46, 47, 48],
    baseIndent: 8,
    eyebrow: "Surgical injection",
    title: "OFDA structure 100% intact",
    copy: "Harness AI engines inject each change structurally into the master XML without altering namespaces, hierarchy, or brand rules.",
    echoTop: "XSD SCHEMA",
    echoMain: "0 DOM Errors",
    echoSub: "OFDA 4.0 · CET SCHEMA GUARD",
  },
  {
    index: "02",
    side: "right",
    centerLine: 1724,
    range: [1707, 1740],
    keyLines: [1707, 1708, 1711, 1716, 1724, 1732, 1733, 1734, 1737],
    baseIndent: 16,
    eyebrow: "Options & surcharges",
    title: "Every option updated in its node",
    copy: "All active surcharges (-FG, -SG, PRM, -CA) are injected precisely into their <OptionPrice> tag, leaving $0 cells untouched.",
    echoTop: "INJECTED SURCHARGE",
    echoMain: "+$12.96 USD",
    echoSub: "-SG · Steel Glide (+8.0% from $12.00)",
  },
  {
    index: "03",
    side: "left",
    centerLine: 3120,
    range: [3102, 3144],
    keyLines: [3102, 3103, 3104, 3107, 3111, 3128, 3138, 3141],
    baseIndent: 16,
    eyebrow: "Base prices & links",
    title: "108 changes injected with precision",
    copy: "Every List Price updates directly in the XML tree, keeping all 95 FeatureRef links and 3D geometries 100% synchronized.",
    echoTop: "CHR14-C UPDATED",
    echoMain: "$285.12 USD",
    echoSub: "Base $272.16 + Option $12.96 · 100% CET",
  },
  {
    index: "04",
    side: "right",
    centerLine: 7210,
    range: [7185, 7230],
    keyLines: [7185, 7186, 7191, 7200, 7205, 7210, 7223, 7226],
    baseIndent: 8,
    eyebrow: "Ready for CET Designer",
    title: "Just upload to CET and it's all set",
    copy: "No manual editing or rework: download the certified XML catalog, load it into CET Designer, and everything updates instantly.",
    echoTop: "READY TO UPLOAD",
    echoMain: "100% CET",
    echoSub: "68 SKUs · 108 changes · SHA-256 verified",
  },
];

const KEY_LINE_SETS = STOPS.map((s) => new Set(s.keyLines));

function stripLeadingSpaces(line: string, count: number): string {
  let i = 0;
  while (i < count && i < line.length && line[i] === " ") {
    i++;
  }
  return line.slice(i);
}

// Reflect the injected +8.0% price values right inside the real XML lines so the viewer sees live updated XML!
function applyInjectedValues(lineNum: number, text: string): { text: string; injected: boolean } {
  if (lineNum >= 1715 && lineNum <= 1738 && text.includes(">12<")) {
    return { text: text.replace(">12<", ">12.96<"), injected: true };
  }
  if (lineNum >= 1715 && lineNum <= 1738 && text.includes(">12.00<")) {
    return { text: text.replace(">12.00<", ">12.96<"), injected: true };
  }
  if (lineNum >= 3105 && lineNum <= 3142 && text.includes(">252<")) {
    return { text: text.replace(">252<", ">272.16<"), injected: true };
  }
  if (lineNum >= 3105 && lineNum <= 3142 && text.includes(">252.00<")) {
    return { text: text.replace(">252.00<", ">272.16<"), injected: true };
  }
  return { text, injected: false };
}

export const CetXmlInjectedDarkScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const safeDuration = Math.max(120, durationInFrames);
  const f = (frame / safeDuration) * BASE;

  const sceneOpacity = interpolate(f, [0, 14, BASE - 16, BASE], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const stopRanges: Array<[number, number]> = [
    [0, 96],
    [118, 214],
    [236, 332],
    [354, 460],
  ];

  const currentLineFloat = interpolate(
    f,
    [0, 96, 118, 214, 236, 332, 354, 460],
    [
      STOPS[0].centerLine,
      STOPS[0].centerLine,
      STOPS[1].centerLine,
      STOPS[1].centerLine,
      STOPS[2].centerLine,
      STOPS[2].centerLine,
      STOPS[3].centerLine,
      STOPS[3].centerLine,
    ],
    { easing: easeInOutExpo, extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const baseIndent = Math.round(
    interpolate(
      f,
      [0, 96, 118, 214, 236, 332, 354, 460],
      [
        STOPS[0].baseIndent,
        STOPS[0].baseIndent,
        STOPS[1].baseIndent,
        STOPS[1].baseIndent,
        STOPS[2].baseIndent,
        STOPS[2].baseIndent,
        STOPS[3].baseIndent,
        STOPS[3].baseIndent,
      ],
      { easing: easeInOutExpo, extrapolateLeft: "clamp", extrapolateRight: "clamp" }
    )
  );

  const zipIntensity = Math.max(
    interpolate(f, [96, 107, 118], [0, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    interpolate(f, [214, 225, 236], [0, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    interpolate(f, [332, 343, 354], [0, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
  );

  const activeIdx = f < 107 ? 0 : f < 225 ? 1 : f < 343 ? 2 : 3;
  const activeStop = STOPS[activeIdx];
  const activeKeySet = KEY_LINE_SETS[activeIdx];
  const [stopStart, stopEnd] = stopRanges[activeIdx];

  const calloutIn = spring({
    frame: Math.max(0, f - stopStart),
    fps,
    config: { damping: 20, stiffness: 145 },
  });
  const calloutOpacity =
    interpolate(f, [stopStart, stopStart + 10], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) *
    interpolate(f, [stopEnd - 10, stopEnd], [1, activeIdx === 3 ? 1 : 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  const leaderWidth = interpolate(calloutIn, [0, 1], [0, 54], {
    easing: easeOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const realLineCounter = Math.min(TOTAL_LINES, Math.max(1, Math.round(currentLineFloat)));
  const depthPct = interpolate(realLineCounter, [1, TOTAL_LINES], [2, 96], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const halfWindow = 18;
  const firstIdx = Math.max(0, Math.floor(currentLineFloat - 1) - halfWindow);
  const lastIdx = Math.min(TOTAL_LINES - 1, Math.ceil(currentLineFloat - 1) + halfWindow);
  const visibleSlice: Array<{ lineNum: number; text: string; injected: boolean; topPx: number }> = [];
  for (let idx = firstIdx; idx <= lastIdx; idx++) {
    const lineNum = idx + 1;
    const topPx = 540 + (lineNum - currentLineFloat) * LINE_HEIGHT - LINE_HEIGHT / 2;
    const raw = stripLeadingSpaces(WBS_XML_LINES[idx], baseIndent);
    const { text, injected } = applyInjectedValues(lineNum, raw);
    visibleSlice.push({ lineNum, text, injected, topPx });
  }

  const isLeftPrimary = activeStop.side === "left";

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
      {/* 1. Full-bleed Dark Architectural Topography Background */}
      <div style={{ position: "absolute", inset: 0, opacity: 0.34, pointerEvents: "none" }}>
        <Topography
          lightMode={false}
          color="#52525B"
          lineCount={18}
          lineWidth={0.95}
          elevation={0.95}
          foreground={0.25}
          tilt={76}
          speed={0.07}
          direction="right"
          glow={0}
          depthOfField={0}
          fog={0.38}
          mouseInteraction={false}
          intro={false}
          scale={0.7}
          opacity={0.42}
          markers="plus"
          style={{ width: "100%", height: "100%" }}
        />
      </div>

      {/* Soft dark radial vignette so center XML and borderless white typography stay razor-sharp */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 68% 72% at 50% 50%, rgba(7,7,9,0.78) 0%, rgba(7,7,9,0.52) 62%, rgba(7,7,9,0.92) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* 2. Ultra-Minimal Floating Top Bar (Dark Theme Mirror of Scene 4) */}
      <div
        style={{
          position: "absolute",
          top: 44,
          left: 68,
          right: 68,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          zIndex: 30,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ width: 7, height: 7, borderRadius: "50%", backgroundColor: "#22C55E" }} />
          <span style={{ fontFamily: FONT_MONO, fontSize: 14.5, fontWeight: 500, letterSpacing: "0.04em", color: "#FFFFFF" }}>
            WBS_updated.XML
          </span>
          <span style={{ fontSize: 14, color: "#A1A1AA", fontWeight: 300 }}>
            · Injected by SERVEX Harness AI · 100% CET Certified
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
          <span style={{ fontSize: 12, fontWeight: 500, letterSpacing: "0.12em", color: "#71717A" }}>
            LINE
          </span>
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 22,
              fontWeight: 400,
              color: "#FFFFFF",
              minWidth: 74,
              textAlign: "right",
            }}
          >
            {realLineCounter.toLocaleString("en-US")}
          </span>
          <span style={{ fontFamily: FONT_MONO, fontSize: 14, color: "#71717A" }}>
            / {TOTAL_LINES.toLocaleString("en-US")}
          </span>
        </div>
      </div>

      {/* 3. CENTERPIECE: DARK VIRTUALIZED REAL WBS.XML RIBBON */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: 0,
          bottom: 0,
          width: 780,
          transform: `translateX(-50%) perspective(1600px) rotateX(${zipIntensity * 9}deg) scale(${1 - zipIntensity * 0.025})`,
          zIndex: 10,
          overflow: "hidden",
        }}
      >
        {/* Dark glass vertical rails */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: "rgba(10, 10, 14, 0.78)",
            backdropFilter: "blur(10px)",
            borderLeft: "1px solid rgba(255, 255, 255, 0.1)",
            borderRight: "1px solid rgba(255, 255, 255, 0.1)",
            pointerEvents: "none",
          }}
        />

        {/* Center active-band subtle dark focal band */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: 0,
            right: 0,
            height: 440,
            transform: "translateY(-50%)",
            background:
              "linear-gradient(180deg, rgba(10,10,14,0) 0%, rgba(16,16,22,0.92) 18%, rgba(16,16,22,0.92) 82%, rgba(10,10,14,0) 100%)",
            pointerEvents: "none",
            zIndex: 1,
          }}
        />

        {/* Virtualized Real XML Lines */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 2,
            filter: zipIntensity > 0.08 ? `blur(${zipIntensity * 2.2}px)` : "none",
          }}
        >
          {visibleSlice.map(({ lineNum, text, injected, topPx }) => {
            const inRange =
              zipIntensity < 0.35 &&
              lineNum >= activeStop.range[0] &&
              lineNum <= activeStop.range[1];
            const isKey = inRange && (activeKeySet.has(lineNum) || injected);

            return (
              <div
                key={lineNum}
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  top: topPx,
                  height: LINE_HEIGHT,
                  display: "flex",
                  alignItems: "center",
                  padding: "0 26px 0 22px",
                  fontFamily: FONT_MONO,
                  fontSize: isKey ? 15.5 : 14.5,
                  whiteSpace: "pre",
                  opacity: inRange ? (isKey ? 1 : 0.68) : 0.2,
                  transform: isKey ? "translateX(5px)" : "translateX(0px)",
                  borderLeft: injected
                    ? "3px solid #22C55E"
                    : isKey
                    ? "3px solid #FFFFFF"
                    : "3px solid transparent",
                  backgroundColor: injected ? "rgba(34, 197, 94, 0.09)" : "transparent",
                }}
              >
                <span
                  style={{
                    width: 56,
                    fontSize: 12,
                    color: inRange ? "#71717A" : "#3F3F46",
                    flexShrink: 0,
                  }}
                >
                  {String(lineNum).padStart(4, "0")}
                </span>
                <span
                  style={{
                    color: injected
                      ? "#4ADE80"
                      : isKey
                      ? "#FFFFFF"
                      : inRange
                      ? "#A1A1AA"
                      : "#52525B",
                    fontWeight: isKey ? 500 : 400,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {text}
                </span>
              </div>
            );
          })}
        </div>

        {/* Feathered Top & Bottom Infinite Fade Masks */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 200,
            background: "linear-gradient(180deg, #070709 14%, rgba(7,7,9,0) 100%)",
            zIndex: 6,
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 200,
            background: "linear-gradient(0deg, #070709 14%, rgba(7,7,9,0) 100%)",
            zIndex: 6,
            pointerEvents: "none",
          }}
        />
      </div>

      {/* 4. LEFT FLANK (Borderless Editorial Typography — Dark Theme) */}
      <div
        style={{
          position: "absolute",
          left: 68,
          top: "50%",
          width: 430,
          transform: `translateY(-50%) translateX(${(1 - calloutIn) * -22}px)`,
          opacity: calloutOpacity,
          zIndex: 20,
          textAlign: "right",
        }}
      >
        {isLeftPrimary ? (
          <div>
            <div
              style={{
                fontSize: 13,
                fontWeight: 500,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "#A1A1AA",
                marginBottom: 12,
              }}
            >
              {activeStop.index} · {activeStop.eyebrow}
            </div>
            <div
              style={{
                fontSize: 42,
                fontWeight: 400,
                letterSpacing: "-0.03em",
                lineHeight: 1.1,
                color: "#FFFFFF",
                marginBottom: 16,
              }}
            >
              {activeStop.title}
            </div>
            <div
              style={{
                fontSize: 18.5,
                fontWeight: 300,
                lineHeight: 1.52,
                color: "#D4D4D8",
              }}
            >
              {activeStop.copy}
            </div>
          </div>
        ) : (
          <div>
            <div
              style={{
                fontSize: 12.5,
                fontWeight: 500,
                letterSpacing: "0.14em",
                color: "#71717A",
                marginBottom: 8,
              }}
            >
              {activeStop.echoTop}
            </div>
            <div
              style={{
                fontSize: 52,
                fontWeight: 300,
                letterSpacing: "-0.035em",
                lineHeight: 1.05,
                color: "#FFFFFF",
                marginBottom: 10,
              }}
            >
              {activeStop.echoMain}
            </div>
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: 14,
                fontWeight: 400,
                color: "#A1A1AA",
              }}
            >
              {activeStop.echoSub}
            </div>
          </div>
        )}
      </div>

      {/* Left Hairline Leader Connector */}
      <div
        style={{
          position: "absolute",
          right: "calc(50% + 390px)",
          top: "50%",
          width: leaderWidth,
          height: 1.5,
          backgroundColor: isLeftPrimary ? "#FFFFFF" : "#3F3F46",
          opacity: calloutOpacity,
          zIndex: 20,
        }}
      >
        <span
          style={{
            position: "absolute",
            right: -4,
            top: -3.5,
            width: 8,
            height: 8,
            borderRadius: "50%",
            backgroundColor: isLeftPrimary ? "#FFFFFF" : "#71717A",
          }}
        />
      </div>

      {/* 5. RIGHT FLANK (Borderless Editorial Typography — Dark Theme) */}
      <div
        style={{
          position: "absolute",
          right: 78,
          top: "50%",
          width: 430,
          transform: `translateY(-50%) translateX(${(1 - calloutIn) * 22}px)`,
          opacity: calloutOpacity,
          zIndex: 20,
          textAlign: "left",
        }}
      >
        {!isLeftPrimary ? (
          <div>
            <div
              style={{
                fontSize: 13,
                fontWeight: 500,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "#A1A1AA",
                marginBottom: 12,
              }}
            >
              {activeStop.index} · {activeStop.eyebrow}
            </div>
            <div
              style={{
                fontSize: 42,
                fontWeight: 400,
                letterSpacing: "-0.03em",
                lineHeight: 1.1,
                color: "#FFFFFF",
                marginBottom: 16,
              }}
            >
              {activeStop.title}
            </div>
            <div
              style={{
                fontSize: 18.5,
                fontWeight: 300,
                lineHeight: 1.52,
                color: "#D4D4D8",
              }}
            >
              {activeStop.copy}
            </div>
          </div>
        ) : (
          <div>
            <div
              style={{
                fontSize: 12.5,
                fontWeight: 500,
                letterSpacing: "0.14em",
                color: "#71717A",
                marginBottom: 8,
              }}
            >
              {activeStop.echoTop}
            </div>
            <div
              style={{
                fontSize: 52,
                fontWeight: 300,
                letterSpacing: "-0.035em",
                lineHeight: 1.05,
                color: "#FFFFFF",
                marginBottom: 10,
              }}
            >
              {activeStop.echoMain}
            </div>
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: 14,
                fontWeight: 400,
                color: "#A1A1AA",
              }}
            >
              {activeStop.echoSub}
            </div>
          </div>
        )}
      </div>

      {/* Right Hairline Leader Connector */}
      <div
        style={{
          position: "absolute",
          left: "calc(50% + 390px)",
          top: "50%",
          width: leaderWidth,
          height: 1.5,
          backgroundColor: !isLeftPrimary ? "#FFFFFF" : "#3F3F46",
          opacity: calloutOpacity,
          zIndex: 20,
        }}
      >
        <span
          style={{
            position: "absolute",
            left: -4,
            top: -3.5,
            width: 8,
            height: 8,
            borderRadius: "50%",
            backgroundColor: !isLeftPrimary ? "#FFFFFF" : "#71717A",
          }}
        />
      </div>

      {/* 6. Ultra-Thin Scroll Depth Rail on Far-Right Edge */}
      <div
        style={{
          position: "absolute",
          right: 28,
          top: 130,
          bottom: 130,
          width: 2,
          backgroundColor: "#27272A",
          zIndex: 25,
        }}
      >
        <div
          style={{
            position: "absolute",
            top: `${depthPct}%`,
            left: -2,
            width: 6,
            height: 44,
            borderRadius: 999,
            backgroundColor: "#FFFFFF",
            transform: "translateY(-50%)",
          }}
        />
      </div>

      {/* 7. Minimalist Bottom Progress Dots */}
      <div
        style={{
          position: "absolute",
          bottom: 40,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          alignItems: "center",
          gap: 10,
          zIndex: 30,
        }}
      >
        {STOPS.map((stop, idx) => (
          <div
            key={stop.index}
            style={{
              width: idx === activeIdx ? 34 : 8,
              height: 4,
              borderRadius: 999,
              backgroundColor: idx === activeIdx ? "#FFFFFF" : idx < activeIdx ? "#71717A" : "#27272A",
            }}
          />
        ))}
      </div>
    </AbsoluteFill>
  );
};
