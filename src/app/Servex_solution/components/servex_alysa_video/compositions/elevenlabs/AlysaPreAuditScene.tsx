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

const BASE = 360;
const easeOut = Easing.bezier(0.22, 1, 0.36, 1);
const easeInOut = Easing.bezier(0.45, 0, 0.2, 1);
const FONT_SANS = 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
const FONT_MONO = '"SFMono-Regular", ui-monospace, Menlo, Monaco, Consolas, monospace';

interface MatrixRow {
  sku: string;
  priceDisplay: string;
  origPriceDisplay?: string;
  weight: string;
  category: string;
  name: string;
  fg: string;
  fgOrig?: string;
  sg: string;
  sgOrig?: string;
}

// Filtered state (35 rows > $600 after +$3) — exact match to 00:00..00:02
const FILTERED_ROWS: MatrixRow[] = [
  { sku: "CHR21-5", priceDisplay: "$625,08", origPriceDisplay: "$576", weight: "N/A", category: "aoSeating", name: "5-Star Base, Without Foot Ring, Casters", fg: "11.88", fgOrig: "11", sg: "11.88", sgOrig: "11" },
  { sku: "CHR31-5F", priceDisplay: "$732", origPriceDisplay: "$675", weight: "N/A", category: "aoSeating", name: "5-Star Base, With Chrome Foot Ring, Casters", fg: "11.88", fgOrig: "11", sg: "11.88", sgOrig: "11" },
  { sku: "FAB-7230M", priceDisplay: "$4814", origPriceDisplay: "$4811", weight: "N/A", category: "aoSeating", name: "Medical Treatment Bench, Foam Vinyl Covered Cushion, Maple Frame", fg: "", sg: "" },
  { sku: "PNS-PT-SBHA", priceDisplay: "$1415", origPriceDisplay: "$1412", weight: "N/A", category: "aoSeating", name: "Elevate Stool, Counter and bar height Adj., Black foot ring", fg: "", sg: "" },
  { sku: "PNS-PT-SCHA", priceDisplay: "$1001", origPriceDisplay: "$998", weight: "N/A", category: "aoSeating", name: "Elevate Stool, Table height Adj.", fg: "", sg: "" },
  { sku: "STL7186-AF4-BZ", priceDisplay: "$648", origPriceDisplay: "$645", weight: "N/A", category: "aoSeating", name: '4 Legged Fixed w/Backrest Ht Stool. 18"H', fg: "", sg: "" },
  { sku: "STL7186-AH5-BZ", priceDisplay: "$670", origPriceDisplay: "$667", weight: "N/A", category: "aoSeating", name: '5 Legged Fixed w/Backrest Ht Stool. 18"H', fg: "", sg: "" },
  { sku: "STL7186-AJ4-BZ", priceDisplay: "$690", origPriceDisplay: "$687", weight: "N/A", category: "aoSeating", name: '4 Legged Fixed Counter w/Backrest Ht Stool. 24"H', fg: "", sg: "" },
  { sku: "STL7186-AL5-BZ", priceDisplay: "$716", origPriceDisplay: "$713", weight: "N/A", category: "aoSeating", name: '5 Legged Fixed Counter w/Backrest Ht Stool. 24"H', fg: "", sg: "" },
  { sku: "STL7186-AM4", priceDisplay: "$673", origPriceDisplay: "$670", weight: "N/A", category: "aoSeating", name: '4 Legged Counter-Bar Adj Ht Stool. 22"-32"H', fg: "", sg: "" },
  { sku: "STL7186-AM4-BZ", priceDisplay: "$824", origPriceDisplay: "$821", weight: "N/A", category: "aoSeating", name: '4 Legged Counter-Bar w/Backrest Adj Ht Stool. 22"-32"H', fg: "", sg: "" },
  { sku: "STL7186-AP5", priceDisplay: "$706", origPriceDisplay: "$703", weight: "N/A", category: "aoSeating", name: '5 Legged Counter-Bar Adj Ht Stool. 22"-32"H', fg: "", sg: "" },
  { sku: "STL7186-AP5-BZ", priceDisplay: "$858", origPriceDisplay: "$855", weight: "N/A", category: "aoSeating", name: '5 Legged Counter-Bar w/Backrest Adj Ht Stool. 22"-32"H', fg: "", sg: "" },
  { sku: "STL7186-AQ4-BZ", priceDisplay: "$714", origPriceDisplay: "$711", weight: "N/A", category: "aoSeating", name: '4 Legged Counter w/Backrest Adj Ht Stool. 18"-28"H', fg: "", sg: "" },
  { sku: "STL7186-AR5", priceDisplay: "$645", origPriceDisplay: "$642", weight: "N/A", category: "aoSeating", name: '5 Legged Adj Ht Stool, 18"-28"H', fg: "", sg: "" },
  { sku: "STL7186-AR5-BZ", priceDisplay: "$797", origPriceDisplay: "$794", weight: "N/A", category: "aoSeating", name: '5 Legged Counter w/Backrest Adj Ht Stool. 18"-28"H', fg: "", sg: "" },
  { sku: "STL9186-AL5-BZ", priceDisplay: "$607", origPriceDisplay: "$604", weight: "N/A", category: "aoSeating", name: '5 Legged Hdwood Fixed Counter w/Backrest Ht Stool. 24"H', fg: "", sg: "" },
  { sku: "STL9186-AM4-BZ", priceDisplay: "$727", origPriceDisplay: "$724", weight: "N/A", category: "aoSeating", name: '4 Legged Hdwood Counter-Bar w/Backrest Adj Ht Stool. 22"-32"H', fg: "", sg: "" },
  { sku: "STL9186-AP5", priceDisplay: "$632", origPriceDisplay: "$629", weight: "N/A", category: "aoSeating", name: '5 Legged Hdwood Counter-Bar Adj Ht Stool. 22"-32"H', fg: "", sg: "" },
  { sku: "STL9186-AP5-BZ", priceDisplay: "$764", origPriceDisplay: "$761", weight: "N/A", category: "aoSeating", name: '5 Legged Hdwood Counter-Bar w/Backrest Adj Ht Stool. 22"-32"H', fg: "", sg: "" },
  { sku: "STL9186-AQ4-BZ", priceDisplay: "$605", origPriceDisplay: "$602", weight: "N/A", category: "aoSeating", name: '4 Legged Hdwood Counter w/Backrest Adj Ht Stool. 18"-28"H', fg: "", sg: "" },
  { sku: "STL9186-AR5-BZ", priceDisplay: "$696", origPriceDisplay: "$693", weight: "N/A", category: "aoSeating", name: '5 Legged Hdwood Counter w/Backrest Adj Ht Stool. 18"-28"H', fg: "", sg: "" },
  { sku: "STLUR186-AF4-BZ", priceDisplay: "$675", origPriceDisplay: "$672", weight: "N/A", category: "aoSeating", name: '4 Legged Ut Fixed w/Backrest Ht Stool. 18"H', fg: "", sg: "" },
  { sku: "STLUR186-AH5-BZ", priceDisplay: "$701", origPriceDisplay: "$698", weight: "N/A", category: "aoSeating", name: '5 Legged Ut Fixed w/Backrest Ht Stool. 18"H', fg: "", sg: "" },
  { sku: "STLUR186-AJ4-BZ", priceDisplay: "$719", origPriceDisplay: "$716", weight: "N/A", category: "aoSeating", name: '4 Legged Ut Fixed Counter w/Backrest Ht Stool. 24"H', fg: "", sg: "" },
  { sku: "STLUR186-AL5-BZ", priceDisplay: "$749", origPriceDisplay: "$746", weight: "N/A", category: "aoSeating", name: '5 Legged Ut Fixed Counter w/Backrest Ht Stool. 24"H', fg: "", sg: "" },
];

// Full 68-row catalog after clearing filter — exact match to 00:03..00:05 and 00:08..00:09
const FULL_CATALOG_ROWS: MatrixRow[] = [
  { sku: "BKT1521", priceDisplay: "$209", weight: "N/A", category: "extensionAccessories", name: 'Locker Bench Wall Mount Brackets, 24" Deep Seat (Pair)', fg: "", sg: "" },
  { sku: "CHR12-4", priceDisplay: "$230,04", origPriceDisplay: "$213", weight: "N/A", category: "aoSeating", name: "Stackable chair, 4-legged, nylon glides", fg: "11.88", fgOrig: "11", sg: "11.88", sgOrig: "11" },
  { sku: "CHR14-4", priceDisplay: "$233,28", origPriceDisplay: "$216", weight: "N/A", category: "aoSeating", name: "Stackable chair, 4-legged, nylon glides", fg: "11.88", fgOrig: "11", sg: "11.88", sgOrig: "11" },
  { sku: "CHR14-C", priceDisplay: "$272,16", origPriceDisplay: "$252", weight: "N/A", category: "aoSeating", name: "Stackable chair, cantilever, plastic feet with nylon glides", fg: "12.96", fgOrig: "12", sg: "12.96", sgOrig: "12" },
  { sku: "CHR16-4", priceDisplay: "$262,44", origPriceDisplay: "$243", weight: "N/A", category: "aoSeating", name: "Stackable chair, 4-legged, nylon glides", fg: "11.88", fgOrig: "11", sg: "11.88", sgOrig: "11" },
  { sku: "CHR16-C", priceDisplay: "$315,36", origPriceDisplay: "$292", weight: "N/A", category: "aoSeating", name: "Stackable chair, cantilever, plastic feet with nylon glides", fg: "12.96", fgOrig: "12", sg: "12.96", sgOrig: "12" },
  { sku: "CHR18-4", priceDisplay: "$263,52", origPriceDisplay: "$244", weight: "N/A", category: "aoSeating", name: "Stackable chair, 4-legged, nylon glides", fg: "11.88", fgOrig: "11", sg: "11.88", sgOrig: "11" },
  { sku: "CHR18-C", priceDisplay: "$317,52", origPriceDisplay: "$294", weight: "N/A", category: "aoSeating", name: "Stackable chair, cantilever, plastic feet with nylon glides", fg: "12.96", fgOrig: "12", sg: "12.96", sgOrig: "12" },
  { sku: "CHR21-5", priceDisplay: "$625,08", origPriceDisplay: "$576", weight: "N/A", category: "aoSeating", name: "5-Star Base, Without Foot Ring, Casters", fg: "11.88", fgOrig: "11", sg: "11.88", sgOrig: "11" },
  { sku: "CHR24-4F", priceDisplay: "$354,24", origPriceDisplay: "$328", weight: "N/A", category: "aoSeating", name: "4-Legged Café Base, Nylon Glides", fg: "11.88", fgOrig: "11", sg: "11.88", sgOrig: "11" },
  { sku: "CHR30-4F", priceDisplay: "$379,08", origPriceDisplay: "$351", weight: "N/A", category: "aoSeating", name: "4-Legged Café Base, Nylon Glides", fg: "11.88", fgOrig: "11", sg: "11.88", sgOrig: "11" },
  { sku: "CHR31-5F", priceDisplay: "$732", origPriceDisplay: "$675", weight: "N/A", category: "aoSeating", name: "5-Star Base, With Chrome Foot Ring, Casters", fg: "11.88", fgOrig: "11", sg: "11.88", sgOrig: "11" },
  { sku: "FAB-7230M", priceDisplay: "$4814", origPriceDisplay: "$4811", weight: "N/A", category: "aoSeating", name: "Medical Treatment Bench, Foam Vinyl Covered Cushion, Maple Frame", fg: "", sg: "" },
  { sku: "HS18", priceDisplay: "$289", weight: "N/A", category: "aoSeating", name: "HangOut Stool, Square Steel Seat, Non-Maring Feet, Fixed Height, Smooth Silver Finish Footring", fg: "", sg: "" },
  { sku: "HS24", priceDisplay: "$320", weight: "N/A", category: "aoSeating", name: "HangOut Stool, Square Steel Seat, Non-Maring Feet, Fixed Height, Smooth Silver Finish Footring", fg: "", sg: "" },
  { sku: "HS30", priceDisplay: "$372", weight: "N/A", category: "aoSeating", name: "HangOut Stool, Square Steel Seat, Non-Maring Feet, Fixed Height, Smooth Silver Finish Footring", fg: "", sg: "" },
  { sku: "PNS-PT-SBHA", priceDisplay: "$1415", origPriceDisplay: "$1412", weight: "N/A", category: "aoSeating", name: "Elevate Stool, Counter and bar height Adj., Black foot ring", fg: "", sg: "" },
  { sku: "PNS-PT-SCHA", priceDisplay: "$1001", origPriceDisplay: "$998", weight: "N/A", category: "aoSeating", name: "Elevate Stool, Table height Adj.", fg: "", sg: "" },
  { sku: "STL7186-AF4", priceDisplay: "$500", weight: "N/A", category: "aoSeating", name: '4 Legged Fixed Ht Stool. 18"H', fg: "", sg: "" },
  { sku: "STL7186-AF4-BZ", priceDisplay: "$648", origPriceDisplay: "$645", weight: "N/A", category: "aoSeating", name: '4 Legged Fixed w/Backrest Ht Stool. 18"H', fg: "", sg: "" },
  { sku: "STL7186-AH5", priceDisplay: "$523", weight: "N/A", category: "aoSeating", name: '5 Legged Fixed Ht Stool. 18"H', fg: "", sg: "" },
  { sku: "STL7186-AH5-BZ", priceDisplay: "$670", origPriceDisplay: "$667", weight: "N/A", category: "aoSeating", name: '5 Legged Fixed w/Backrest Ht Stool. 18"H', fg: "", sg: "" },
  { sku: "STL7186-AJ4", priceDisplay: "$535", weight: "N/A", category: "aoSeating", name: '4 Legged Fixed Counter Ht Stool, 24"H', fg: "", sg: "" },
  { sku: "STL7186-AJ4-BZ", priceDisplay: "$690", origPriceDisplay: "$687", weight: "N/A", category: "aoSeating", name: '4 Legged Fixed Counter w/Backrest Ht Stool. 24"H', fg: "", sg: "" },
  { sku: "STL7186-AL5", priceDisplay: "$561", weight: "N/A", category: "aoSeating", name: '5 Legged Fixed Counter Ht Stool. 24"H', fg: "", sg: "" },
  { sku: "STL7186-AL5-BZ", priceDisplay: "$716", origPriceDisplay: "$713", weight: "N/A", category: "aoSeating", name: '5 Legged Fixed Counter w/Backrest Ht Stool. 24"H', fg: "", sg: "" },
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

export const AlysaPreAuditScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const safeDuration = Math.max(90, durationInFrames);
  const f = (frame / safeDuration) * BASE;

  const sceneOpacity = interpolate(f, [0, 12, BASE - 14, BASE], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Exact interactive timeline matching the 9-second screen recording:
  // 0..52:    Cursor glides onto active filter "×" at (864, 25) and clicks (f=44..52)
  // 52..116:  Filter clears (full 68 rows restored, 1-row toolbar) -> cursor glides to "▷ Ejecutar Comparación" (689, 27) & clicks (f=104..114)
  // 116..296: "PRE-AUDITORÍA · XML" modal opens -> cursor glides to "▷ Confirmar y Ejecutar Comparación" (1126, 711) & clicks (f=276..290)
  // 296..360: Modal closes cleanly onto full matrix as comparison executes!

  const filterCleared = f >= 52;
  const modalOpen = f >= 116 && f < 296;

  const modalEnter = spring({
    frame: Math.max(0, f - 116),
    fps,
    config: { damping: 22, stiffness: 190 },
  });
  const modalExit = interpolate(f, [288, 298], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const modalOpacity = modalOpen ? Math.min(modalEnter, modalExit) : 0;

  const isClickingFilterX = f >= 44 && f < 52;
  const isClickingCompare = f >= 104 && f < 114;
  const isClickingConfirm = f >= 276 && f < 288;
  const isClicking = isClickingFilterX || isClickingCompare || isClickingConfirm;

  // Pixel-exact cursor path across all 3 clicks
  let cursorX = 1120;
  let cursorY = 420;
  if (f < 56) {
    const p = interpolate(f, [8, 42], [0, 1], {
      easing: easeInOut,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    cursorX = interpolate(p, [0, 1], [1120, 864]);
    cursorY = interpolate(p, [0, 1], [420, 25]);
  } else if (f < 120) {
    const p = interpolate(f, [62, 100], [0, 1], {
      easing: easeInOut,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    cursorX = interpolate(p, [0, 1], [864, 689]);
    cursorY = interpolate(p, [0, 1], [25, 27]);
  } else if (f < 296) {
    const p = interpolate(f, [156, 232], [0, 1], {
      easing: easeInOut,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    cursorX = interpolate(p, [0, 1], [689, 1126]);
    cursorY = interpolate(p, [0, 1], [27, 711]);
  } else {
    const p = interpolate(f, [296, 330], [0, 1], {
      easing: easeOut,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    cursorX = interpolate(p, [0, 1], [1126, 1126]);
    cursorY = interpolate(p, [0, 1], [711, 748]);
  }

  const confirmRipple = interpolate(f, [276, 298], [0, 1], {
    easing: easeOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const activeRows = filterCleared ? FULL_CATALOG_ROWS : FILTERED_ROWS;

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
      {/* 1. LEFT SLIM SIDEBAR */}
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

      {/* 2. MAIN SPLIT WORKSPACE */}
      <div
        style={{
          position: "absolute",
          left: 68,
          right: 0,
          top: 0,
          bottom: 0,
          display: "grid",
          gridTemplateColumns: "1fr 486px",
        }}
      >
        {/* LEFT PANEL: LIVE MATRIX */}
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

          {/* TOOLBAR: 2 rows while filter chip is active, 1 clean row once cleared (exact match to 00:00 -> 00:03!) */}
          {!filterCleared ? (
            <div
              style={{
                padding: "10px 16px",
                backgroundColor: "rgba(9, 9, 12, 0.95)",
                borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
                display: "flex",
                flexDirection: "column",
                gap: 8,
                position: "relative",
                zIndex: 10,
                flexShrink: 0,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div
                  style={{
                    width: 244,
                    height: 30,
                    backgroundColor: "#0D0D10",
                    border: "1px solid rgba(255,255,255,0.12)",
                    borderRadius: 7,
                    padding: "0 11px",
                    display: "flex",
                    alignItems: "center",
                    fontSize: 12,
                    color: "#52525B",
                    boxSizing: "border-box",
                  }}
                >
                  Q Search by Model #, description or type
                </div>

                <div
                  style={{
                    width: 200,
                    height: 30,
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    backgroundColor: "#111114",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: 7,
                    padding: 2,
                    boxSizing: "border-box",
                  }}
                >
                  <span
                    style={{
                      backgroundColor: "#FFFFFF",
                      color: "#111111",
                      fontSize: 11.5,
                      fontWeight: 700,
                      padding: "4px 10px",
                      borderRadius: 5,
                    }}
                  >
                    All (68)
                  </span>
                  <span style={{ color: "#FFFFFF", fontSize: 11.5, fontWeight: 600, padding: "4px 9px" }}>
                    Modified (44)
                  </span>
                </div>

                {/* Active Filter Chip — exact × center at (864, 25) */}
                <div
                  style={{
                    width: 330,
                    height: 30,
                    padding: "0 11px",
                    backgroundColor: isClickingFilterX ? "rgba(255,255,255,0.16)" : "rgba(255, 255, 255, 0.08)",
                    border: "1px solid rgba(255, 255, 255, 0.2)",
                    borderRadius: 7,
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    fontSize: 11,
                    fontFamily: FONT_MONO,
                    color: "#E4E4E7",
                    boxSizing: "border-box",
                  }}
                >
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                    <SparklesIcon color="#FFFFFF" size={12} />
                    <span>Active filter: code_mode_execute_plan (35)</span>
                  </span>
                  <span
                    style={{
                      color: "#FFFFFF",
                      fontSize: 14,
                      fontWeight: 700,
                      transform: `scale(${isClickingFilterX ? 0.84 : 1})`,
                    }}
                  >
                    ×
                  </span>
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ height: 30, padding: "0 11px", backgroundColor: "#111114", border: "1px solid rgba(255,255,255,0.14)", borderRadius: 7, display: "inline-flex", alignItems: "center", gap: 6, fontSize: 11.5, color: "#E4E4E7" }}>
                  + New Product
                </div>
                <div style={{ height: 30, padding: "0 11px", backgroundColor: "#111114", border: "1px solid rgba(255,255,255,0.14)", borderRadius: 7, display: "inline-flex", alignItems: "center", gap: 6, fontSize: 11.5, color: "#E4E4E7" }}>
                  ▷ Run Comparison
                </div>
                <div style={{ height: 30, padding: "0 12px", backgroundColor: "#FFFFFF", color: "#111111", borderRadius: 7, display: "inline-flex", alignItems: "center", gap: 6, fontSize: 11.5, fontWeight: 700 }}>
                  ↓ Export Excel
                </div>
                <div style={{ height: 30, padding: "0 11px", backgroundColor: "#111114", border: "1px solid rgba(255,255,255,0.16)", borderRadius: 7, display: "inline-flex", alignItems: "center", gap: 6, fontSize: 11.5, color: "#FFFFFF" }}>
                  Save Draft
                </div>
                <div style={{ height: 30, padding: "0 11px", backgroundColor: "#111114", border: "1px solid rgba(255,255,255,0.14)", borderRadius: 7, display: "inline-flex", alignItems: "center", gap: 6, fontSize: 11.5, color: "#D4D4D8" }}>
                  ↺ Restore Base
                </div>
                <div style={{ height: 30, padding: "0 11px", backgroundColor: "#111114", border: "1px solid rgba(255,255,255,0.14)", borderRadius: 7, display: "inline-flex", alignItems: "center", gap: 6, fontSize: 11.5, color: "#D4D4D8" }}>
                  ← Back
                </div>
              </div>
            </div>
          ) : (
            <div
              style={{
                height: 54,
                padding: "0 16px",
                backgroundColor: "rgba(9, 9, 12, 0.95)",
                borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
                display: "flex",
                alignItems: "center",
                gap: 8,
                position: "relative",
                zIndex: 10,
                flexShrink: 0,
                boxSizing: "border-box",
              }}
            >
              <div
                style={{
                  width: 176,
                  height: 30,
                  backgroundColor: "#0D0D10",
                  border: "1px solid rgba(255,255,255,0.12)",
                  borderRadius: 7,
                  padding: "0 10px",
                  display: "flex",
                  alignItems: "center",
                  fontSize: 11.5,
                  color: "#52525B",
                  boxSizing: "border-box",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                }}
              >
                Q Search by Model #...
              </div>

              <div
                style={{
                  width: 194,
                  height: 30,
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  backgroundColor: "#111114",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 7,
                  padding: 2,
                  boxSizing: "border-box",
                }}
              >
                <span style={{ backgroundColor: "#FFFFFF", color: "#111111", fontSize: 11, fontWeight: 700, padding: "4px 9px", borderRadius: 5 }}>
                  All (68)
                </span>
                <span style={{ color: "#FFFFFF", fontSize: 11, fontWeight: 600, padding: "4px 8px" }}>
                  Modified (44)
                </span>
              </div>

              <div
                style={{
                  width: 128,
                  height: 30,
                  backgroundColor: "#111114",
                  border: "1px solid rgba(255,255,255,0.14)",
                  borderRadius: 7,
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 5,
                  fontSize: 11.5,
                  color: "#E4E4E7",
                  boxSizing: "border-box",
                }}
              >
                + New Product
              </div>

              {/* TARGET 2: ▷ Ejecutar Comparación — exact center at (689, 27) */}
              <div
                style={{
                  width: 166,
                  height: 30,
                  backgroundColor: isClickingCompare ? "rgba(255,255,255,0.18)" : "#16161B",
                  border: isClickingCompare
                    ? "1px solid #FFFFFF"
                    : "1px solid rgba(255,255,255,0.22)",
                  borderRadius: 7,
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 6,
                  fontSize: 11.5,
                  color: "#FFFFFF",
                  fontWeight: 600,
                  boxSizing: "border-box",
                  transform: `scale(${isClickingCompare ? 0.95 : 1})`,
                }}
              >
                <span>▷</span>
                <span>Run Comparison</span>
              </div>

              <div style={{ height: 30, padding: "0 11px", backgroundColor: "#FFFFFF", color: "#111111", borderRadius: 7, display: "inline-flex", alignItems: "center", gap: 5, fontSize: 11.5, fontWeight: 700 }}>
                ↓ Export Excel
              </div>
              <div style={{ height: 30, padding: "0 10px", backgroundColor: "#111114", border: "1px solid rgba(255,255,255,0.16)", borderRadius: 7, display: "inline-flex", alignItems: "center", fontSize: 11.5, color: "#FFFFFF" }}>
                Save Draft
              </div>
              <div style={{ height: 30, padding: "0 10px", backgroundColor: "#111114", border: "1px solid rgba(255,255,255,0.14)", borderRadius: 7, display: "inline-flex", alignItems: "center", gap: 4, fontSize: 11.5, color: "#D4D4D8" }}>
                ↺ Restore Base
              </div>
              <div style={{ height: 30, padding: "0 10px", backgroundColor: "#111114", border: "1px solid rgba(255,255,255,0.14)", borderRadius: 7, display: "inline-flex", alignItems: "center", gap: 4, fontSize: 11.5, color: "#D4D4D8" }}>
                ← Back
              </div>
            </div>
          )}

          {/* Sticky Table Header */}
          <div
            style={{
              height: 36,
              backgroundColor: "rgba(12, 12, 15, 0.94)",
              borderBottom: "1px solid rgba(255,255,255,0.1)",
              display: "grid",
              gridTemplateColumns: "34px 142px 136px 56px 118px 1fr 154px 128px",
              alignItems: "center",
              padding: "0 10px",
              fontFamily: FONT_MONO,
              fontSize: 10.5,
              fontWeight: 600,
              letterSpacing: "0.05em",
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

          {/* Rows Viewport */}
          <div style={{ flex: 1, position: "relative", overflow: "hidden", zIndex: 5 }}>
            {activeRows.map((row, idx) => (
              <div
                key={`${row.sku}-${idx}`}
                style={{
                  height: 34,
                  display: "grid",
                  gridTemplateColumns: "34px 142px 136px 56px 118px 1fr 154px 128px",
                  alignItems: "center",
                  padding: "0 10px",
                  borderBottom: "1px solid rgba(255, 255, 255, 0.055)",
                  backgroundColor:
                    idx % 2 === 0
                      ? "rgba(8, 8, 10, 0.56)"
                      : "rgba(14, 14, 18, 0.46)",
                  fontSize: 12,
                }}
              >
                <span style={{ textAlign: "center", color: "#52525B", fontSize: 11 }}>🗑</span>

                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontWeight: 700,
                    color: "#FFFFFF",
                    fontSize: 11.5,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    paddingRight: 10,
                  }}
                >
                  <span>{row.sku}</span>
                  <span style={{ color: "#3F3F46", fontSize: 10 }}>❐</span>
                </span>

                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 11.5,
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "2px 6px",
                    marginRight: 8,
                    borderRadius: 4,
                    backgroundColor: row.origPriceDisplay ? "rgba(255,255,255,0.06)" : "transparent",
                    border: row.origPriceDisplay ? "1px solid rgba(255,255,255,0.12)" : "1px solid transparent",
                  }}
                >
                  <span style={{ fontWeight: 700, color: "#FFFFFF" }}>{row.priceDisplay}</span>
                  {row.origPriceDisplay && (
                    <>
                      <span style={{ color: "#71717A", textDecoration: "line-through", fontSize: 10.5 }}>
                        {row.origPriceDisplay}
                      </span>
                      <span style={{ color: "#71717A", fontSize: 10, marginLeft: "auto" }}>↺</span>
                    </>
                  )}
                </div>

                <span style={{ fontFamily: FONT_MONO, color: "#71717A", fontSize: 11 }}>{row.weight}</span>
                <span style={{ color: "#A1A1AA", fontSize: 11.5 }}>{row.category}</span>

                <span
                  style={{
                    color: "#D4D4D8",
                    fontSize: 11.5,
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    paddingRight: 12,
                  }}
                >
                  {row.name}
                </span>

                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 11.5,
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "2px 8px",
                    marginRight: 10,
                    borderRadius: 4,
                    backgroundColor: row.fgOrig ? "rgba(255,255,255,0.07)" : "transparent",
                    border: row.fgOrig ? "1px solid rgba(255,255,255,0.14)" : "1px solid transparent",
                  }}
                >
                  <span style={{ fontWeight: row.fgOrig ? 700 : 400, color: row.fgOrig ? "#FFFFFF" : "#D4D4D8" }}>
                    {row.fg}
                  </span>
                  {row.fgOrig && (
                    <>
                      <span style={{ color: "#71717A", textDecoration: "line-through", fontSize: 10.5 }}>
                        {row.fgOrig}
                      </span>
                      <span style={{ color: "#71717A", fontSize: 10, marginLeft: "auto" }}>↺</span>
                    </>
                  )}
                </div>

                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 11.5,
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "2px 8px",
                    marginRight: 6,
                    borderRadius: 4,
                    backgroundColor: row.sgOrig ? "rgba(255,255,255,0.06)" : "transparent",
                    border: row.sgOrig ? "1px solid rgba(255,255,255,0.12)" : "1px solid transparent",
                  }}
                >
                  <span style={{ fontWeight: row.sgOrig ? 700 : 400, color: row.sgOrig ? "#FFFFFF" : "#D4D4D8" }}>
                    {row.sg}
                  </span>
                  {row.sgOrig && (
                    <>
                      <span style={{ color: "#71717A", textDecoration: "line-through", fontSize: 10.5 }}>
                        {row.sgOrig}
                      </span>
                      <span style={{ color: "#71717A", fontSize: 10, marginLeft: "auto" }}>↺</span>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Status Bar */}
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
              <strong style={{ color: "#FFFFFF" }}>{filterCleared ? "68" : "35"}</strong> of{" "}
              <strong style={{ color: "#FFFFFF" }}>68</strong> rows
            </span>
            <span>{filterCleared ? "1-50 rendered" : "1-35 rendered"}</span>
          </div>
        </div>

        {/* RIGHT PANEL: ALYSA CHAT (End of Turn 4 visible, exact match to 00:00..00:09) */}
        <div
          style={{
            backgroundColor: "#08080A",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "16px 20px 14px",
            boxSizing: "border-box",
            overflow: "hidden",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 14, overflow: "hidden" }}>
            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <div style={{ backgroundColor: "#FFFFFF", color: "#09090B", fontSize: 13, fontWeight: 500, padding: "9px 14px", borderRadius: "14px 14px 4px 14px" }}>
                show me the products over 600 usd
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: 15, fontWeight: 900, color: "#FFFFFF" }}>A</span>
                <span style={{ fontSize: 12.5, fontWeight: 700, color: "#FFFFFF" }}>Alysa</span>
                <span style={{ fontFamily: FONT_MONO, fontSize: 11, color: "#52525B" }}>12:55</span>
              </div>
              <div style={{ backgroundColor: "#0D0D10", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, padding: "12px 14px", fontSize: 12, lineHeight: 1.5, color: "#D4D4D8", display: "flex", flexDirection: "column", gap: 8 }}>
                <span style={{ alignSelf: "flex-start", fontFamily: FONT_MONO, fontSize: 10.5, color: "#A1A1AA", backgroundColor: "#141418", border: "1px solid rgba(255,255,255,0.1)", padding: "3px 8px", borderRadius: 5 }}>
                  advanced_filter · 35 hits (0.25ms)
                </span>
                <div>
                  Isolated <strong style={{ color: "#FFFFFF" }}>35 products</strong> in the matrix (List Price: $602.00 to $4,811.00 · avg $956.40 · Collections: STL (10), 5-Star Base (2), Elevate Stool (2), Medical Treatment Bench (1)).
                </div>
                <span style={{ alignSelf: "flex-start", backgroundColor: "#18181B", border: "1px solid rgba(255,255,255,0.16)", borderRadius: 7, padding: "4px 10px", fontSize: 11, color: "#F4F4F5", fontWeight: 600 }}>
                  ▽ Isolate in table (35 SKUs)
                </span>
              </div>
            </div>

            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <div style={{ backgroundColor: "#FFFFFF", color: "#09090B", fontSize: 13, fontWeight: 500, padding: "9px 14px", borderRadius: "14px 14px 4px 14px" }}>
                add 3 dollars to these filtered products
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: 15, fontWeight: 900, color: "#FFFFFF" }}>A</span>
                <span style={{ fontSize: 12.5, fontWeight: 700, color: "#FFFFFF" }}>Alysa</span>
                <span style={{ fontFamily: FONT_MONO, fontSize: 11, color: "#52525B" }}>12:55</span>
              </div>
              <div style={{ backgroundColor: "#0D0D10", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, padding: "12px 14px", fontSize: 12, lineHeight: 1.5, color: "#D4D4D8", display: "flex", flexDirection: "column", gap: 8 }}>
                <span style={{ alignSelf: "flex-start", fontFamily: FONT_MONO, fontSize: 10.5, color: "#A1A1AA", backgroundColor: "#141418", border: "1px solid rgba(255,255,255,0.1)", padding: "3px 8px", borderRadius: 5 }}>
                  code_mode_execute_plan · 35 hits (655.36ms)
                </span>
                <div>
                  Adjustment applied in <span style={{ fontFamily: FONT_MONO }}>csv_edit_raw</span>: <strong style={{ color: "#FFFFFF" }}>+$3.00 on List Price</strong> across 35 filtered products.
                </div>
                <div style={{ fontFamily: FONT_MONO, fontSize: 10.5, lineHeight: 1.5, color: "#E4E4E7", backgroundColor: "#09090B", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 8, padding: "7px 10px" }}>
                  <div>CHR21-5 [List Price]: $622.08 → $625.08 (+$3.00)</div>
                  <div>CHR31-5F [List Price]: $729.00 → $732.00 (+$3.00)</div>
                  <div>FAB-7230M [List Price]: $4,811.00 → $4,814.00 (+$3.00)</div>
                  <div>PNS-PT-SBHA [List Price]: $1,412.00 → $1,415.00 (+$3.00)</div>
                  <div>PNS-PT-SCHA [List Price]: $998.00 → $1,001.00 (+$3.00)</div>
                </div>
                <div style={{ display: "inline-flex", gap: 8 }}>
                  <span style={{ backgroundColor: "#FFFFFF", color: "#09090B", borderRadius: 7, padding: "5px 10px", fontSize: 11, fontWeight: 700 }}>
                    Clear filter (view all 68 SKUs)
                  </span>
                  <span style={{ backgroundColor: "#18181B", border: "1px solid rgba(255,255,255,0.16)", borderRadius: 7, padding: "5px 10px", fontSize: 11, color: "#F4F4F5" }}>
                    ▽ Isolate (35 SKUs)
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Input */}
          <div style={{ display: "flex", flexDirection: "column", gap: 8, paddingTop: 10 }}>
            <div style={{ height: 84, backgroundColor: "#0D0D10", border: "1px solid rgba(255,255,255,0.14)", borderRadius: 14, padding: "12px 14px 10px", boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 9, fontSize: 12.5, color: "#52525B" }}>
                <SparklesIcon color="#A1A1AA" size={14} />
                <span>Type / to view tools, or query in csv_edit_raw...</span>
              </div>
              <div style={{ display: "flex", justifyContent: "flex-end" }}>
                <div style={{ height: 26, padding: "0 12px", borderRadius: 7, backgroundColor: "rgba(255,255,255,0.1)", color: "#71717A", display: "inline-flex", alignItems: "center", gap: 6, fontSize: 11.5, fontWeight: 600 }}>
                  Send ▷
                </div>
              </div>
            </div>
            <div style={{ textAlign: "center", fontSize: 10.5, color: "#52525B" }}>
              © 2026 GLYNNE S.A.S. All rights reserved.
            </div>
          </div>
        </div>
      </div>

      {/* ================================================================= */}
      {/* 3. PRE-AUDITORÍA · XML CONFIRMATION MODAL (Exact match 00:06..07) */}
      {/* ================================================================= */}
      {modalOpacity > 0.01 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: `rgba(0, 0, 0, ${modalOpacity * 0.78})`,
            backdropFilter: `blur(${modalOpacity * 6}px)`,
            zIndex: 50,
          }}
        >
          {/* Explicitly positioned modal (left=640, top=290, width=640, height=468) so Confirm button center is dead-exact (1126, 711) */}
          <div
            style={{
              position: "absolute",
              left: 640,
              top: 290,
              width: 640,
              height: 468,
              backgroundColor: "#0C0C0F",
              border: "1px solid rgba(255, 255, 255, 0.16)",
              borderRadius: 16,
              padding: "28px 30px",
              boxSizing: "border-box",
              boxShadow: "0 36px 100px rgba(0, 0, 0, 0.85)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              opacity: modalOpacity,
              transform: `scale(${interpolate(modalOpacity, [0, 1], [0.95, 1])})`,
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              {/* Header row: PRE-AUDITORÍA + XML + Close X */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span
                    style={{
                      backgroundColor: "#FFFFFF",
                      color: "#09090B",
                      fontFamily: FONT_MONO,
                      fontSize: 10.5,
                      fontWeight: 800,
                      letterSpacing: "0.08em",
                      padding: "4px 10px",
                      borderRadius: 5,
                    }}
                  >
                    PRE-AUDIT
                  </span>
                  <span
                    style={{
                      backgroundColor: "#18181B",
                      border: "1px solid rgba(255,255,255,0.12)",
                      color: "#D4D4D8",
                      fontFamily: FONT_MONO,
                      fontSize: 10.5,
                      fontWeight: 600,
                      letterSpacing: "0.08em",
                      padding: "4px 9px",
                      borderRadius: 5,
                    }}
                  >
                    XML
                  </span>
                </div>
                <div
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 7,
                    backgroundColor: "#141418",
                    border: "1px solid rgba(255,255,255,0.1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 13,
                    color: "#A1A1AA",
                  }}
                >
                  ✕
                </div>
              </div>

              {/* Title + Exact Copy */}
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <div style={{ fontSize: 20, fontWeight: 600, letterSpacing: "-0.02em", color: "#FFFFFF" }}>
                  Pre-comparison confirmation
                </div>
                <div style={{ fontSize: 13.5, lineHeight: 1.55, color: "#A1A1AA" }}>
                  Before running the final comparison on{" "}
                  <strong style={{ color: "#FFFFFF" }}>WBS.XML</strong>, confirm your review: you updated{" "}
                  <strong style={{ color: "#FFFFFF" }}>List Price on 44 products</strong> and modified option prices on{" "}
                  <strong style={{ color: "#FFFFFF" }}>11 products</strong> (-FG (Felt Glide) 11 products, -SG (Steel Glide) 11 products).
                </div>
              </div>

              {/* 4 KPI Metric Cards */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
                {[
                  { label: "LIST PRICE", value: "44", sub: "modified" },
                  { label: "OPTION PRICES", value: "22", sub: "cells · 11 SKUs" },
                  { label: "ADDED", value: "+0", sub: "new" },
                  { label: "REMOVED", value: "-0", sub: "deleted" },
                ].map((kpi) => (
                  <div
                    key={kpi.label}
                    style={{
                      backgroundColor: "#111115",
                      border: "1px solid rgba(255, 255, 255, 0.1)",
                      borderRadius: 10,
                      padding: "12px 14px",
                      display: "flex",
                      flexDirection: "column",
                      gap: 4,
                    }}
                  >
                    <span style={{ fontFamily: FONT_MONO, fontSize: 10, letterSpacing: "0.08em", color: "#71717A" }}>
                      {kpi.label}
                    </span>
                    <span style={{ fontFamily: FONT_MONO, fontSize: 24, fontWeight: 700, color: "#FFFFFF", lineHeight: 1.15 }}>
                      {kpi.value}
                    </span>
                    <span style={{ fontSize: 11, color: "#71717A" }}>{kpi.sub}</span>
                  </div>
                ))}
              </div>

              {/* Detail Box: DETALLE DE OPTION PRICES ACTUALIZADOS (2) */}
              <div
                style={{
                  backgroundColor: "#101014",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  borderRadius: 10,
                  padding: "12px 16px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 9,
                }}
              >
                <div style={{ fontFamily: FONT_MONO, fontSize: 10, letterSpacing: "0.09em", color: "#71717A" }}>
                  UPDATED OPTION PRICES BREAKDOWN (2)
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 13 }}>
                  <span style={{ fontFamily: FONT_MONO, fontWeight: 700, color: "#FFFFFF" }}>-FG (Felt Glide)</span>
                  <span style={{ fontFamily: FONT_MONO, fontSize: 12, color: "#A1A1AA" }}>11 products</span>
                </div>
                <div style={{ height: 1, backgroundColor: "rgba(255,255,255,0.06)" }} />
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 13 }}>
                  <span style={{ fontFamily: FONT_MONO, fontWeight: 700, color: "#FFFFFF" }}>-SG (Steel Glide)</span>
                  <span style={{ fontFamily: FONT_MONO, fontSize: 12, color: "#A1A1AA" }}>11 products</span>
                </div>
              </div>
            </div>

            {/* Footer Buttons */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 10 }}>
              <div
                style={{
                  height: 38,
                  padding: "0 18px",
                  borderRadius: 9,
                  backgroundColor: "#141418",
                  border: "1px solid rgba(255,255,255,0.14)",
                  color: "#E4E4E7",
                  fontSize: 13,
                  fontWeight: 500,
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                Keep editing
              </div>
              {/* TARGET 3: Primary Confirm Button — width=248, right-aligned -> center = (1126, 711) */}
              <div
                style={{
                  width: 248,
                  height: 38,
                  borderRadius: 9,
                  backgroundColor: "#FFFFFF",
                  color: "#09090B",
                  fontSize: 13,
                  fontWeight: 700,
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  transform: `scale(${isClickingConfirm ? 0.95 : 1})`,
                  boxShadow: isClickingConfirm ? "0 0 0 6px rgba(255,255,255,0.24)" : "none",
                }}
              >
                <span>▷</span>
                <span>Confirm &amp; Run Comparison</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. PIXEL-EXACT POINTER CURSOR */}
      <div
        style={{
          position: "absolute",
          left: cursorX,
          top: cursorY,
          zIndex: 80,
          pointerEvents: "none",
        }}
      >
        {confirmRipple > 0.01 && confirmRipple < 0.99 && (
          <div
            style={{
              position: "absolute",
              left: -18,
              top: -18,
              width: 36,
              height: 36,
              borderRadius: "50%",
              border: "1.5px solid #FFFFFF",
              transform: `scale(${0.4 + confirmRipple * 1.4})`,
              opacity: 1 - confirmRipple,
            }}
          />
        )}
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          style={{
            transform: `scale(${isClicking ? 0.88 : 1})`,
            transformOrigin: "2px 2px",
            filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.65))",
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
    </AbsoluteFill>
  );
};
