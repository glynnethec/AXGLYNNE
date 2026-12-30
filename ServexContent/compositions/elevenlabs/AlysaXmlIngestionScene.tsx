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

const BASE = 760;
const easeOut = Easing.bezier(0.22, 1, 0.36, 1);
const easeInOut = Easing.bezier(0.45, 0, 0.2, 1);

function popoutCurve(f: number, start: number, inEnd: number, outStart: number, end: number): number {
  if (f <= start || f >= end) return 0;
  if (f < inEnd) {
    return interpolate(f, [start, inEnd], [0, 1], { easing: easeInOut, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  }
  if (f <= outStart) return 1;
  return interpolate(f, [outStart, end], [1, 0], { easing: easeInOut, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
}
const FONT_SANS = 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
const FONT_MONO = '"SFMono-Regular", ui-monospace, Menlo, Monaco, Consolas, monospace';

const MCP_SUBPROCESSES = [
  { name: "Memory Buffer Inspection", tag: "STORAGE_L1", ms: "14ms", start: 34, done: 48 },
  { name: "CET Hierarchy & Namespaces Validation", tag: "DOM_PARSER", ms: "36ms", start: 48, done: 64 },
  { name: "In-Memory SKU & Base Price Indexing", tag: "SKU_INDEXER", ms: "112ms", start: 64, done: 82 },
  { name: "Feature Matrix Classification", tag: "FEATURE_MAP", ms: "82ms", start: 82, done: 98 },
  { name: "Options & Surcharges Extraction <OptionPrice>", tag: "OPTION_PRICE", ms: "145ms", start: 98, done: 116 },
  { name: "SKU-Feature-Option Relational Graph Construction", tag: "GRAPH_SYNTH", ms: "68ms", start: 116, done: 132 },
  { name: "100% CET In-Memory Integrity Certification", tag: "VALIDATOR", ms: "22ms", start: 132, done: 146 },
];

const BASE_FAMILIES = [
  { code: "AE-STOOL", opts: "4 options", desc: "Standard Lotz Armor Edge Color", type: "Armrests" },
  { code: "P-AE-STOOL", opts: "5 options", desc: "Premium Lotz Armor Edge Color", type: "Armrests" },
  { code: "PNS-CATERS-GLIDES", opts: "2 options", desc: "Casters Option", type: "Legs / Bases" },
  { code: "AdditionalOpt-4", opts: "3 options", desc: "Accessories", type: "Colors & Finishes" },
  { code: "AdditionalOpt-C", opts: "3 options", desc: "Accessories", type: "Colors & Finishes" },
  { code: "BK-Finish", opts: "2 options", desc: "Bracket Finish", type: "Colors & Laminates" },
];

const AlysaAvatar: React.FC = () => (
  <div
    style={{
      width: 28,
      height: 28,
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      color: "#3F3F46",
      fontSize: 18,
      fontWeight: 800,
      letterSpacing: "-0.04em",
      flexShrink: 0,
      marginTop: 2,
      position: "relative",
    }}
  >
    <span>A</span>
    <span
      style={{
        position: "absolute",
        right: 2,
        top: 5,
        width: 4,
        height: 4,
        borderRadius: "50%",
        backgroundColor: "#52525B",
      }}
    />
  </div>
);

const SparklesIcon: React.FC<{ color?: string; size?: number }> = ({
  color = "#A1A1AA",
  size = 18,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z" />
    <path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z" />
  </svg>
);

export const AlysaXmlIngestionScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const safeDuration = Math.max(150, durationInFrames);
  const f = (frame / safeDuration) * BASE;

  const sceneOpacity = interpolate(f, [0, 12, BASE - 14, BASE], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Upload progress bar (0 -> 100%)
  const uploadPct = Math.round(
    interpolate(f, [6, 36], [0, 100], {
      easing: easeOut,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const uploadCardSpring = spring({ frame: f, fps, config: { damping: 20, stiffness: 140 } });

  // Pipeline card appears right after upload hits 100%
  const pipelineOpacity = interpolate(f, [26, 38], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pipelineDone = f >= 146;

  // Expand Row 6 MCP terminal log briefly once all 7 steps complete
  const expandGraphLog = f >= 148 && f < 180;

  // Step-by-step vertical scroll through the 5 sections of "12:46 Master XML Catalog"
  // Between each pop-out returning to the chat, the chat scrolls smoothly to the next section!
  const scrollY = interpolate(
    f,
    [0, 174, 198, 286, 304, 392, 410, 492, 510, 586, 602, 760],
    [0, 0, 745, 745, 920, 920, 1345, 1345, 1665, 1665, 1850, 1850],
    { easing: easeInOut, extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Pop-out curves (0 -> 1 -> hold -> 0) for each of the 5 sections inside 12:46 ONLY
  const pop1 = popoutCurve(f, 200, 218, 270, 286); // 1. Basic Data KPIs
  const pop2 = popoutCurve(f, 306, 324, 376, 392); // 2. Excel Matrix Column Structure
  const pop3 = popoutCurve(f, 412, 430, 476, 492); // 3. Base Families ($0 USD)
  const pop4 = popoutCurve(f, 512, 530, 570, 586); // 4. Sample Product Audit (BKT1521)
  const pop5 = popoutCurve(f, 604, 622, 678, 694); // 5. Preview XML in Matrix CTA

  const activePopoutIdx =
    pop1 > 0.01 ? 1 : pop2 > 0.01 ? 2 : pop3 > 0.01 ? 3 : pop4 > 0.01 ? 4 : pop5 > 0.01 ? 5 : 0;
  const activePopoutP = Math.max(pop1, pop2, pop3, pop4, pop5);

  const activePart = activePopoutIdx;

  // Highlight pulse on "Preview XML in Matrix" button in Part 5
  const previewBtnActive = pop5 > 0.7;

  // Final Universal CET Compatibility Spotlight Overlay (f = 696..760)
  const universalP = interpolate(f, [696, 714], [0, 1], {
    easing: easeInOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Combined background blur/dim when EITHER a section pop-out OR the final universal card is active
  const bgFocusP = Math.max(activePopoutP, universalP);

  // Count completed steps
  const completedSteps = MCP_SUBPROCESSES.filter((s) => f >= s.done).length;
  const currentStepNum = Math.min(7, completedSteps + 1);

  // Top-right badge only during the 12:45 Pipeline phase (during 12:46, each pop-out explains itself dead-center!)
  const showPipelineBadge = f < 192;
  const phaseBadge = {
    code: "INGESTION · 7 MCP SUBPROCESSES",
    text: "Backs up XML to cloud, destructures it in RAM, and certifies 100% CET standard compliance.",
  };

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#060608",
        fontFamily: FONT_SANS,
        color: "#F4F4F5",
        opacity: sceneOpacity,
        overflow: "hidden",
      }}
    >
      {/* 1. Dark 3D-Tilted Topographic Horizon */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity: 0.36 }}>
        <Topography
          lightMode={false}
          color="#63666E"
          lineCount={18}
          lineWidth={0.9}
          elevation={0.85}
          foreground={0.28}
          tilt={72}
          speed={0.08}
          direction="right"
          glow={0}
          depthOfField={0}
          fog={0.35}
          mouseInteraction={false}
          intro={false}
          scale={0.68}
          opacity={0.44}
          markers="none"
          style={{ width: "100%", height: "100%" }}
        />
      </div>

      {/* Top dark gradient veil */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, #060608 0%, rgba(6,6,8,0.94) 30%, rgba(6,6,8,0.5) 65%, rgba(6,6,8,0.85) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* 2. LEFT SLIM SIDEBAR (Exact GLYNNE monogram + nav icons) */}
      <aside
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: 68,
          backgroundColor: "#09090B",
          borderRight: "1px solid rgba(255, 255, 255, 0.08)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "20px 0 24px",
          zIndex: 30,
          boxSizing: "border-box",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 28 }}>
          <div
            style={{
              width: 38,
              height: 38,
              border: "1.5px solid #FFFFFF",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 10.5,
              fontWeight: 800,
              lineHeight: 1.02,
              letterSpacing: "0.06em",
              color: "#FFFFFF",
            }}
          >
            <span>GLY</span>
            <span>NNE</span>
          </div>

          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#52525B" strokeWidth="1.6">
            <rect x="3" y="3" width="18" height="18" rx="3" />
            <line x1="9" y1="3" x2="9" y2="21" />
            <polyline points="14 9 17 12 14 15" />
          </svg>

          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 26, marginTop: 14 }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#52525B" strokeWidth="1.6">
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
            </svg>
            <SparklesIcon color="#FFFFFF" size={20} />
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#52525B" strokeWidth="1.6">
              <rect x="3" y="3" width="7" height="7" rx="1" />
              <rect x="14" y="3" width="7" height="7" rx="1" />
              <rect x="3" y="14" width="7" height="7" rx="1" />
              <rect x="14" y="14" width="7" height="7" rx="1" />
            </svg>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 24 }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#52525B" strokeWidth="1.6">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
          </svg>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#52525B" strokeWidth="1.6">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
        </div>
      </aside>

      {/* 3. MAIN SCROLLING INGESTION & AUDIT VIEWPORT */}
      <div
        style={{
          position: "absolute",
          left: 68,
          right: 0,
          top: 0,
          bottom: 162,
          overflow: "hidden",
          zIndex: 10,
          transform: `scale(${1 - bgFocusP * 0.02})`,
          filter: bgFocusP > 0.02 ? `blur(${bgFocusP * 7}px)` : "none",
          opacity: 1 - bgFocusP * 0.72,
        }}
      >
        <div
          style={{
            width: 1120,
            margin: "0 auto",
            paddingTop: 28,
            transform: `translateY(${-scrollY}px)`,
            display: "flex",
            flexDirection: "column",
            gap: 26,
          }}
        >
          {/* =============================================================== */}
          {/* BLOCK A: WHITE FILE UPLOAD CARD (Top Right, exact match)        */}
          {/* =============================================================== */}
          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              transform: `translateY(${(1 - uploadCardSpring) * 16}px)`,
            }}
          >
            <div
              style={{
                width: 344,
                backgroundColor: "#FFFFFF",
                color: "#111111",
                borderRadius: 16,
                padding: "16px 20px",
                boxShadow: "0 16px 40px rgba(0,0,0,0.45)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 9,
                    backgroundColor: "#F4F4F5",
                    border: "1px solid #E4E4E7",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: FONT_MONO,
                    fontSize: 11,
                    fontWeight: 700,
                    color: "#18181B",
                  }}
                >
                  XML
                </div>
                <div>
                  <div style={{ fontSize: 12.5, color: "#52525B", marginBottom: 2 }}>
                    XML file attached for ingestion:
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span
                      style={{
                        fontFamily: FONT_MONO,
                        fontSize: 13.5,
                        fontWeight: 700,
                        backgroundColor: "#F4F4F5",
                        padding: "1px 6px",
                        borderRadius: 4,
                      }}
                    >
                      WBS.XML
                    </span>
                    <span style={{ fontFamily: FONT_MONO, fontSize: 12, color: "#71717A" }}>
                      (393.2 KB)
                    </span>
                  </div>
                </div>
              </div>

              {/* Black Progress Bar */}
              <div
                style={{
                  height: 4,
                  width: "100%",
                  backgroundColor: "#E4E4E7",
                  borderRadius: 999,
                  overflow: "hidden",
                  marginBottom: 10,
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: `${uploadPct}%`,
                    backgroundColor: "#111111",
                  }}
                />
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  fontSize: 12.5,
                  fontWeight: 600,
                  color: "#18181B",
                }}
              >
                <span>{uploadPct === 100 ? "✓ File uploaded and ingested" : "Uploading master XML..."}</span>
                <span style={{ fontFamily: FONT_MONO }}>{uploadPct}%</span>
              </div>
            </div>
          </div>

          {/* =============================================================== */}
          {/* BLOCK B: IN-MEMORY DESTRUCTURING & ANALYSIS PIPELINE (7 STEPS)  */}
          {/* =============================================================== */}
          <div style={{ display: "flex", alignItems: "flex-start", gap: 16, opacity: pipelineOpacity }}>
            <AlysaAvatar />
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
              <span style={{ fontFamily: FONT_MONO, fontSize: 11.5, color: "#52525B" }}>12:45</span>
              <div style={{ fontSize: 17, fontWeight: 700, color: "#FFFFFF" }}>
                Catalog saved successfully in Supabase Storage.
              </div>
              <div style={{ fontSize: 15.5, color: "#A1A1AA", lineHeight: 1.5, marginBottom: 6 }}>
                The file{" "}
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 13.5,
                    backgroundColor: "#18181B",
                    border: "1px solid #27272A",
                    color: "#FFFFFF",
                    padding: "2px 7px",
                    borderRadius: 5,
                  }}
                >
                  WBS.XML
                </span>{" "}
                has been backed up in the secure bucket. Starting in-memory destructuring and analysis of its products, prices, and features...
              </div>

              {/* Pipeline Container Box */}
              <div
                style={{
                  backgroundColor: "rgba(12, 12, 15, 0.94)",
                  border: "1px solid rgba(255, 255, 255, 0.14)",
                  borderRadius: 14,
                  padding: "20px 22px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontSize: 16, fontWeight: 700, color: "#FFFFFF" }}>
                    In-Memory Destructuring &amp; Analysis Pipeline
                  </span>
                  <span style={{ fontFamily: FONT_MONO, fontSize: 12, color: "#71717A" }}>
                    WBS.XML · 393.24 KB
                  </span>
                </div>

                <div style={{ fontSize: 13.5, color: "#A1A1AA", marginBottom: 6 }}>
                  {pipelineDone ? (
                    <>
                      Successfully completed all <strong style={{ color: "#FFFFFF" }}>7 MCP subprocesses</strong> in{" "}
                      <strong style={{ color: "#FFFFFF", fontFamily: FONT_MONO }}>3.99s</strong>. The catalog{" "}
                      <span style={{ fontFamily: FONT_MONO, color: "#FFFFFF", backgroundColor: "#18181B", padding: "1px 6px", borderRadius: 4 }}>
                        WBS.XML
                      </span>{" "}
                      has been destructured in memory with a certified integrity level of{" "}
                      <strong style={{ color: "#FFFFFF" }}>100% CET</strong>:
                    </>
                  ) : (
                    <>
                      Running MCP subprocesses to analyze the master file{" "}
                      <span style={{ fontFamily: FONT_MONO, color: "#FFFFFF", backgroundColor: "#18181B", padding: "1px 6px", borderRadius: 4 }}>
                        WBS.XML
                      </span>{" "}
                      directly in RAM (Zero-Excel). Follow the live progress below:
                    </>
                  )}
                </div>

                {/* 7 MCP Subprocess Rows */}
                {MCP_SUBPROCESSES.map((step, i) => {
                  const isDone = f >= step.done;
                  const isProcessing = f >= step.start && f < step.done;
                  const showLog = i === 5 && expandGraphLog;

                  return (
                    <div
                      key={step.tag}
                      style={{
                        borderRadius: 9,
                        border: isProcessing
                          ? "1px solid rgba(255, 255, 255, 0.42)"
                          : isDone
                          ? "1px solid rgba(255, 255, 255, 0.1)"
                          : "1px solid rgba(255, 255, 255, 0.05)",
                        backgroundColor: isProcessing
                          ? "rgba(255, 255, 255, 0.06)"
                          : isDone
                          ? "rgba(255, 255, 255, 0.025)"
                          : "rgba(255, 255, 255, 0.01)",
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          height: 44,
                          padding: "0 16px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                        }}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                          {isDone ? (
                            <span
                              style={{
                                width: 16,
                                height: 16,
                                borderRadius: "50%",
                                border: "1.4px solid #D4D4D8",
                                color: "#FFFFFF",
                                fontSize: 10,
                                display: "inline-flex",
                                alignItems: "center",
                                justifyContent: "center",
                              }}
                            >
                              ✓
                            </span>
                          ) : isProcessing ? (
                            <span
                              style={{
                                width: 14,
                                height: 14,
                                borderRadius: "50%",
                                border: "2px solid rgba(255,255,255,0.2)",
                                borderTopColor: "#FFFFFF",
                                display: "inline-block",
                                transform: `rotate(${(frame * 15) % 360}deg)`,
                              }}
                            />
                          ) : (
                            <span
                              style={{
                                width: 14,
                                height: 14,
                                borderRadius: "50%",
                                border: "1.2px solid #3F3F46",
                                display: "inline-block",
                              }}
                            />
                          )}

                          <span
                            style={{
                              fontSize: 14,
                              fontWeight: isDone || isProcessing ? 500 : 400,
                              color: isDone || isProcessing ? "#F4F4F5" : "#52525B",
                            }}
                          >
                            {step.name}
                          </span>
                          <span
                            style={{
                              fontFamily: FONT_MONO,
                              fontSize: 10.5,
                              color: isDone || isProcessing ? "#A1A1AA" : "#3F3F46",
                              backgroundColor: "rgba(255,255,255,0.06)",
                              border: "1px solid rgba(255,255,255,0.08)",
                              padding: "2px 7px",
                              borderRadius: 5,
                            }}
                          >
                            {step.tag}
                          </span>
                        </div>

                        <div
                          style={{
                            fontFamily: FONT_MONO,
                            fontSize: 12,
                            color: isProcessing ? "#FFFFFF" : isDone ? "#A1A1AA" : "#3F3F46",
                          }}
                        >
                          {isDone
                            ? `completed · ${step.ms}  ${showLog ? "⌃" : "⌄"}`
                            : isProcessing
                            ? "processing...  ⌄"
                            : "queued  ⌄"}
                        </div>
                      </div>

                      {/* Expanded MCP Terminal Log (Exact match to f_10.jpg) */}
                      {showLog && (
                        <div
                          style={{
                            borderTop: "1px solid rgba(255,255,255,0.08)",
                            backgroundColor: "#050507",
                            padding: "14px 18px",
                            fontFamily: FONT_MONO,
                            fontSize: 12,
                            lineHeight: 1.7,
                            color: "#A1A1AA",
                          }}
                        >
                          <div style={{ color: "#FFFFFF", fontWeight: 600 }}>
                            &gt; mcp::cet_xml_tools.build_relational_tree
                          </div>
                          <div style={{ color: "#71717A", marginBottom: 6 }}>
                            build_relational_tree(link_skus=true, resolve_feature_refs=true)
                          </div>
                          <div>· Linking &lt;FeatureRef&gt; of each SKU to its actual option trees...</div>
                          <div>· Associating products and linked features in memory graph...</div>
                          <div style={{ color: "#E4E4E7" }}>
                            · Bidirectional relational graph fully assembled in memory.
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}

                {/* Pipeline Footer */}
                <div
                  style={{
                    marginTop: 4,
                    paddingTop: 12,
                    borderTop: "1px solid rgba(255,255,255,0.08)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    fontFamily: FONT_MONO,
                    fontSize: 12,
                    color: "#A1A1AA",
                  }}
                >
                  <span>
                    Pipeline:{" "}
                    <strong style={{ color: "#FFFFFF" }}>
                      {pipelineDone ? "7/7 subprocesses completed" : `Step ${currentStepNum} of 7`}
                    </strong>
                  </span>
                  <span>● Zero-Excel In-Memory Pipeline</span>
                </div>
              </div>
            </div>
          </div>

          {/* =============================================================== */}
          {/* BLOCK C: MASTER XML CATALOG AUDIT (KPIs + 2 + 3 + 4)            */}
          {/* =============================================================== */}
          <div style={{ display: "flex", alignItems: "flex-start", gap: 16, paddingTop: 14 }}>
            <AlysaAvatar />
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 18 }}>
              <div>
                <span style={{ fontFamily: FONT_MONO, fontSize: 11.5, color: "#52525B" }}>12:46</span>
                <div style={{ fontSize: 20, fontWeight: 700, color: "#FFFFFF", marginTop: 4, marginBottom: 8 }}>
                  Master XML Catalog Ingested and Destructured in Memory
                </div>
                <div style={{ fontSize: 15, color: "#A1A1AA" }}>
                  The file{" "}
                  <span style={{ fontFamily: FONT_MONO, color: "#FFFFFF", backgroundColor: "#18181B", padding: "2px 7px", borderRadius: 4 }}>
                    WBS.XML
                  </span>{" "}
                  was analyzed without touching Excel. The catalog is ready to receive price update instructions or feature queries.
                </div>
              </div>

              {/* 1. 4 KPI Cards (Exact match to f_13.jpg) */}
              <div
                style={{
                  backgroundColor: "rgba(12, 12, 15, 0.94)",
                  border:
                    activePart === 1
                      ? "1.5px solid rgba(255,255,255,0.48)"
                      : "1px solid rgba(255,255,255,0.12)",
                  borderRadius: 14,
                  padding: 16,
                  display: "grid",
                  gridTemplateColumns: "repeat(4, 1fr)",
                  gap: 14,
                }}
              >
                {[
                  { label: "INDEXED BASE SKUS", value: "68", sub: "Unique product models" },
                  { label: "STRUCTURAL FEATURES", value: "12", sub: "Configuration families" },
                  { label: "COMMERCIAL OPTIONS", value: "110", sub: "Parsed options and finishes" },
                  { label: "DATA INTEGRITY", value: "100% CET", sub: "Validated CET Designer schema" },
                ].map((kpi) => (
                  <div
                    key={kpi.label}
                    style={{
                      backgroundColor: "rgba(255,255,255,0.03)",
                      border: "1px solid rgba(255,255,255,0.08)",
                      borderRadius: 10,
                      padding: "16px 18px",
                    }}
                  >
                    <div style={{ fontFamily: FONT_MONO, fontSize: 10.5, letterSpacing: "0.08em", color: "#71717A", marginBottom: 8 }}>
                      {kpi.label}
                    </div>
                    <div style={{ fontFamily: FONT_MONO, fontSize: 24, fontWeight: 700, color: "#FFFFFF", marginBottom: 4 }}>
                      {kpi.value}
                    </div>
                    <div style={{ fontSize: 12, color: "#71717A" }}>{kpi.sub}</div>
                  </div>
                ))}
              </div>

              {/* 2. Excel Matrix Column Structure (.xlsx / .csv) */}
              <div
                style={{
                  backgroundColor: "rgba(12, 12, 15, 0.94)",
                  border:
                    activePart === 2
                      ? "1.5px solid rgba(255,255,255,0.48)"
                      : "1px solid rgba(255,255,255,0.12)",
                  borderRadius: 14,
                  padding: "20px 22px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
                }}
              >
                <div style={{ fontSize: 16.5, fontWeight: 700, color: "#FFFFFF" }}>
                  2. Excel Matrix Column Structure (.xlsx / .csv)
                </div>
                <div style={{ fontSize: 14, color: "#A1A1AA", lineHeight: 1.5 }}>
                  Based on the catalog destructuring and the records stored in{" "}
                  <span style={{ fontFamily: FONT_MONO, color: "#FFFFFF", backgroundColor: "#18181B", padding: "1px 6px", borderRadius: 4 }}>
                    csv_raw
                  </span>
                  , I have calculated the deterministic matrix of <strong style={{ color: "#FFFFFF" }}>9 columns</strong> used by the engine to build the file. It consists of{" "}
                  <strong style={{ color: "#FFFFFF" }}>5 fixed fields</strong> for the base product and{" "}
                  <strong style={{ color: "#FFFFFF" }}>4 dynamic active commercial surcharge columns</strong>:
                </div>

                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 4 }}>
                  <span style={{ fontFamily: FONT_MONO, fontSize: 11.5, letterSpacing: "0.08em", color: "#D4D4D8", fontWeight: 700 }}>
                    COLUMNS IN EXCEL MATRIX
                  </span>
                  <span
                    style={{
                      backgroundColor: "#FFFFFF",
                      color: "#111111",
                      fontFamily: FONT_MONO,
                      fontSize: 11.5,
                      fontWeight: 700,
                      padding: "3px 10px",
                      borderRadius: 6,
                    }}
                  >
                    9 total columns
                  </span>
                </div>

                {/* 5 Fixed Model Columns */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 10 }}>
                  {[
                    { col: "COL #1", name: "Model #", desc: "Base model code", tag: "SKU Identifier" },
                    { col: "COL #2", name: "List Price", desc: "List price w/o surcharges", tag: "Base Price (USD)" },
                    { col: "COL #3", name: "Weight", desc: "Physical product weight", tag: "Specification" },
                    { col: "COL #4", name: "Classic/ Premium", desc: "Tier or category", tag: "Classification" },
                    { col: "COL #5", name: "Model Name", desc: "Commercial name", tag: "Description" },
                  ].map((c) => (
                    <div
                      key={c.name}
                      style={{
                        backgroundColor: "rgba(255,255,255,0.025)",
                        border: "1px solid rgba(255,255,255,0.08)",
                        borderRadius: 8,
                        padding: "11px 12px",
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                        <span style={{ fontSize: 12.5, fontWeight: 700, color: "#FFFFFF" }}>{c.name}</span>
                        <span style={{ fontFamily: FONT_MONO, fontSize: 9.5, color: "#71717A" }}>{c.col}</span>
                      </div>
                      <div style={{ fontSize: 11, color: "#A1A1AA", marginBottom: 4 }}>{c.desc}</div>
                      <div style={{ fontSize: 10.5, color: "#71717A" }}>{c.tag}</div>
                    </div>
                  ))}
                </div>

                {/* Header Row Preview (Exact dark + white surcharge pills from f_13.jpg) */}
                <div
                  style={{
                    backgroundColor: "#08080A",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: 10,
                    padding: "12px 14px",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT_MONO, fontSize: 10.5, color: "#71717A", marginBottom: 10 }}>
                    <span>HEADER ROW PREVIEW (EXCEL / CSV)</span>
                    <span>ROW 1 · 9 COLUMNS</span>
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {["Model #", "List Price", "Weight", "Classic/ Premium", "Model Name"].map((h) => (
                      <span
                        key={h}
                        style={{
                          fontFamily: FONT_MONO,
                          fontSize: 12,
                          color: "#D4D4D8",
                          backgroundColor: "#18181B",
                          border: "1px solid #27272A",
                          padding: "6px 11px",
                          borderRadius: 6,
                        }}
                      >
                        {h}
                      </span>
                    ))}
                    {["-CA (Casters)", "-FG (Felt Glide)", "-SG (Steel Glide)", "PRM (Premium)"].map((s) => (
                      <span
                        key={s}
                        style={{
                          fontFamily: FONT_MONO,
                          fontSize: 12,
                          fontWeight: 700,
                          color: "#111111",
                          backgroundColor: "#FFFFFF",
                          padding: "6px 11px",
                          borderRadius: 6,
                        }}
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* 3. Base Families & Finishes Included at Standard Cost ($0 USD) */}
              <div
                style={{
                  backgroundColor: "rgba(12, 12, 15, 0.94)",
                  border:
                    activePart === 3
                      ? "1.5px solid rgba(255,255,255,0.48)"
                      : "1px solid rgba(255,255,255,0.12)",
                  borderRadius: 14,
                  padding: "20px 22px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ fontSize: 16.5, fontWeight: 700, color: "#FFFFFF" }}>
                    3. Base Families &amp; Finishes Included at Standard Cost ($0 USD)
                  </div>
                  <span style={{ fontFamily: FONT_MONO, fontSize: 11.5, color: "#A1A1AA", backgroundColor: "#18181B", padding: "3px 10px", borderRadius: 6 }}>
                    12 base families
                  </span>
                </div>
                <div style={{ fontSize: 14, color: "#A1A1AA", lineHeight: 1.5 }}>
                  In the catalog I identified <strong style={{ color: "#FFFFFF" }}>12 base families</strong> (such as fabrics, paints, laminates, and structural options) included at the standard cost of <strong style={{ color: "#FFFFFF" }}>$0 USD</strong>. CET designers can configure these options freely without increasing the product list price:
                </div>

                {/* Search bar + View all (12) matching real UI */}
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div
                    style={{
                      flex: 1,
                      height: 36,
                      backgroundColor: "#09090B",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: 8,
                      padding: "0 12px",
                      display: "flex",
                      alignItems: "center",
                      fontSize: 12.5,
                      color: "#52525B",
                    }}
                  >
                    Search base family or finish (e.g., AE, CASEBODY, TOTE, -MB)...
                  </div>
                  <div
                    style={{
                      height: 36,
                      padding: "0 14px",
                      backgroundColor: "#18181B",
                      border: "1px solid rgba(255,255,255,0.12)",
                      borderRadius: 8,
                      display: "inline-flex",
                      alignItems: "center",
                      fontSize: 12.5,
                      color: "#D4D4D8",
                    }}
                  >
                    ⌄ View all (12)
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
                  {BASE_FAMILIES.map((fam) => (
                    <div
                      key={fam.code}
                      style={{
                        backgroundColor: "rgba(255,255,255,0.025)",
                        border: "1px solid rgba(255,255,255,0.08)",
                        borderRadius: 9,
                        padding: "12px 14px",
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                        <span style={{ fontFamily: FONT_MONO, fontSize: 12.5, fontWeight: 700, color: "#FFFFFF" }}>
                          {fam.code}
                        </span>
                        <span style={{ fontFamily: FONT_MONO, fontSize: 11, color: "#A1A1AA", backgroundColor: "#18181B", padding: "1px 7px", borderRadius: 4 }}>
                          {fam.opts}
                        </span>
                      </div>
                      <div style={{ fontSize: 12.5, color: "#D4D4D8", marginBottom: 4 }}>{fam.desc}</div>
                      <div style={{ fontSize: 11, color: "#71717A" }}>Type: {fam.type}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 4. Sample Product Structural Audit (In-Memory Sample — BKT1521) */}
              <div
                style={{
                  backgroundColor: "rgba(12, 12, 15, 0.94)",
                  border:
                    activePart === 4
                      ? "1.5px solid rgba(255,255,255,0.48)"
                      : "1px solid rgba(255,255,255,0.12)",
                  borderRadius: 14,
                  padding: "20px 22px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
                }}
              >
                <div style={{ fontSize: 16.5, fontWeight: 700, color: "#FFFFFF" }}>
                  4. Sample Product Structural Audit (In-Memory Sample)
                </div>
                <div style={{ fontSize: 14, color: "#A1A1AA" }}>
                  To validate that relational links work properly, I selected a real sample from memory:{" "}
                  <strong style={{ color: "#FFFFFF" }}>SKU BKT1521 (Base Price: $209 USD)</strong>.
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontFamily: FONT_MONO, fontSize: 12, letterSpacing: "0.08em", color: "#A1A1AA" }}>
                    IN-MEMORY PRODUCT SAMPLE
                  </span>
                  <div style={{ display: "flex", gap: 8 }}>
                    <span style={{ backgroundColor: "#FFFFFF", color: "#111111", fontFamily: FONT_MONO, fontSize: 12, fontWeight: 700, padding: "4px 10px", borderRadius: 6 }}>
                      SKU: BKT1521
                    </span>
                    <span style={{ backgroundColor: "#18181B", color: "#FFFFFF", border: "1px solid #27272A", fontFamily: FONT_MONO, fontSize: 12, fontWeight: 600, padding: "4px 10px", borderRadius: 6 }}>
                      Base Price: $209
                    </span>
                  </div>
                </div>
                <div style={{ fontSize: 14, color: "#E4E4E7" }}>
                  Locker Bench Wall Mount Brackets, 24&quot; Deep Seat (Pair)
                </div>
                <div
                  style={{
                    width: 440,
                    backgroundColor: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: 9,
                    padding: "12px 14px",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                    <span style={{ fontFamily: FONT_MONO, fontSize: 12.5, fontWeight: 700, color: "#FFFFFF" }}>BK-Finish</span>
                    <span style={{ fontFamily: FONT_MONO, fontSize: 11, color: "#A1A1AA" }}>2 options</span>
                  </div>
                  <div style={{ fontSize: 12, color: "#A1A1AA", marginBottom: 8 }}>Bracket Finish</div>
                  <div style={{ display: "flex", gap: 6 }}>
                    {["-B", "-A"].map((opt) => (
                      <span key={opt} style={{ fontFamily: FONT_MONO, fontSize: 11, color: "#D4D4D8", backgroundColor: "#18181B", padding: "2px 8px", borderRadius: 4 }}>
                        {opt}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* 5. Ready in Memory + Preview XML in Matrix CTA (Gateway to AI Execution Panel) */}
              <div
                style={{
                  backgroundColor: "rgba(12, 12, 15, 0.96)",
                  border:
                    activePart === 5
                      ? "1.5px solid rgba(255,255,255,0.58)"
                      : "1px solid rgba(255,255,255,0.12)",
                  borderRadius: 14,
                  padding: "22px 24px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 16,
                  marginBottom: 80,
                }}
              >
                <div style={{ fontSize: 15, color: "#D4D4D8", lineHeight: 1.55 }}>
                  The master catalog is ready in memory and registered in{" "}
                  <strong style={{ color: "#FFFFFF" }}>Process &amp; Catalog History</strong>. You can query products directly in this chat or preview the XML catalog in matrix format:
                </div>

                <div>
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 12,
                      padding: "13px 24px",
                      borderRadius: 10,
                      backgroundColor: "#FFFFFF",
                      color: "#111111",
                      fontSize: 15,
                      fontWeight: 600,
                      boxShadow: previewBtnActive
                        ? "0 0 0 6px rgba(255,255,255,0.2)"
                        : "0 10px 28px rgba(0,0,0,0.45)",
                      transform: `scale(${previewBtnActive ? 1.03 : 1})`,
                    }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#111111" strokeWidth="2">
                      <rect x="3" y="3" width="18" height="18" rx="2" />
                      <line x1="3" y1="9" x2="21" y2="9" />
                      <line x1="3" y1="15" x2="21" y2="15" />
                      <line x1="9" y1="3" x2="9" y2="21" />
                    </svg>
                    <span>Preview XML in Matrix</span>
                    <span style={{ fontSize: 16 }}>→</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Crisp Floating Top-Right Callout ONLY during 12:45 Pipeline phase */}
      {showPipelineBadge && (
        <div
          style={{
            position: "absolute",
            right: 36,
            top: 24,
            width: 440,
            backgroundColor: "rgba(12, 12, 16, 0.94)",
            border: "1px solid rgba(255, 255, 255, 0.22)",
            borderLeft: "4px solid #FFFFFF",
            borderRadius: 14,
            padding: "16px 20px",
            boxShadow: "0 20px 50px rgba(0, 0, 0, 0.55)",
            backdropFilter: "blur(10px)",
            zIndex: 35,
            opacity: interpolate(f, [176, 190], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          <div style={{ fontFamily: FONT_MONO, fontSize: 11.5, fontWeight: 600, letterSpacing: "0.1em", color: "#FFFFFF", marginBottom: 7 }}>
            {phaseBadge.code}
          </div>
          <div style={{ fontSize: 15, fontWeight: 300, lineHeight: 1.46, color: "#D4D4D8" }}>
            {phaseBadge.text}
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* 4B. POP-OUT CENTERED EXPLAINER FOR EACH OF THE 5 AUDIT SECTIONS     */}
      {/*     (Detaches from 12:46 chat, enlarges center, explains, returns)  */}
      {/* =================================================================== */}
      {activePopoutIdx > 0 && activePopoutP > 0.01 && (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: `rgba(6, 6, 8, ${activePopoutP * 0.52})`,
            zIndex: 42,
            paddingLeft: 68,
            boxSizing: "border-box",
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              width: 1160,
              backgroundColor: "rgba(11, 11, 15, 0.97)",
              border: "1px solid rgba(255, 255, 255, 0.26)",
              padding: "36px 44px 40px",
              boxShadow: "0 40px 110px rgba(0, 0, 0, 0.78)",
              position: "relative",
              opacity: activePopoutP,
              transform: `translateY(${interpolate(activePopoutP, [0, 1], [85, 0])}px) scale(${interpolate(activePopoutP, [0, 1], [0.82, 1])})`,
              boxSizing: "border-box",
            }}
          >
            {/* 4 Architectural White Corner Brackets */}
            <span style={{ position: "absolute", top: -1, left: -1, width: 16, height: 16, borderTop: "2px solid #FFFFFF", borderLeft: "2px solid #FFFFFF" }} />
            <span style={{ position: "absolute", top: -1, right: -1, width: 16, height: 16, borderTop: "2px solid #FFFFFF", borderRight: "2px solid #FFFFFF" }} />
            <span style={{ position: "absolute", bottom: -1, left: -1, width: 16, height: 16, borderBottom: "2px solid #FFFFFF", borderLeft: "2px solid #FFFFFF" }} />
            <span style={{ position: "absolute", bottom: -1, right: -1, width: 16, height: 16, borderBottom: "2px solid #FFFFFF", borderRight: "2px solid #FFFFFF" }} />

            {/* Explanation Header above the popped-out UI section */}
            <div
              style={{
                paddingBottom: 22,
                borderBottom: "1px solid rgba(255,255,255,0.12)",
                marginBottom: 26,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  fontFamily: FONT_MONO,
                  fontSize: 12.5,
                  letterSpacing: "0.14em",
                  color: "#A1A1AA",
                  marginBottom: 10,
                }}
              >
                <span style={{ color: "#FFFFFF" }}>
                  {activePopoutIdx === 1 && "AUDIT 1 / 5 · BASIC CATALOG DATA"}
                  {activePopoutIdx === 2 && "AUDIT 2 / 5 · MATRIX CONSTRUCTION"}
                  {activePopoutIdx === 3 && "AUDIT 3 / 5 · ZERO-PRICE IMPACT OPTIONS ($0)"}
                  {activePopoutIdx === 4 && "AUDIT 4 / 5 · IN-MEMORY SAMPLE CHECK"}
                  {activePopoutIdx === 5 && "AUDIT 5 / 5 · AI EDITING ENGINE ACCESS"}
                </span>
                <span>12:46 · WBS.XML</span>
              </div>
              <div style={{ fontSize: 28, fontWeight: 400, letterSpacing: "-0.025em", color: "#FFFFFF", lineHeight: 1.22 }}>
                {activePopoutIdx === 1 &&
                  "First confirms the full catalog profile and its 100% CET compliance."}
                {activePopoutIdx === 2 &&
                  "Next shows how the matrix was built: 5 fixed base fields and 4 dynamic surcharge columns."}
                {activePopoutIdx === 3 &&
                  "Separates $0 USD base options: present in the catalog, with zero impact on price updates."}
                {activePopoutIdx === 4 &&
                  "Pulls a real SKU sample to verify that its features and options were linked accurately."}
                {activePopoutIdx === 5 &&
                  "From Preview XML in Matrix, jump straight into the AI engine to edit in the data execution panel."}
              </div>
            </div>

            {/* POP-OUT 1: 4 Basic Data KPI Cards */}
            {activePopoutIdx === 1 && (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
                {[
                  { label: "INDEXED BASE SKUS", value: "68", sub: "Unique product models" },
                  { label: "STRUCTURAL FEATURES", value: "12", sub: "Configuration families" },
                  { label: "COMMERCIAL OPTIONS", value: "110", sub: "Parsed options and finishes" },
                  { label: "DATA INTEGRITY", value: "100% CET", sub: "Validated CET Designer schema" },
                ].map((kpi) => (
                  <div
                    key={kpi.label}
                    style={{
                      backgroundColor: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.12)",
                      borderRadius: 12,
                      padding: "24px 22px",
                    }}
                  >
                    <div style={{ fontFamily: FONT_MONO, fontSize: 11.5, letterSpacing: "0.08em", color: "#A1A1AA", marginBottom: 12 }}>
                      {kpi.label}
                    </div>
                    <div style={{ fontFamily: FONT_MONO, fontSize: 38, fontWeight: 700, color: "#FFFFFF", marginBottom: 8 }}>
                      {kpi.value}
                    </div>
                    <div style={{ fontSize: 14, color: "#A1A1AA" }}>{kpi.sub}</div>
                  </div>
                ))}
              </div>
            )}

            {/* POP-OUT 2: Excel Matrix Column Structure (9 columns) */}
            {activePopoutIdx === 2 && (
              <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 12 }}>
                  {[
                    { col: "COL #1", name: "Model #", desc: "Base model code", tag: "SKU Identifier" },
                    { col: "COL #2", name: "List Price", desc: "List price w/o surcharges", tag: "Base Price (USD)" },
                    { col: "COL #3", name: "Weight", desc: "Physical product weight", tag: "Specification" },
                    { col: "COL #4", name: "Classic/ Premium", desc: "Tier or category", tag: "Classification" },
                    { col: "COL #5", name: "Model Name", desc: "Commercial name", tag: "Description" },
                  ].map((c) => (
                    <div
                      key={c.name}
                      style={{
                        backgroundColor: "rgba(255,255,255,0.04)",
                        border: "1px solid rgba(255,255,255,0.12)",
                        borderRadius: 10,
                        padding: "14px 14px",
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                        <span style={{ fontSize: 14, fontWeight: 700, color: "#FFFFFF" }}>{c.name}</span>
                        <span style={{ fontFamily: FONT_MONO, fontSize: 10, color: "#71717A" }}>{c.col}</span>
                      </div>
                      <div style={{ fontSize: 12.5, color: "#D4D4D8", marginBottom: 4 }}>{c.desc}</div>
                      <div style={{ fontSize: 11.5, color: "#71717A" }}>{c.tag}</div>
                    </div>
                  ))}
                </div>
                <div
                  style={{
                    backgroundColor: "#060608",
                    border: "1px solid rgba(255,255,255,0.12)",
                    borderRadius: 12,
                    padding: "16px 18px",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT_MONO, fontSize: 11, color: "#A1A1AA", marginBottom: 12 }}>
                    <span>HEADER ROW PREVIEW (EXCEL / CSV)</span>
                    <span style={{ color: "#FFFFFF" }}>ROW 1 · 9 TOTAL COLUMNS</span>
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                    {["Model #", "List Price", "Weight", "Classic/ Premium", "Model Name"].map((h) => (
                      <span key={h} style={{ fontFamily: FONT_MONO, fontSize: 13.5, color: "#D4D4D8", backgroundColor: "#18181B", border: "1px solid #27272A", padding: "8px 14px", borderRadius: 7 }}>
                        {h}
                      </span>
                    ))}
                    {["-CA (Casters)", "-FG (Felt Glide)", "-SG (Steel Glide)", "PRM (Premium)"].map((s) => (
                      <span key={s} style={{ fontFamily: FONT_MONO, fontSize: 13.5, fontWeight: 700, color: "#111111", backgroundColor: "#FFFFFF", padding: "8px 14px", borderRadius: 7 }}>
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* POP-OUT 3: Base Families ($0 USD — Non-price-impacting) */}
            {activePopoutIdx === 3 && (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
                {BASE_FAMILIES.map((fam) => (
                  <div
                    key={fam.code}
                    style={{
                      backgroundColor: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.12)",
                      borderRadius: 10,
                      padding: "16px 18px",
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                      <span style={{ fontFamily: FONT_MONO, fontSize: 14.5, fontWeight: 700, color: "#FFFFFF" }}>
                        {fam.code}
                      </span>
                      <span style={{ fontFamily: FONT_MONO, fontSize: 12, color: "#D4D4D8", backgroundColor: "#18181B", padding: "2px 8px", borderRadius: 5 }}>
                        {fam.opts}
                      </span>
                    </div>
                    <div style={{ fontSize: 14, color: "#E4E4E7", marginBottom: 6 }}>{fam.desc}</div>
                    <div style={{ fontSize: 12.5, color: "#71717A" }}>Type: {fam.type} · $0 USD</div>
                  </div>
                ))}
              </div>
            )}

            {/* POP-OUT 4: Sample Product Structural Audit (BKT1521) */}
            {activePopoutIdx === 4 && (
              <div
                style={{
                  backgroundColor: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  borderRadius: 12,
                  padding: "24px 28px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 16,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontFamily: FONT_MONO, fontSize: 13, letterSpacing: "0.1em", color: "#A1A1AA" }}>
                    IN-MEMORY PRODUCT SAMPLE
                  </span>
                  <div style={{ display: "flex", gap: 10 }}>
                    <span style={{ backgroundColor: "#FFFFFF", color: "#111111", fontFamily: FONT_MONO, fontSize: 14, fontWeight: 700, padding: "6px 14px", borderRadius: 7 }}>
                      SKU: BKT1521
                    </span>
                    <span style={{ backgroundColor: "#18181B", color: "#FFFFFF", border: "1px solid #3F3F46", fontFamily: FONT_MONO, fontSize: 14, fontWeight: 600, padding: "6px 14px", borderRadius: 7 }}>
                      Base Price: $209
                    </span>
                  </div>
                </div>
                <div style={{ fontSize: 19, color: "#FFFFFF", fontWeight: 400 }}>
                  Locker Bench Wall Mount Brackets, 24&quot; Deep Seat (Pair)
                </div>
                <div
                  style={{
                    backgroundColor: "#08080B",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: 10,
                    padding: "16px 20px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <div style={{ fontFamily: FONT_MONO, fontSize: 15, fontWeight: 700, color: "#FFFFFF", marginBottom: 4 }}>
                      BK-Finish · Bracket Finish
                    </div>
                    <div style={{ fontSize: 13, color: "#A1A1AA" }}>
                      Product Linked Features &amp; Options Tree (2 options)
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 10 }}>
                    {["-B", "-A"].map((opt) => (
                      <span key={opt} style={{ fontFamily: FONT_MONO, fontSize: 14, fontWeight: 600, color: "#FFFFFF", backgroundColor: "#18181B", border: "1px solid #3F3F46", padding: "6px 16px", borderRadius: 6 }}>
                        {opt}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* POP-OUT 5: Ready in Memory + Preview XML in Matrix CTA */}
            {activePopoutIdx === 5 && (
              <div
                style={{
                  backgroundColor: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  borderRadius: 12,
                  padding: "28px 32px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 22,
                }}
              >
                <div style={{ fontSize: 19, color: "#E4E4E7", lineHeight: 1.55, fontWeight: 300 }}>
                  The master catalog is ready in memory and registered in{" "}
                  <strong style={{ color: "#FFFFFF", fontWeight: 500 }}>Process &amp; Catalog History</strong>. You can query products directly in this chat or preview the XML catalog in matrix format:
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 14,
                      padding: "16px 30px",
                      borderRadius: 12,
                      backgroundColor: "#FFFFFF",
                      color: "#111111",
                      fontSize: 18,
                      fontWeight: 600,
                      boxShadow: "0 0 0 8px rgba(255,255,255,0.14)",
                    }}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#111111" strokeWidth="2">
                      <rect x="3" y="3" width="18" height="18" rx="2" />
                      <line x1="3" y1="9" x2="21" y2="9" />
                      <line x1="3" y1="15" x2="21" y2="15" />
                      <line x1="9" y1="3" x2="9" y2="21" />
                    </svg>
                    <span>Preview XML in Matrix</span>
                    <span style={{ fontSize: 20 }}>→</span>
                  </div>

                  <span style={{ fontFamily: FONT_MONO, fontSize: 12.5, letterSpacing: "0.1em", color: "#A1A1AA" }}>
                    DATA EXECUTION PANEL · ALYSA AI
                  </span>
                </div>
              </div>
            )}
          </div>
        </AbsoluteFill>
      )}

      {/* 4. DOCKED BOTTOM INPUT BAR (Exact match to recording) */}
      <div
        style={{
          position: "absolute",
          left: "calc(50% + 34px)",
          bottom: 44,
          width: 1120,
          height: 104,
          transform: "translateX(-50%)",
          backgroundColor: "rgba(12, 12, 15, 0.94)",
          border: "1px solid rgba(255, 255, 255, 0.16)",
          borderRadius: 18,
          padding: "16px 20px 14px",
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          zIndex: 25,
          opacity: 1 - universalP * 0.7,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 16, color: "#52525B" }}>
          <SparklesIcon color="#A1A1AA" size={17} />
          <span>Enter price changes, query catalog products or features, or type &apos;/&apos; for commands...</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#71717A" strokeWidth="1.7">
              <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />
            </svg>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#71717A" strokeWidth="1.7">
              <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
              <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
            </svg>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#71717A" strokeWidth="1.7">
              <circle cx="12" cy="12" r="10" />
              <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
            </svg>
          </div>
          <div
            style={{
              height: 32,
              padding: "0 16px",
              borderRadius: 9,
              backgroundColor: "rgba(255,255,255,0.1)",
              color: "#71717A",
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              fontSize: 13.5,
              fontWeight: 600,
            }}
          >
            <span>Send</span>
            <span>▷</span>
          </div>
        </div>
      </div>

      {/* 5. UNIVERSAL CET COMPATIBILITY SPOTLIGHT MODAL (Closing emphasis) */}
      {universalP > 0.01 && (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: `rgba(6, 6, 8, ${universalP * 0.6})`,
            zIndex: 45,
            paddingLeft: 68,
            boxSizing: "border-box",
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              width: 1020,
              backgroundColor: "rgba(12, 12, 16, 0.97)",
              border: "1px solid rgba(255, 255, 255, 0.24)",
              padding: "48px 56px",
              boxShadow: "0 36px 100px rgba(0, 0, 0, 0.78)",
              position: "relative",
              opacity: universalP,
              transform: `scale(${interpolate(universalP, [0, 1], [0.92, 1])})`,
            }}
          >
            <span style={{ position: "absolute", top: -1, left: -1, width: 16, height: 16, borderTop: "2px solid #FFFFFF", borderLeft: "2px solid #FFFFFF" }} />
            <span style={{ position: "absolute", top: -1, right: -1, width: 16, height: 16, borderTop: "2px solid #FFFFFF", borderRight: "2px solid #FFFFFF" }} />
            <span style={{ position: "absolute", bottom: -1, left: -1, width: 16, height: 16, borderBottom: "2px solid #FFFFFF", borderLeft: "2px solid #FFFFFF" }} />
            <span style={{ position: "absolute", bottom: -1, right: -1, width: 16, height: 16, borderBottom: "2px solid #FFFFFF", borderRight: "2px solid #FFFFFF" }} />

            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: 12.5,
                fontWeight: 500,
                letterSpacing: "0.16em",
                color: "#A1A1AA",
                marginBottom: 18,
              }}
            >
              UNIVERSAL COMPATIBILITY · CONFIGURA CET STANDARD
            </div>

            <div
              style={{
                fontSize: 44,
                fontWeight: 400,
                letterSpacing: "-0.03em",
                lineHeight: 1.14,
                color: "#FFFFFF",
                marginBottom: 20,
              }}
            >
              Works with any catalog exported from CET Designer.
            </div>

            <div
              style={{
                fontSize: 21,
                fontWeight: 300,
                lineHeight: 1.54,
                color: "#D4D4D8",
                marginBottom: 32,
              }}
            >
              ALYSA automatically understands each manufacturer&apos;s nuances, structures, dynamic columns, and differences — with no rigid templates or manual setup.
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 28,
                paddingTop: 22,
                borderTop: "1px solid rgba(255,255,255,0.12)",
                fontFamily: FONT_MONO,
                fontSize: 12.5,
                letterSpacing: "0.1em",
                color: "#FFFFFF",
              }}
            >
              <span>✓ ANY MANUFACTURER</span>
              <span style={{ color: "#3F3F46" }}>·</span>
              <span>✓ 100% OFDA XML STANDARD</span>
              <span style={{ color: "#3F3F46" }}>·</span>
              <span>✓ 3.99s AUDIT</span>
            </div>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
