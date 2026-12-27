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

const BASE = 540;
const LINE_HEIGHT = 34;
const TOTAL_LINES = WBS_XML_LINES.length; // 7,771 real lines from WBS.XML

const easeInOutExpo = Easing.bezier(0.76, 0, 0.24, 1);
const easeOut = Easing.bezier(0.22, 1, 0.36, 1);
const FONT_SANS = 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
const FONT_MONO = '"SFMono-Regular", ui-monospace, Menlo, Monaco, Consolas, monospace';

interface StopConfig {
  index: string;
  side: "left" | "right";
  centerLine: number; // 1-based real line number in WBS.XML
  range: [number, number]; // 1-based highlighted real line range
  keyLines: number[]; // 1-based exact lines to bold/accent
  baseIndent: number; // leading spaces to strip so deeply nested XML stays centered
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
    eyebrow: "Brand rules",
    title: "Brand, currency, and official price list",
    copy: "Before listing a single item, the XML defines the manufacturer, units, and price list governing the entire catalog.",
    echoTop: "ACTIVE PRICE LIST",
    echoMain: "P1 · USD",
    echoSub: "WB MANUFACTURING · INCHES",
  },
  {
    index: "02",
    side: "right",
    centerLine: 68,
    range: [58, 79],
    keyLines: [58, 59, 60, 62, 69, 70, 71, 73],
    baseIndent: 12,
    eyebrow: "Central library",
    title: "Each finish is defined once",
    copy: "Colors, woods, and fabrics live in one shared library to be reused across hundreds of products without duplicating files.",
    echoTop: ".GM TEXTURES",
    echoMain: "60+ finishes",
    echoSub: "White · Almond · Dove Grey · Black",
  },
  {
    index: "03",
    side: "left",
    centerLine: 1724,
    range: [1707, 1740],
    keyLines: [1707, 1708, 1711, 1716, 1724, 1732, 1733, 1734, 1737],
    baseIndent: 16,
    eyebrow: "Options & upcharges",
    title: "Modular options for scalable pricing",
    copy: "Instead of creating thousands of rows per combination, Configura groups accessories and upcharges into reusable blocks.",
    echoTop: "ACTIVE UPCHARGE",
    echoMain: "+$12 USD",
    echoSub: "-SG · Steel Glide (AdditionalOpt-C)",
  },
  {
    index: "04",
    side: "right",
    centerLine: 3120,
    range: [3102, 3144],
    keyLines: [3102, 3103, 3104, 3107, 3111, 3128, 3138, 3141],
    baseIndent: 16,
    eyebrow: "Live assembly",
    title: "Each SKU simply links 3D and options",
    copy: "Each SKU links its base price, 3D geometry, and option references. Catalogue Creator calculates the total instantly.",
    echoTop: "CHR14-C ASSEMBLED",
    echoMain: "$264 USD",
    echoSub: "Base $252 + Option $12 · 3-CHR14-C.cmsym",
  },
  {
    index: "05",
    side: "left",
    centerLine: 7210,
    range: [7185, 7230],
    keyLines: [7185, 7186, 7191, 7200, 7205, 7210, 7223, 7226],
    baseIndent: 8,
    eyebrow: "Commercial catalog",
    title: "The exact tree the designer sees",
    copy: "At the end, it builds the navigable tree. Since it's structured XML, no manual edits are needed: it can be fully automated.",
    echoTop: "CET MENU",
    echoMain: "WB SEATING",
    echoSub: "Seating → Sconnie → CHR14-C",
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

export const CetXmlTourScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const safeDuration = Math.max(120, durationInFrames);
  const f = (frame / safeDuration) * BASE;

  const sceneOpacity = interpolate(f, [0, 14, BASE - 16, BASE], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Crisp holds + dramatic high-speed zip-scroll bursts across all 7,771 real lines
  const stopRanges: Array<[number, number]> = [
    [0, 92],
    [112, 200],
    [222, 310],
    [332, 422],
    [444, 540],
  ];

  // Current real 1-based line number centered on screen
  const currentLineFloat = interpolate(
    f,
    [0, 92, 112, 200, 222, 310, 332, 422, 444, 540],
    [
      STOPS[0].centerLine,
      STOPS[0].centerLine,
      STOPS[1].centerLine,
      STOPS[1].centerLine,
      STOPS[2].centerLine,
      STOPS[2].centerLine,
      STOPS[3].centerLine,
      STOPS[3].centerLine,
      STOPS[4].centerLine,
      STOPS[4].centerLine,
    ],
    { easing: easeInOutExpo, extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const baseIndent = Math.round(
    interpolate(
      f,
      [0, 92, 112, 200, 222, 310, 332, 422, 444, 540],
      [
        STOPS[0].baseIndent,
        STOPS[0].baseIndent,
        STOPS[1].baseIndent,
        STOPS[1].baseIndent,
        STOPS[2].baseIndent,
        STOPS[2].baseIndent,
        STOPS[3].baseIndent,
        STOPS[3].baseIndent,
        STOPS[4].baseIndent,
        STOPS[4].baseIndent,
      ],
      { easing: easeInOutExpo, extrapolateLeft: "clamp", extrapolateRight: "clamp" }
    )
  );

  // Detect zip-scroll intensity for kinetic motion blur & subtle 3D ribbon tilt
  const zipIntensity = Math.max(
    interpolate(f, [92, 102, 112], [0, 0.55, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    interpolate(f, [200, 211, 222], [0, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    interpolate(f, [310, 321, 332], [0, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    interpolate(f, [422, 433, 444], [0, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
  );

  const activeIdx =
    f < 102 ? 0 : f < 211 ? 1 : f < 321 ? 2 : f < 433 ? 3 : 4;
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
    interpolate(f, [stopEnd - 10, stopEnd], [1, activeIdx === 4 ? 1 : 0], {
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

  // Virtualized viewport: render only the ~36 real lines visible around currentLineFloat
  const halfWindow = 18;
  const firstIdx = Math.max(0, Math.floor(currentLineFloat - 1) - halfWindow);
  const lastIdx = Math.min(TOTAL_LINES - 1, Math.ceil(currentLineFloat - 1) + halfWindow);
  const visibleSlice: Array<{ lineNum: number; text: string; topPx: number }> = [];
  for (let idx = firstIdx; idx <= lastIdx; idx++) {
    const lineNum = idx + 1;
    const topPx = 540 + (lineNum - currentLineFloat) * LINE_HEIGHT - LINE_HEIGHT / 2;
    visibleSlice.push({
      lineNum,
      text: stripLeadingSpaces(WBS_XML_LINES[idx], baseIndent),
      topPx,
    });
  }

  const isLeftPrimary = activeStop.side === "left";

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
      {/* 1. Full-bleed Architectural Topography Background */}
      <div style={{ position: "absolute", inset: 0, opacity: 0.42, pointerEvents: "none" }}>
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

      {/* Soft radial vignette so center XML and borderless typography stay razor-sharp */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 68% 72% at 50% 50%, rgba(255,255,255,0.88) 0%, rgba(255,255,255,0.52) 62%, rgba(255,255,255,0.18) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* 2. Ultra-Minimal Floating Top Bar (No Containers) */}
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
          <span style={{ width: 7, height: 7, borderRadius: "50%", backgroundColor: "#111111" }} />
          <span style={{ fontFamily: FONT_MONO, fontSize: 14.5, fontWeight: 500, letterSpacing: "0.04em", color: "#111111" }}>
            WBS.XML
          </span>
          <span style={{ fontSize: 14, color: "#71717A", fontWeight: 300 }}>
            · Real CET OFDA XML file
          </span>
        </div>

        {/* Live Line Counter proving massive 7,771-line scale */}
        <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
          <span style={{ fontSize: 12, fontWeight: 500, letterSpacing: "0.12em", color: "#71717A" }}>
            LINE
          </span>
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 22,
              fontWeight: 400,
              color: "#111111",
              minWidth: 74,
              textAlign: "right",
            }}
          >
            {realLineCounter.toLocaleString("en-US")}
          </span>
          <span style={{ fontFamily: FONT_MONO, fontSize: 14, color: "#A1A1AA" }}>
            / {TOTAL_LINES.toLocaleString("en-US")}
          </span>
        </div>
      </div>

      {/* 3. CENTERPIECE: VIRTUALIZED REAL WBS.XML RIBBON (ALL 7,771 REAL LINES) */}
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
        {/* Ultra-fine architectural vertical hairline rails */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: "rgba(255, 255, 255, 0.72)",
            backdropFilter: "blur(8px)",
            borderLeft: "1px solid rgba(24, 24, 27, 0.1)",
            borderRight: "1px solid rgba(24, 24, 27, 0.1)",
            pointerEvents: "none",
          }}
        />

        {/* Center active-band subtle focal glow */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: 0,
            right: 0,
            height: 440,
            transform: "translateY(-50%)",
            background:
              "linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.92) 18%, rgba(255,255,255,0.92) 82%, rgba(255,255,255,0) 100%)",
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
          {visibleSlice.map(({ lineNum, text, topPx }) => {
            const inRange =
              zipIntensity < 0.35 &&
              lineNum >= activeStop.range[0] &&
              lineNum <= activeStop.range[1];
            const isKey = inRange && activeKeySet.has(lineNum);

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
                  opacity: inRange ? (isKey ? 1 : 0.72) : 0.2,
                  transform: isKey ? "translateX(5px)" : "translateX(0px)",
                  borderLeft: isKey ? "3px solid #111111" : "3px solid transparent",
                }}
              >
                <span
                  style={{
                    width: 56,
                    fontSize: 12,
                    color: inRange ? "#71717A" : "#A1A1AA",
                    flexShrink: 0,
                  }}
                >
                  {String(lineNum).padStart(4, "0")}
                </span>
                <span
                  style={{
                    color: isKey ? "#09090B" : inRange ? "#3F3F46" : "#71717A",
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
            background: "linear-gradient(180deg, #FFFFFF 14%, rgba(255,255,255,0) 100%)",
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
            background: "linear-gradient(0deg, #FFFFFF 14%, rgba(255,255,255,0) 100%)",
            zIndex: 6,
            pointerEvents: "none",
          }}
        />
      </div>

      {/* 4. LEFT FLANK (Borderless Editorial Typography) */}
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
                color: "#71717A",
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
                color: "#111111",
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
                color: "#52525B",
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
                color: "#111111",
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
                color: "#52525B",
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
          backgroundColor: isLeftPrimary ? "#111111" : "#D4D4D8",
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
            backgroundColor: isLeftPrimary ? "#111111" : "#A1A1AA",
          }}
        />
      </div>

      {/* 5. RIGHT FLANK (Borderless Editorial Typography) */}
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
                color: "#71717A",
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
                color: "#111111",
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
                color: "#52525B",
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
                color: "#111111",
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
                color: "#52525B",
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
          backgroundColor: !isLeftPrimary ? "#111111" : "#D4D4D8",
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
            backgroundColor: !isLeftPrimary ? "#111111" : "#A1A1AA",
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
          backgroundColor: "#E4E4E7",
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
            backgroundColor: "#111111",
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
              backgroundColor: idx === activeIdx ? "#111111" : idx < activeIdx ? "#71717A" : "#D4D4D8",
            }}
          />
        ))}
      </div>
    </AbsoluteFill>
  );
};
