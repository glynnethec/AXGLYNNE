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

const BASE = 330;
const easeInOut = Easing.bezier(0.45, 0, 0.2, 1);
const FONT_SANS = 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
const FONT_MONO = '"SFMono-Regular", ui-monospace, Menlo, Monaco, Consolas, monospace';

// Exact real WBS.XML rows visible across e_02.jpg, e_03.jpg, and e_04.jpg
const LIVE_EDITOR_ROWS: Array<[string, string, string, string, string, string, string]> = [
  ["BKT1521", "$209", "N/A", "extensionAccessories", 'Locker Bench Wall Mount Brackets, 24" Deep Seat (Pair)', "", ""],
  ["CHR12-4", "$213", "N/A", "aoSeating", "Stackable chair, 4-legged, nylon glides", "11", "11"],
  ["CHR14-4", "$216", "N/A", "aoSeating", "Stackable chair, 4-legged, nylon glides", "11", "11"],
  ["CHR14-C", "$252", "N/A", "aoSeating", "Stackable chair, cantilever, plastic feet with nylon glides", "12", "12"],
  ["CHR16-4", "$243", "N/A", "aoSeating", "Stackable chair, 4-legged, nylon glides", "11", "11"],
  ["CHR16-C", "$292", "N/A", "aoSeating", "Stackable chair, cantilever, plastic feet with nylon glides", "12", "12"],
  ["CHR18-4", "$244", "N/A", "aoSeating", "Stackable chair, 4-legged, nylon glides", "11", "11"],
  ["CHR18-C", "$294", "N/A", "aoSeating", "Stackable chair, cantilever, plastic feet with nylon glides", "12", "12"],
  ["CHR21-5", "$576", "N/A", "aoSeating", "5-Star Base, Without Foot Ring, Casters", "11", "11"],
  ["CHR24-4F", "$328", "N/A", "aoSeating", "4-Legged Café Base, Nylon Glides", "11", "11"],
  ["CHR30-4F", "$351", "N/A", "aoSeating", "4-Legged Café Base, Nylon Glides", "11", "11"],
  ["CHR31-5F", "$675", "N/A", "aoSeating", "5-Star Base, With Chrome Foot Ring, Casters", "11", "11"],
  ["FAB-7230M", "$4811", "N/A", "aoSeating", "Medical Treatment Bench, Foam Vinyl Covered Cushion, Maple Frame", "", ""],
  ["HS18", "$289", "N/A", "aoSeating", "HangOut Stool, Square Steel Seat, Non-Maring Feet, Fixed Height, Smooth Silver Finish Footring", "", ""],
  ["HS24", "$320", "N/A", "aoSeating", "HangOut Stool, Square Steel Seat, Non-Maring Feet, Fixed Height, Smooth Silver Finish Footring", "", ""],
  ["HS30", "$372", "N/A", "aoSeating", "HangOut Stool, Square Steel Seat, Non-Maring Feet, Fixed Height, Smooth Silver Finish Footring", "", ""],
  ["PNS-PT-SBHA", "$1412", "N/A", "aoSeating", "Elevate Stool, Counter and bar height Adj., Black foot ring", "", ""],
  ["PNS-PT-SCHA", "$998", "N/A", "aoSeating", "Elevate Stool, Table height Adj.", "", ""],
  ["STL7186-AF4", "$500", "N/A", "aoSeating", '4 Legged Fixed Ht Stool. 18"H', "", ""],
  ["STL7186-AF4-BZ", "$645", "N/A", "aoSeating", '4 Legged Fixed w/Backrest Ht Stool. 18"H', "", ""],
  ["STL7186-AH5", "$523", "N/A", "aoSeating", '5 Legged Fixed Ht Stool. 18"H', "", ""],
  ["STL7186-AH5-BZ", "$667", "N/A", "aoSeating", '5 Legged Fixed w/Backrest Ht Stool. 18"H', "", ""],
  ["STL7186-AJ4", "$535", "N/A", "aoSeating", '4 Legged Fixed Counter Ht Stool, 24"H', "", ""],
  ["STL7186-AJ4-BZ", "$687", "N/A", "aoSeating", '4 Legged Fixed Counter w/Backrest Ht Stool. 24"H', "", ""],
  ["STL7186-AL5", "$561", "N/A", "aoSeating", '5 Legged Fixed Counter Ht Stool. 24"H', "", ""],
  ["STL7186-AL5-BZ", "$713", "N/A", "aoSeating", '5 Legged Fixed Counter w/Backrest Ht Stool. 24"H', "", ""],
  ["STL7186-AM4", "$670", "N/A", "aoSeating", '4 Legged Counter-Bar Adj Ht Stool. 22"-32"H', "", ""],
  ["STL7186-AM4-BZ", "$821", "N/A", "aoSeating", '4 Legged Counter-Bar w/Backrest Adj Ht Stool. 22"-32"H', "", ""],
  ["STL7186-AP5", "$703", "N/A", "aoSeating", '5 Legged Counter-Bar Adj Ht Stool. 22"-32"H', "", ""],
  ["STL7186-AP5-BZ", "$855", "N/A", "aoSeating", '5 Legged Counter-Bar w/Backrest Adj Ht Stool. 22"-32"H', "", ""],
  ["STL9186-AJ4", "$429", "N/A", "aoSeating", '4 Legged Hdwood Fixed Counter Ht Stool. 24"H', "", ""],
  ["STL9186-AM4", "$588", "N/A", "aoSeating", '4 Legged Hdwood Counter-Bar Adj Ht Stool. 22"-32"H', "", ""],
  ["STL9186-AP5", "$629", "N/A", "aoSeating", '5 Legged Hdwood Counter-Bar Adj Ht Stool. 22"-32"H', "", ""],
  ["STL9186-AR5", "$556", "N/A", "aoSeating", '5 Legged Hdwood Counter Adj Ht Stool. 18"-28"H', "", ""],
  ["STLUR186-AF4", "$502", "N/A", "aoSeating", '4 Legged Ut Fixed Ht Stool. 18"H', "", ""],
  ["STLUR186-AM4", "$690", "N/A", "aoSeating", '4 Legged Ut Counter-Bar Adj Ht Stool. 22"-32"H', "", ""],
  ["STLUR186-AP5-BZ", "$907", "N/A", "aoSeating", '5 Legged Ut Counter-Bar w/Backrest Adj Ht Stool. 22"-32"H', "", ""],
  ["STLUR186-AR5-BZ", "$838", "N/A", "aoSeating", '5 Legged Ut Counter w/Backrest Adj Ht Stool. 18"-28"H', "", ""],
  ["WB015-28x18x18-G", "$1907", "N/A", "aoSeating", "Fomcore Soft Seating, Small Curve, 70 Pound Foam Density, Adjustable Glides", "", ""],
  ["WB938-46x18x18-G", "$2806", "N/A", "aoSeating", "Fomcore Soft Seating, Large Curve, 70 Pound Foam Density, Adjustable Glides", "", ""],
];

const SparklesIcon: React.FC<{ color?: string; size?: number }> = ({
  color = "#A1A1AA",
  size = 18,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z" />
    <path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z" />
  </svg>
);

export const AlysaLiveEditorScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const safeDuration = Math.max(90, durationInFrames);
  const f = (frame / safeDuration) * BASE;

  const sceneOpacity = interpolate(f, [0, 12, BASE - 14, BASE], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const panelSpring = spring({
    frame: f,
    fps,
    config: { damping: 22, stiffness: 140 },
  });

  // Smooth scroll down through the 40 real rows (e_02 -> e_03 -> e_04!)
  const tableScrollY = interpolate(
    f,
    [0, 58, 162, 210, 290, 330],
    [0, 0, 520, 520, 0, 0],
    { easing: easeInOut, extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Scrollbar thumb position on right edge of the table
  const scrollThumbTop = interpolate(tableScrollY, [0, 520], [8, 66], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Rendered rows status matching real UI ("1-50 rendered" <-> "20-68 rendered")
  const renderedLabel = tableScrollY > 240 ? "20-68 rendered" : "1-50 rendered";

  // Subtle hovered row matching the cursor glide over the table & right chat panel
  const hoveredRowIdx =
    f < 65 ? 11 : f < 175 ? 33 : f < 250 ? 11 : -1;

  // Subtle floating cursor gliding smoothly from table center to the Alysa chat panel (just like e_02 -> e_03 -> e_04)
  const cursorX = interpolate(f, [18, 165, 255, 315], [760, 760, 1645, 1645], {
    easing: easeInOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cursorY = interpolate(f, [18, 165, 255, 315], [440, 440, 240, 240], {
    easing: easeInOut,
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
      {/* 1. LEFT SLIM SIDEBAR (Exact GLYNNE monogram + nav icons) */}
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
          padding: "18px 0 22px",
          zIndex: 30,
          boxSizing: "border-box",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 26 }}>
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

          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 24, marginTop: 12 }}>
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

        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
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

      {/* 2. MAIN SPLIT WORKSPACE: LEFT = LIVE MATRIX TABLE | RIGHT = ALYSA MCP + RAG PANEL */}
      <div
        style={{
          position: "absolute",
          left: 68,
          right: 0,
          top: 0,
          bottom: 0,
          display: "grid",
          gridTemplateColumns: "1fr 486px",
          transform: `scale(${interpolate(panelSpring, [0, 1], [0.985, 1])})`,
        }}
      >
        {/* ================================================================= */}
        {/* LEFT PANEL: FULL-HEIGHT LIVE MATRIX EDITOR                        */}
        {/* ================================================================= */}
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            backgroundColor: "#070709",
            borderRight: "1px solid rgba(255, 255, 255, 0.1)",
            overflow: "hidden",
            minWidth: 0,
          }}
        >
          {/* Subtle Dark Topography visible behind the translucent data grid (exact match to e_02!) */}
          <div style={{ position: "absolute", inset: 0, opacity: 0.34, pointerEvents: "none" }}>
            <Topography
              lightMode={false}
              color="#63666E"
              lineCount={16}
              lineWidth={0.85}
              elevation={0.8}
              foreground={0.25}
              tilt={74}
              speed={0.06}
              direction="right"
              glow={0}
              depthOfField={0}
              fog={0.3}
              mouseInteraction={false}
              intro={false}
              scale={0.68}
              opacity={0.42}
              markers="none"
              style={{ width: "100%", height: "100%" }}
            />
          </div>

          {/* Top Action Toolbar (Exact match to e_02.jpg) */}
          <div
            style={{
              height: 54,
              padding: "0 16px",
              backgroundColor: "rgba(9, 9, 12, 0.94)",
              borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              position: "relative",
              zIndex: 10,
              flexShrink: 0,
            }}
          >
            {/* Left: Search + Todos (68) / Modificados (0) */}
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div
                style={{
                  width: 268,
                  height: 32,
                  backgroundColor: "#0D0D10",
                  border: "1px solid rgba(255,255,255,0.12)",
                  borderRadius: 7,
                  padding: "0 12px",
                  display: "flex",
                  alignItems: "center",
                  fontSize: 12.5,
                  color: "#52525B",
                }}
              >
                Q Buscar por Model #, descripción o tipo
              </div>
              <div
                style={{
                  display: "inline-flex",
                  backgroundColor: "#111114",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 7,
                  padding: 2,
                }}
              >
                <span
                  style={{
                    backgroundColor: "#FFFFFF",
                    color: "#111111",
                    fontSize: 12,
                    fontWeight: 700,
                    padding: "5px 12px",
                    borderRadius: 5,
                  }}
                >
                  Todos (68)
                </span>
                <span
                  style={{
                    color: "#A1A1AA",
                    fontSize: 12,
                    fontWeight: 500,
                    padding: "5px 12px",
                  }}
                >
                  Modificados (0)
                </span>
              </div>
            </div>

            {/* Right: + Nuevo Producto | ▷ Ejecutar Comparación | ↓ Export Excel | ← Volver */}
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div
                style={{
                  height: 32,
                  padding: "0 12px",
                  backgroundColor: "#111114",
                  border: "1px solid rgba(255,255,255,0.14)",
                  borderRadius: 7,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 12,
                  color: "#E4E4E7",
                  fontWeight: 500,
                }}
              >
                <span>+</span>
                <span>Nuevo Producto</span>
              </div>
              <div
                style={{
                  height: 32,
                  padding: "0 12px",
                  backgroundColor: "#111114",
                  border: "1px solid rgba(255,255,255,0.14)",
                  borderRadius: 7,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 12,
                  color: "#E4E4E7",
                  fontWeight: 500,
                }}
              >
                <span>▷</span>
                <span>Ejecutar Comparación</span>
              </div>
              <div
                style={{
                  height: 32,
                  padding: "0 13px",
                  backgroundColor: "#FFFFFF",
                  color: "#111111",
                  borderRadius: 7,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 12,
                  fontWeight: 700,
                }}
              >
                <span>↓</span>
                <span>Export Excel</span>
              </div>
              <div
                style={{
                  height: 32,
                  padding: "0 12px",
                  backgroundColor: "#111114",
                  border: "1px solid rgba(255,255,255,0.14)",
                  borderRadius: 7,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 12,
                  color: "#D4D4D8",
                }}
              >
                <span>←</span>
                <span>Volver</span>
              </div>
            </div>
          </div>

          {/* Sticky Table Header */}
          <div
            style={{
              height: 36,
              backgroundColor: "rgba(12, 12, 15, 0.92)",
              borderBottom: "1px solid rgba(255,255,255,0.1)",
              display: "grid",
              gridTemplateColumns: "38px 150px 92px 72px 148px 1fr 122px 118px",
              alignItems: "center",
              padding: "0 10px",
              fontFamily: FONT_MONO,
              fontSize: 10.5,
              fontWeight: 600,
              letterSpacing: "0.06em",
              color: "#A1A1AA",
              position: "relative",
              zIndex: 8,
              flexShrink: 0,
            }}
          >
            <span style={{ textAlign: "center" }}>#</span>
            <span>MODEL #</span>
            <span>LIST PRICE</span>
            <span>WEIGHT</span>
            <span>CLASSIC/ PREMIUM</span>
            <span>MODEL NAME</span>
            <span>-FG (FELT GLIDE)</span>
            <span>-SG (STEEL GLIDE)</span>
          </div>

          {/* Scrolling Rows Viewport */}
          <div style={{ flex: 1, position: "relative", overflow: "hidden", zIndex: 5 }}>
            <div style={{ transform: `translateY(${-tableScrollY}px)` }}>
              {LIVE_EDITOR_ROWS.map((row, idx) => {
                const isHovered = idx === hoveredRowIdx;
                return (
                  <div
                    key={row[0]}
                    style={{
                      height: 34,
                      display: "grid",
                      gridTemplateColumns: "38px 150px 92px 72px 148px 1fr 122px 118px",
                      alignItems: "center",
                      padding: "0 10px",
                      borderBottom: "1px solid rgba(255, 255, 255, 0.055)",
                      backgroundColor: isHovered
                        ? "rgba(255, 255, 255, 0.065)"
                        : idx % 2 === 0
                        ? "rgba(8, 8, 10, 0.58)"
                        : "rgba(14, 14, 18, 0.48)",
                      fontSize: 12.5,
                    }}
                  >
                    {/* Trash icon */}
                    <span style={{ textAlign: "center", color: "#52525B", fontSize: 11 }}>🗑</span>
                    {/* Model # + copy icon */}
                    <span
                      style={{
                        fontFamily: FONT_MONO,
                        fontWeight: 700,
                        color: "#FFFFFF",
                        fontSize: 12,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        paddingRight: 14,
                      }}
                    >
                      <span>{row[0]}</span>
                      <span style={{ color: "#3F3F46", fontSize: 10 }}>❐</span>
                    </span>
                    {/* List Price */}
                    <span style={{ fontFamily: FONT_MONO, fontWeight: 700, color: "#FFFFFF", fontSize: 12 }}>
                      {row[1]}
                    </span>
                    {/* Weight */}
                    <span style={{ fontFamily: FONT_MONO, color: "#71717A", fontSize: 11.5 }}>{row[2]}</span>
                    {/* Classic / Premium */}
                    <span style={{ color: "#A1A1AA", fontSize: 12 }}>{row[3]}</span>
                    {/* Model Name */}
                    <span
                      style={{
                        color: "#D4D4D8",
                        fontSize: 12,
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        paddingRight: 14,
                      }}
                    >
                      {row[4]}
                    </span>
                    {/* -FG (Felt Glide) */}
                    <span style={{ fontFamily: FONT_MONO, color: "#D4D4D8", fontSize: 12 }}>{row[5]}</span>
                    {/* -SG (Steel Glide) */}
                    <span style={{ fontFamily: FONT_MONO, color: "#D4D4D8", fontSize: 12 }}>{row[6]}</span>
                  </div>
                );
              })}
            </div>

            {/* Subtle scrollbar thumb on right edge of table */}
            <div
              style={{
                position: "absolute",
                right: 4,
                top: `${scrollThumbTop}%`,
                width: 4,
                height: 110,
                borderRadius: 999,
                backgroundColor: "rgba(255, 255, 255, 0.28)",
                zIndex: 12,
              }}
            />
          </div>

          {/* Bottom Matrix Status Bar */}
          <div
            style={{
              height: 36,
              padding: "0 18px",
              backgroundColor: "rgba(9, 9, 12, 0.96)",
              borderTop: "1px solid rgba(255,255,255,0.08)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              fontFamily: FONT_MONO,
              fontSize: 11.5,
              color: "#71717A",
              position: "relative",
              zIndex: 10,
              flexShrink: 0,
            }}
          >
            <span>
              Cols: <strong style={{ color: "#FFFFFF" }}>9</strong> · Showing{" "}
              <strong style={{ color: "#FFFFFF" }}>68</strong> of{" "}
              <strong style={{ color: "#FFFFFF" }}>68</strong> rows
            </span>
            <span>{renderedLabel}</span>
          </div>
        </div>

        {/* ================================================================= */}
        {/* RIGHT PANEL: ALYSA LIVE ASSISTANT (mcp::csv_edit_matrix + RAG)    */}
        {/* ================================================================= */}
        <div
          style={{
            backgroundColor: "#08080A",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "16px 20px 14px",
            boxSizing: "border-box",
          }}
        >
          {/* Top Header + Active MCP Welcome Box */}
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span
                style={{
                  fontSize: 20,
                  fontWeight: 900,
                  color: "#FFFFFF",
                  letterSpacing: "-0.04em",
                }}
              >
                A
              </span>
              <span style={{ fontSize: 14.5, fontWeight: 700, color: "#FFFFFF" }}>Alysa</span>
              <span style={{ fontFamily: FONT_MONO, fontSize: 11.5, color: "#71717A" }}>
                mcp::csv_edit_matrix + RAG
              </span>
            </div>

            {/* Exact Welcome Card from e_02.jpg */}
            <div
              style={{
                backgroundColor: "#0D0D10",
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: 12,
                padding: "18px 20px",
                display: "flex",
                flexDirection: "column",
                gap: 14,
                fontSize: 13.5,
                lineHeight: 1.56,
                color: "#A1A1AA",
              }}
            >
              <div>
                Welcome to the <strong style={{ color: "#FFFFFF" }}>Catalog Matrix Live Editor</strong>. I am connected via RAG and the{" "}
                <span style={{ fontFamily: FONT_MONO, fontSize: 12, color: "#D4D4D8" }}>CsvEditMatrixMCP</span> server exclusively on{" "}
                <span style={{ fontFamily: FONT_MONO, fontSize: 12, color: "#D4D4D8" }}>csv_edit_raw</span>.
              </div>

              <div style={{ fontFamily: FONT_MONO, fontSize: 11.5, fontWeight: 700, letterSpacing: "0.06em", color: "#D4D4D8" }}>
                ACTIVE MCP FUNCTIONS IN THIS PANEL:
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 10, fontSize: 13 }}>
                <div>
                  • <strong style={{ color: "#FFFFFF" }}>Filter by price:</strong> Query prices above, below, ranges, or rankings (e.g.{" "}
                  <em>&quot;products above $500&quot;</em> or <em>&quot;top 10 cheapest&quot;</em>).
                </div>
                <div>
                  • <strong style={{ color: "#FFFFFF" }}>Filter by category:</strong> Filter by Classic/ Premium, SKU line, or furniture type.
                </div>
                <div>
                  • <strong style={{ color: "#FFFFFF" }}>RAG SKU search:</strong> Query any Model # or description in real time.
                </div>
              </div>

              <div style={{ fontFamily: FONT_MONO, fontSize: 12.5, color: "#A1A1AA", paddingTop: 4 }}>
                Type{" "}
                <span style={{ color: "#FFFFFF", fontWeight: 700, backgroundColor: "#18181B", padding: "1px 6px", borderRadius: 4 }}>
                  /
                </span>{" "}
                in the chat to filter by the editable price &amp; surcharge options of this catalog.
              </div>
            </div>
          </div>

          {/* Bottom Right Input Box */}
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <div
              style={{
                height: 104,
                backgroundColor: "#0D0D10",
                border: "1px solid rgba(255,255,255,0.14)",
                borderRadius: 14,
                padding: "14px 16px 12px",
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13.5, color: "#52525B" }}>
                <SparklesIcon color="#A1A1AA" size={16} />
                <span>Type / to view tools, or query in csv_edit_raw...</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#71717A" strokeWidth="1.7">
                    <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />
                  </svg>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#71717A" strokeWidth="1.7">
                    <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
                    <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                  </svg>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#71717A" strokeWidth="1.7">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                  </svg>
                </div>
                <div
                  style={{
                    height: 30,
                    padding: "0 14px",
                    borderRadius: 8,
                    backgroundColor: "rgba(255,255,255,0.1)",
                    color: "#71717A",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    fontSize: 12.5,
                    fontWeight: 600,
                  }}
                >
                  <span>Send</span>
                  <span>▷</span>
                </div>
              </div>
            </div>

            <div style={{ textAlign: "center", fontSize: 11, color: "#52525B" }}>
              © 2026 GLYNNE S.A.S. All rights reserved.
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Pointer Cursor inspecting the Matrix & Alysa MCP Panel */}
      <div
        style={{
          position: "absolute",
          left: cursorX,
          top: cursorY,
          zIndex: 60,
          pointerEvents: "none",
        }}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          style={{ filter: "drop-shadow(0 2px 5px rgba(0,0,0,0.65))" }}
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
    </AbsoluteFill>
  );
};
