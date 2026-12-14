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

const BASE = 410;
const easeOut = Easing.bezier(0.22, 1, 0.36, 1);
const easeInOut = Easing.bezier(0.45, 0, 0.2, 1);
const FONT_SANS = 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
const FONT_MONO = '"SFMono-Regular", ui-monospace, Menlo, Monaco, Consolas, monospace';

const MATRIX_ROWS: Array<[string, string, string, string, string, string]> = [
  ["1", "BKT1521", "$209", "N/A", "extensionAccessories", 'Locker Bench Wall Mount Brackets, 24" Deep Seat (Pair)'],
  ["2", "CHR12-4", "$213", "N/A", "aoSeating", "Stackable chair, 4-legged, nylon glides"],
  ["3", "CHR14-4", "$216", "N/A", "aoSeating", "Stackable chair, 4-legged, nylon glides"],
  ["4", "CHR14-C", "$252", "N/A", "aoSeating", "Stackable chair, cantilever, plastic feet with nylon glides"],
  ["5", "CHR16-4", "$243", "N/A", "aoSeating", "Stackable chair, 4-legged, nylon glides"],
  ["6", "CHR16-C", "$292", "N/A", "aoSeating", "Stackable chair, cantilever, plastic feet with nylon glides"],
  ["7", "CHR18-4", "$244", "N/A", "aoSeating", "Stackable chair, 4-legged, nylon glides"],
  ["8", "CHR18-C", "$294", "N/A", "aoSeating", "Stackable chair, cantilever, plastic feet with nylon glides"],
  ["9", "CHR21-5", "$576", "N/A", "aoSeating", "5-Star Base, Without Foot Ring, Casters"],
  ["10", "CHR24-4F", "$328", "N/A", "aoSeating", "4-Legged Café Base, Nylon Glides"],
  ["11", "CHR30-4F", "$351", "N/A", "aoSeating", "4-Legged Café Base, Nylon Glides"],
  ["12", "CHR31-5F", "$675", "N/A", "aoSeating", "5-Star Base, With Chrome Foot Ring, Casters"],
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

export type MatrixPreviewMode = "full" | "click" | "table" | "zoom";

const MODE_RANGES: Record<MatrixPreviewMode, [number, number]> = {
  full: [0, BASE],
  click: [0, 110],
  table: [112, 256],
  zoom: [252, BASE],
};

export const AlysaMatrixPreviewScene: React.FC<{ mode?: MatrixPreviewMode }> = ({
  mode = "full",
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const safeDuration = Math.max(60, durationInFrames);
  const [rangeStart, rangeEnd] = MODE_RANGES[mode];
  const f = interpolate(frame, [0, safeDuration], [rangeStart, rangeEnd], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const sceneOpacity = interpolate(
    frame,
    [0, 10, safeDuration - 12, safeDuration],
    [0, 1, 1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  // Timeline (BASE = 410):
  // 0..56:    Cursor glides DEAD-CENTER onto "↓ Preview XML in Matrix" (540, 364) and clicks (f=44..54)
  // 56..114:  "/exportCETcsv" pill appears + ALYSA reply + "Retrieving master data matrix from Engine..."
  // 114..265: Smooth scroll + Full "EXPORT DATA CLIENT (68 items)" Live Vector Matrix + Zero-Export callout
  // 265..410: Smooth 2.1x camera zoom into "✎ Edit & Update" (1406, 212) + 1.5s hold explaining full access + click!

  const previewClicked = f >= 46;
  const isClickingPreview = f >= 44 && f < 54;
  const showCommandPill = f >= 52;
  const showRetrieving = f >= 64 && f < 112;
  const showMatrixTable = f >= 112;

  // Smooth scroll when the matrix table arrives
  const scrollY = interpolate(f, [0, 54, 84, 112, 144], [0, 0, 160, 160, 385], {
    easing: easeInOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const matrixSpring = spring({
    frame: Math.max(0, f - 112),
    fps,
    config: { damping: 20, stiffness: 135 },
  });
  const matrixOpacity = interpolate(f, [112, 128], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Zero-Export callout (visible while matrix is at 1x scale, fades out before zoom)
  const calloutOpacity =
    mode === "zoom"
      ? 0
      : interpolate(f, [132, 148, 244, 256], [0, 1, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

  // Cinematic 2.1x zoom directly into "✎ Edit & Update" (1406, 212)
  const zoomP = interpolate(f, [266, 296], [0, 1], {
    easing: easeInOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cameraScale = interpolate(zoomP, [0, 1], [1, 2.15]);

  // Explanation callout shown during the 1.5s zoom hold on "Edit & Update"
  const zoomCalloutOpacity = interpolate(f, [292, 306, 392, 408], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Pixel-exact cursor path (in unscaled 1920x1080 coordinates inside the zoomed stage!):
  // Target 1: "↓ Preview XML in Matrix" center = (540, 364)
  // Target 2: "✎ Edit & Update" center        = (1406, 212)
  let cursorX = 820;
  let cursorY = 460;
  let isClicking = false;

  if (f < 84) {
    const p = interpolate(f, [10, 42], [0, 1], {
      easing: Easing.bezier(0.25, 0.1, 0.25, 1),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    cursorX = interpolate(p, [0, 1], [820, 540]);
    cursorY = interpolate(p, [0, 1], [460, 364]);
    isClicking = isClickingPreview;
  } else if (f < 252) {
    const p = interpolate(f, [84, 128], [0, 1], {
      easing: easeOut,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    cursorX = interpolate(p, [0, 1], [540, 1620]);
    cursorY = interpolate(p, [0, 1], [364, 540]);
  } else {
    const p = interpolate(f, [252, 294], [0, 1], {
      easing: Easing.bezier(0.25, 0.1, 0.25, 1),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    cursorX = interpolate(p, [0, 1], [1620, 1406]);
    cursorY = interpolate(p, [0, 1], [540, 212]);
    isClicking = f >= 364 && f < 380;
  }

  const isClickingEdit = f >= 364 && f < 380;
  const editClickRipple = interpolate(f, [364, 392], [0, 1], {
    easing: easeOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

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
      {/* ZOOMABLE UI STAGE (Zooms cleanly into "Edit & Update" at 1406px 212px) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${cameraScale})`,
          transformOrigin: "1406px 212px",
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

      {/* 3. MAIN CHAT + LIVE VECTOR MATRIX VIEWPORT */}
      <div
        style={{
          position: "absolute",
          left: 68,
          right: 0,
          top: 0,
          bottom: 162,
          overflow: "hidden",
          zIndex: 10,
        }}
      >
        <div
          style={{
            width: 1140,
            margin: "0 auto",
            paddingTop: 36,
            transform: `translateY(${-scrollY}px)`,
            display: "flex",
            flexDirection: "column",
            gap: 22,
          }}
        >
          {/* Previous Audit Tail: Section 4 Sample Product (continuity from Scene 17!) */}
          <div
            style={{
              backgroundColor: "rgba(12, 12, 15, 0.92)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 14,
              padding: "20px 24px",
              display: "flex",
              flexDirection: "column",
              gap: 12,
            }}
          >
            <div style={{ fontSize: 16, fontWeight: 700, color: "#FFFFFF" }}>
              4. Sample Product Structural Audit (In-Memory Sample)
            </div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span style={{ fontFamily: FONT_MONO, fontSize: 12, letterSpacing: "0.08em", color: "#A1A1AA" }}>
                IN-MEMORY PRODUCT SAMPLE
              </span>
              <div style={{ display: "flex", gap: 8 }}>
                <span style={{ backgroundColor: "#FFFFFF", color: "#111111", fontFamily: FONT_MONO, fontSize: 12, fontWeight: 700, padding: "4px 10px", borderRadius: 6 }}>
                  SKU: BKT1521
                </span>
                <span style={{ backgroundColor: "#18181B", color: "#FFFFFF", border: "1px solid #27272A", fontFamily: FONT_MONO, fontSize: 12, padding: "4px 10px", borderRadius: 6 }}>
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
                padding: "10px 14px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <div style={{ fontFamily: FONT_MONO, fontSize: 12.5, fontWeight: 700, color: "#FFFFFF" }}>BK-Finish</div>
                <div style={{ fontSize: 11.5, color: "#A1A1AA" }}>Bracket Finish</div>
              </div>
              <div style={{ display: "flex", gap: 6 }}>
                <span style={{ fontFamily: FONT_MONO, fontSize: 11, color: "#D4D4D8", backgroundColor: "#18181B", padding: "2px 8px", borderRadius: 4 }}>-B</span>
                <span style={{ fontFamily: FONT_MONO, fontSize: 11, color: "#D4D4D8", backgroundColor: "#18181B", padding: "2px 8px", borderRadius: 4 }}>-A</span>
              </div>
            </div>
          </div>

          {/* Ready Card with "↓ Preview XML in Matrix" button (exact match to m_01/m_02) */}
          <div
            style={{
              backgroundColor: "rgba(12, 12, 15, 0.94)",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: 14,
              padding: "20px 24px",
              display: "flex",
              flexDirection: "column",
              gap: 16,
            }}
          >
            <div style={{ fontSize: 14.5, color: "#D4D4D8", lineHeight: 1.5 }}>
              The master catalog is ready in memory and registered in{" "}
              <strong style={{ color: "#FFFFFF" }}>Process &amp; Catalog History</strong>. You can query products directly in this chat or preview the XML catalog in matrix format:
            </div>
            <div>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "10px 18px",
                  borderRadius: 9,
                  backgroundColor: "#FFFFFF",
                  color: "#111111",
                  fontSize: 14,
                  fontWeight: 600,
                  transform: `scale(${isClickingPreview ? 0.94 : 1})`,
                  boxShadow: isClickingPreview ? "0 0 0 6px rgba(255,255,255,0.22)" : "none",
                }}
              >
                <span>↓</span>
                <span>Preview XML in Matrix</span>
              </div>
            </div>
          </div>

          {/* User Command Pill: /exportCETcsv (appears right after clicking Preview XML in Matrix) */}
          {showCommandPill && (
            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  color: "#111111",
                  padding: "11px 22px",
                  borderRadius: 20,
                  fontFamily: FONT_MONO,
                  fontSize: 15.5,
                  fontWeight: 600,
                }}
              >
                /exportCETcsv
              </div>
            </div>
          )}

          {/* ALYSA Reply + Live Vector Matrix Table (Exact match to m_03, m_04, m_05!) */}
          {previewClicked && (
            <div style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
              <AlysaAvatar />
              <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 16 }}>
                <div style={{ fontSize: 15, color: "#D4D4D8", lineHeight: 1.6 }}>
                  Here is the catalog matrix preview: • <strong style={{ color: "#FFFFFF" }}>Live Matrix Editor:</strong>{" "}
                  Click <strong style={{ color: "#FFFFFF" }}>Edit &amp; Update</strong> in the table toolbar below (or select the catalog card inside{" "}
                  <strong style={{ color: "#FFFFFF" }}>Process &amp; Catalog History</strong>) to open Export Data Client with Alysa. •{" "}
                  <strong style={{ color: "#FFFFFF" }}>Complementary Excel Export:</strong> Click <strong style={{ color: "#FFFFFF" }}>Excel</strong> to download the styled{" "}
                  <span style={{ fontFamily: FONT_MONO, fontSize: 13, backgroundColor: "#18181B", border: "1px solid #27272A", color: "#FFFFFF", padding: "2px 6px", borderRadius: 4 }}>
                    .xlsx
                  </span>{" "}
                  matrix for client delivery or offline editing via{" "}
                  <span style={{ fontFamily: FONT_MONO, fontSize: 13.5, color: "#FFFFFF", textDecoration: "underline" }}>
                    /importBase
                  </span>
                  .
                </div>

                {/* Brief loading state */}
                {showRetrieving && (
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 10,
                      padding: "28px 0",
                      fontSize: 14,
                      color: "#A1A1AA",
                    }}
                  >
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
                    <span>Retrieving master data matrix from Engine...</span>
                  </div>
                )}

                {/* FULL EXPORT DATA CLIENT VECTOR MATRIX TABLE */}
                {showMatrixTable && (
                  <div
                    style={{
                      opacity: matrixOpacity,
                      transform: `translateY(${(1 - matrixSpring) * 18}px)`,
                      display: "flex",
                      flexDirection: "column",
                      gap: 12,
                    }}
                  >
                    {/* Toolbar Row */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <span
                          style={{
                            fontFamily: FONT_MONO,
                            fontSize: 13,
                            fontWeight: 700,
                            letterSpacing: "0.08em",
                            color: "#FFFFFF",
                          }}
                        >
                          EXPORT DATA CLIENT
                        </span>
                        <span
                          style={{
                            fontFamily: FONT_MONO,
                            fontSize: 11.5,
                            color: "#A1A1AA",
                            backgroundColor: "#18181B",
                            border: "1px solid #27272A",
                            padding: "2px 9px",
                            borderRadius: 6,
                          }}
                        >
                          68 items
                        </span>
                      </div>

                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <div
                          style={{
                            width: 195,
                            height: 34,
                            backgroundColor: "#09090B",
                            border: "1px solid rgba(255,255,255,0.12)",
                            borderRadius: 8,
                            padding: "0 12px",
                            display: "flex",
                            alignItems: "center",
                            fontSize: 12.5,
                            color: "#52525B",
                          }}
                        >
                          Q Search...
                        </div>
                        <div
                          style={{
                            width: 34,
                            height: 34,
                            backgroundColor: "#09090B",
                            border: "1px solid rgba(255,255,255,0.12)",
                            borderRadius: 8,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: "#A1A1AA",
                            fontSize: 14,
                          }}
                        >
                          ↻
                        </div>
                        <div
                          style={{
                            height: 34,
                            padding: "0 14px",
                            backgroundColor: "#FFFFFF",
                            color: "#111111",
                            borderRadius: 8,
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 7,
                            fontSize: 13,
                            fontWeight: 700,
                            transform: `scale(${isClickingEdit ? 0.94 : 1})`,
                            boxShadow: isClickingEdit ? "0 0 0 6px rgba(255,255,255,0.22)" : "none",
                          }}
                        >
                          <span>✎</span>
                          <span>Edit &amp; Update</span>
                        </div>
                        <div
                          style={{
                            height: 34,
                            padding: "0 14px",
                            backgroundColor: "#FFFFFF",
                            color: "#111111",
                            borderRadius: 8,
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 7,
                            fontSize: 13,
                            fontWeight: 700,
                          }}
                        >
                          <span>↓</span>
                          <span>Excel</span>
                        </div>
                      </div>
                    </div>

                    {/* Dark Matrix Table Container */}
                    <div
                      style={{
                        backgroundColor: "rgba(10, 10, 13, 0.95)",
                        border: "1px solid rgba(255,255,255,0.14)",
                        borderRadius: 12,
                        overflow: "hidden",
                      }}
                    >
                      <table style={{ width: "100%", borderCollapse: "collapse", tableLayout: "fixed" }}>
                        <thead>
                          <tr
                            style={{
                              height: 38,
                              backgroundColor: "rgba(255,255,255,0.03)",
                              borderBottom: "1px solid rgba(255,255,255,0.1)",
                              fontFamily: FONT_MONO,
                              fontSize: 11,
                              letterSpacing: "0.06em",
                              color: "#A1A1AA",
                              textAlign: "left",
                            }}
                          >
                            <th style={{ width: 42, paddingLeft: 14 }}>#</th>
                            <th style={{ width: 125 }}>MODEL # ▽</th>
                            <th style={{ width: 115 }}>LIST PRICE ▽</th>
                            <th style={{ width: 92 }}>WEIGHT ▽</th>
                            <th style={{ width: 175 }}>CLASSIC/ PREMIUM ▽</th>
                            <th>MODEL NAME ▽</th>
                          </tr>
                        </thead>
                        <tbody>
                          {MATRIX_ROWS.map((row, idx) => (
                            <tr
                              key={row[1]}
                              style={{
                                height: 37,
                                borderBottom: "1px solid rgba(255,255,255,0.06)",
                                backgroundColor: idx % 2 === 0 ? "transparent" : "rgba(255,255,255,0.015)",
                                fontSize: 13,
                                color: "#D4D4D8",
                              }}
                            >
                              <td style={{ paddingLeft: 14, fontFamily: FONT_MONO, fontSize: 11.5, color: "#71717A" }}>
                                {row[0]}
                              </td>
                              <td style={{ fontFamily: FONT_MONO, fontWeight: 700, color: "#FFFFFF" }}>
                                {row[1]}
                              </td>
                              <td style={{ fontFamily: FONT_MONO, fontWeight: 600, color: "#FFFFFF" }}>
                                {row[2]}
                              </td>
                              <td style={{ fontFamily: FONT_MONO, color: "#71717A" }}>{row[3]}</td>
                              <td style={{ color: "#A1A1AA" }}>{row[4]}</td>
                              <td style={{ color: "#D4D4D8", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", paddingRight: 14 }}>
                                {row[5]}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {/* Table Footer Pagination */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        fontFamily: FONT_MONO,
                        fontSize: 12,
                        color: "#71717A",
                        paddingTop: 2,
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <span>
                          Cols: <strong style={{ color: "#FFFFFF" }}>9</strong> · Showing{" "}
                          <strong style={{ color: "#FFFFFF" }}>68</strong> of{" "}
                          <strong style={{ color: "#FFFFFF" }}>68</strong>
                        </span>
                        <span style={{ border: "1px solid #27272A", padding: "2px 7px", borderRadius: 5 }}>&lt;</span>
                        <span style={{ border: "1px solid #27272A", padding: "2px 7px", borderRadius: 5 }}>&gt;</span>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <span>Prev</span>
                        <span style={{ color: "#FFFFFF", fontWeight: 600 }}>1 / 5</span>
                        <span style={{ border: "1px solid #27272A", color: "#D4D4D8", padding: "3px 10px", borderRadius: 6 }}>Next</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Crisp Floating Top-Right Callout explaining the Vector Matrix (Zero-Export) */}
      {calloutOpacity > 0.01 && (
        <div
          style={{
            position: "absolute",
            right: 36,
            top: 24,
            width: 440,
            backgroundColor: "rgba(12, 12, 16, 0.95)",
            border: "1px solid rgba(255, 255, 255, 0.24)",
            borderLeft: "4px solid #FFFFFF",
            borderRadius: 14,
            padding: "16px 20px",
            boxShadow: "0 20px 54px rgba(0, 0, 0, 0.6)",
            backdropFilter: "blur(10px)",
            zIndex: 40,
            opacity: calloutOpacity,
          }}
        >
          <div style={{ fontFamily: FONT_MONO, fontSize: 11.5, fontWeight: 600, letterSpacing: "0.1em", color: "#FFFFFF", marginBottom: 6 }}>
            LIVE VECTOR MATRIX · ZERO-EXPORT
          </div>
          <div style={{ fontSize: 15, fontWeight: 300, lineHeight: 1.45, color: "#D4D4D8" }}>
            The XML is structured as a live editable vector matrix inside the system — update prices and options right here without exporting anything.
          </div>
        </div>
      )}

      {/* 4. DOCKED BOTTOM INPUT BAR */}
      <div
        style={{
          position: "absolute",
          left: "calc(50% + 34px)",
          bottom: 44,
          width: 1140,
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

      {/* 5. CRISP POINTER CURSOR (Inside zoom stage so it stays 100% locked to buttons during zoom!) */}
      <div
        style={{
          position: "absolute",
          left: cursorX,
          top: cursorY,
          zIndex: 60,
          pointerEvents: "none",
        }}
      >
        {editClickRipple > 0.01 && editClickRipple < 0.99 && (
          <div
            style={{
              position: "absolute",
              left: -18,
              top: -18,
              width: 36,
              height: 36,
              borderRadius: "50%",
              border: "1.5px solid #FFFFFF",
              transform: `scale(${0.4 + editClickRipple * 1.4})`,
              opacity: 1 - editClickRipple,
            }}
          />
        )}
        <svg
          width="26"
          height="26"
          viewBox="0 0 24 24"
          style={{
            transform: `scale(${isClicking ? 0.88 : 1})`,
            transformOrigin: "2px 2px",
            filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.6))",
          }}
        >
          <path
            d="M3 2 L3 19 L7.4 14.8 L11 21.3 L13.4 20 L9.8 13.5 L15.8 13.5 Z"
            fill="#FFFFFF"
            stroke="#111111"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      </div>

      {/* UNSCALED ZOOM CALLOUT: Explains that "Edit & Update" opens full AI editing access */}
      {zoomCalloutOpacity > 0.01 && (
        <div
          style={{
            position: "absolute",
            left: 84,
            bottom: 84,
            width: 580,
            backgroundColor: "rgba(10, 10, 14, 0.96)",
            border: "1px solid rgba(255, 255, 255, 0.28)",
            borderLeft: "5px solid #FFFFFF",
            borderRadius: 16,
            padding: "24px 28px",
            boxShadow: "0 28px 80px rgba(0, 0, 0, 0.72)",
            backdropFilter: "blur(12px)",
            zIndex: 70,
            opacity: zoomCalloutOpacity,
            transform: `translateY(${(1 - zoomCalloutOpacity) * 14}px)`,
          }}
        >
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 12.5,
              fontWeight: 600,
              letterSpacing: "0.14em",
              color: "#A1A1AA",
              marginBottom: 10,
            }}
          >
            EDIT &amp; UPDATE · FULL AI ENGINE ACCESS
          </div>
          <div
            style={{
              fontSize: 28,
              fontWeight: 400,
              letterSpacing: "-0.025em",
              color: "#FFFFFF",
              lineHeight: 1.2,
              marginBottom: 10,
            }}
          >
            One click to unlock full editing power.
          </div>
          <div style={{ fontSize: 17, fontWeight: 300, lineHeight: 1.48, color: "#D4D4D8" }}>
            From <strong style={{ color: "#FFFFFF", fontWeight: 500 }}>Edit &amp; Update</strong> you enter the live panel where ALYSA filters, recalculates prices, audits anomalies, and injects the final XML.
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

export const AlysaMatrixClickScene: React.FC = () => <AlysaMatrixPreviewScene mode="click" />;
export const AlysaMatrixTableScene: React.FC = () => <AlysaMatrixPreviewScene mode="table" />;
export const AlysaMatrixZoomScene: React.FC = () => <AlysaMatrixPreviewScene mode="zoom" />;
