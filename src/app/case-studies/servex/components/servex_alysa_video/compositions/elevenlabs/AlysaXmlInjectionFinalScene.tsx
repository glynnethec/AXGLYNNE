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

const BASE = 640;
const easeOut = Easing.bezier(0.22, 1, 0.36, 1);
const easeInOut = Easing.bezier(0.45, 0, 0.2, 1);
const FONT_SANS = 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
const FONT_MONO = '"SFMono-Regular", ui-monospace, Menlo, Monaco, Consolas, monospace';

type DiscrepancyRow = [string, string, string, string, string];

const DISCREPANCY_PAGES: Array<{ pageLabel: string; rows: DiscrepancyRow[] }> = [
  {
    pageLabel: "1 / 18",
    rows: [
      ["STL9186-AM4", "List Price", "$588.00", "$635.04", "+8.0%"],
      ["CHR14-C", "List Price", "$252.00", "$272.16", "+8.0%"],
      ["CHR14-C", "-FG (Felt Glide)", "$12.00", "$12.96", "+8.0%"],
      ["CHR14-C", "-SG (Steel Glide)", "$12.00", "$12.96", "+8.0%"],
      ["STLUR186-AJ4-BZ", "List Price", "$716.00", "$773.28", "+8.0%"],
      ["CHR14-4", "List Price", "$216.00", "$233.28", "+8.0%"],
    ],
  },
  {
    pageLabel: "2 / 18",
    rows: [
      ["CHR12-4", "List Price", "$213.00", "$230.04", "+8.0%"],
      ["CHR12-4", "-FG (Felt Glide)", "$11.00", "$11.88", "+8.0%"],
      ["CHR12-4", "-SG (Steel Glide)", "$11.00", "$11.88", "+8.0%"],
      ["CHR16-4", "List Price", "$243.00", "$262.44", "+8.0%"],
      ["CHR16-C", "List Price", "$292.00", "$315.36", "+8.0%"],
      ["CHR18-4", "List Price", "$244.00", "$263.52", "+8.0%"],
    ],
  },
  {
    pageLabel: "4 / 18",
    rows: [
      ["STL7186-AF4-BZ", "List Price", "$645.00", "$696.60", "+8.0%"],
      ["STL7186-AF4-BZ", "PRM (Premium)", "$520.00", "$561.60", "+8.0%"],
      ["CHR31-5F", "List Price", "$675.00", "$729.00", "+8.0%"],
      ["CHR31-5F", "-FG (Felt Glide)", "$11.00", "$11.88", "+8.0%"],
      ["CHR31-5F", "-SG (Steel Glide)", "$11.00", "$11.88", "+8.0%"],
      ["FAB-7230M", "List Price", "$4,811.00", "$5,195.88", "+8.0%"],
    ],
  },
  {
    pageLabel: "5 / 18",
    rows: [
      ["STL7186-AJ4-BZ", "PRM (Premium)", "$520.00", "$561.60", "+8.0%"],
      ["CHR30-4F", "List Price", "$351.00", "$379.08", "+8.0%"],
      ["CHR30-4F", "-FG (Felt Glide)", "$11.00", "$11.88", "+8.0%"],
      ["CHR30-4F", "-SG (Steel Glide)", "$11.00", "$11.88", "+8.0%"],
      ["STL7186-AQ4-BZ", "List Price", "$711.00", "$767.88", "+8.0%"],
      ["STL7186-AQ4-BZ", "PRM (Premium)", "$520.00", "$561.60", "+8.0%"],
    ],
  },
];

const AlysaAvatar: React.FC = () => (
  <div
    style={{
      width: 26,
      height: 26,
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      color: "#52525B",
      fontSize: 17,
      fontWeight: 800,
      letterSpacing: "-0.04em",
      flexShrink: 0,
      position: "relative",
    }}
  >
    <span>A</span>
    <span
      style={{
        position: "absolute",
        right: 2,
        top: 4,
        width: 3.5,
        height: 3.5,
        borderRadius: "50%",
        backgroundColor: "#71717A",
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

const MatrixDiscrepancyCard: React.FC<{
  pageLabel: string;
  rows: DiscrepancyRow[];
  isSpotlight?: boolean;
  isClickingNext?: boolean;
  showNextCursor?: boolean;
  nextRipple?: number;
}> = ({
  pageLabel,
  rows,
  isSpotlight = false,
  isClickingNext = false,
  showNextCursor = false,
  nextRipple = 0,
}) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
      <div>
        <div style={{ fontSize: isSpotlight ? 18 : 16, fontWeight: 700, color: "#FFFFFF" }}>
          1. Matrix Comparative Audit (Cell-by-Cell Discrepancies)
        </div>
        <div style={{ fontSize: isSpotlight ? 13.5 : 13, color: "#A1A1AA", marginTop: 3 }}>
          Deterministic cell-by-cell comparison between the original base matrix and the updated price catalog.
        </div>
      </div>
      <div
        style={{
          backgroundColor: "#FFFFFF",
          color: "#09090B",
          borderRadius: 8,
          padding: "8px 14px",
          fontSize: 12.5,
          fontWeight: 700,
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          flexShrink: 0,
        }}
      >
        <span>⚡</span>
        <span>Inject into XML (108)</span>
      </div>
    </div>

    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: 4 }}>
      <span style={{ fontFamily: FONT_MONO, fontSize: 11, letterSpacing: "0.09em", color: "#A1A1AA" }}>
        COMPARISON STATUS &amp; DISCREPANCY MATRIX
      </span>
      <span
        style={{
          fontFamily: FONT_MONO,
          fontSize: 11,
          color: "#D4D4D8",
          border: "1px solid rgba(255,255,255,0.16)",
          borderRadius: 999,
          padding: "3px 12px",
          backgroundColor: "rgba(18,18,22,0.9)",
        }}
      >
        ⓘ 108 Changes Detected (Step 1)
      </span>
    </div>

    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ backgroundColor: "#FFFFFF", color: "#09090B", borderRadius: 8, padding: "6px 13px", fontSize: 12, fontWeight: 700 }}>
          ⊞ Discrepancies (108)
        </span>
        <span style={{ backgroundColor: "#111115", border: "1px solid rgba(255,255,255,0.1)", color: "#A1A1AA", borderRadius: 8, padding: "6px 12px", fontSize: 12 }}>
          ⊕ Added (+0)
        </span>
        <span style={{ backgroundColor: "#111115", border: "1px solid rgba(255,255,255,0.1)", color: "#A1A1AA", borderRadius: 8, padding: "6px 12px", fontSize: 12 }}>
          ⊖ Removed (-0)
        </span>
      </div>
      <div
        style={{
          width: 220,
          height: 32,
          backgroundColor: "#0C0C10",
          border: "1px solid rgba(255,255,255,0.12)",
          borderRadius: 8,
          padding: "0 12px",
          display: "flex",
          alignItems: "center",
          fontSize: 12,
          color: "#52525B",
        }}
      >
        Q Search SKU or column...
      </div>
    </div>

    <div
      style={{
        backgroundColor: "rgba(10, 10, 14, 0.96)",
        border: "1px solid rgba(255,255,255,0.14)",
        borderRadius: 12,
        overflow: "visible",
      }}
    >
      <div
        style={{
          height: 38,
          padding: "0 18px",
          display: "grid",
          gridTemplateColumns: "240px 1fr 140px 130px 110px",
          alignItems: "center",
          backgroundColor: "rgba(255,255,255,0.03)",
          borderBottom: "1px solid rgba(255,255,255,0.1)",
          fontFamily: FONT_MONO,
          fontSize: 10.5,
          letterSpacing: "0.08em",
          color: "#71717A",
        }}
      >
        <span>MODEL # (SKU)</span>
        <span>FIELD / OPTION</span>
        <span style={{ textAlign: "right" }}>PREVIOUS BASE</span>
        <span style={{ textAlign: "right" }}>NEW VALUE</span>
        <span style={{ textAlign: "right" }}>VARIATION</span>
      </div>

      {rows.map((r, i) => (
        <div
          key={`${r[0]}-${r[1]}-${i}`}
          style={{
            height: 42,
            padding: "0 18px",
            display: "grid",
            gridTemplateColumns: "240px 1fr 140px 130px 110px",
            alignItems: "center",
            borderBottom: "1px solid rgba(255,255,255,0.06)",
            fontFamily: FONT_MONO,
            fontSize: 12.5,
          }}
        >
          <span style={{ fontWeight: 700, color: "#FFFFFF" }}>
            {r[0]} <span style={{ color: "#3F3F46", fontSize: 10, marginLeft: 4 }}>❐</span>
          </span>
          <span style={{ color: "#D4D4D8" }}>{r[1]}</span>
          <span style={{ textAlign: "right", color: "#71717A" }}>{r[2]}</span>
          <span style={{ textAlign: "right", fontWeight: 700, color: "#FFFFFF" }}>{r[3]}</span>
          <span style={{ textAlign: "right", fontWeight: 700, color: "#22C55E" }}>↗ {r[4]}</span>
        </div>
      ))}

      <div
        style={{
          height: 40,
          padding: "0 18px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontFamily: FONT_MONO,
          fontSize: 12,
          color: "#71717A",
          backgroundColor: "rgba(255,255,255,0.015)",
        }}
      >
        <span>
          Showing <strong style={{ color: "#FFFFFF" }}>6</strong> of <strong style={{ color: "#FFFFFF" }}>108</strong> discrepancies
        </span>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ border: "1px solid #27272A", borderRadius: 5, padding: "2px 8px" }}>&lt;</span>
          <span style={{ color: "#FFFFFF", fontWeight: 700, minWidth: 48, textAlign: "center" }}>{pageLabel}</span>

          {/* Next page button `>` with mathematically locked cursor in spotlight mode */}
          <span
            style={{
              position: "relative",
              border: isClickingNext ? "1px solid #FFFFFF" : "1px solid #3F3F46",
              backgroundColor: isClickingNext ? "#FFFFFF" : "#18181B",
              color: isClickingNext ? "#09090B" : "#FFFFFF",
              borderRadius: 5,
              padding: "2px 8px",
              fontWeight: 700,
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              transform: `scale(${isClickingNext ? 0.9 : 1})`,
            }}
          >
            &gt;
            {showNextCursor && (
              <div
                style={{
                  position: "absolute",
                  left: "55%",
                  top: "55%",
                  zIndex: 90,
                  pointerEvents: "none",
                }}
              >
                {nextRipple > 0.01 && nextRipple < 0.99 && (
                  <div
                    style={{
                      position: "absolute",
                      left: -16,
                      top: -16,
                      width: 32,
                      height: 32,
                      borderRadius: "50%",
                      border: "1.5px solid #FFFFFF",
                      transform: `scale(${0.4 + nextRipple * 1.4})`,
                      opacity: 1 - nextRipple,
                    }}
                  />
                )}
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  style={{
                    transform: `scale(${isClickingNext ? 0.85 : 1})`,
                    transformOrigin: "2px 2px",
                    filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.8))",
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
            )}
          </span>
        </div>
      </div>
    </div>

    <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT_MONO, fontSize: 11, color: "#71717A" }}>
      <span>Cell-by-cell matrix comparative audit completed.</span>
      <span>
        Comparison Engine: <strong style={{ color: "#D4D4D8" }}>SERVEX Deterministic Engine</strong>
      </span>
    </div>
  </div>
);

export const AlysaXmlInjectionFinalScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const safeDuration = Math.max(120, durationInFrames);
  const f = (frame / safeDuration) * BASE;

  const sceneOpacity = interpolate(f, [0, 12, BASE - 16, BASE], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Timeline (BASE = 640):
  // 0..64:    /executeProcess + Starting audit + Step 1 of 2 KPIs + Section 1 in chat
  // 64..258:  CENTER SPOTLIGHT POP-OUT of Section 1 ("1. Matrix Comparative Audit")
  //           Flips pages: 1/18 (64..120) -> click `>` -> 2/18 (120..158) -> click `>` -> 4/18 (158..196) -> click `>` -> 5/18 (196..258)
  //           Then returns smoothly to its slot in the chat!
  // 258..352: Smooth scroll down to Section 2 (Anomaly & Inconsistency Detection) + STEP 2 OF 2 banner
  // 352..406: Cursor glides onto "⚡ INJECT 108 CHANGES INTO XML" and clicks (f=388..400)
  // 406..480: "↻ INJECTING INTO XML..." + "Starting precise injection of 108 modifications..."
  // 480..640: "XML Catalog Updated — 108 changes injected into WBS.XML (0 DOM errors · 100% CET Certified · 68 SKUs)." + 2×2 Deliverable Cards

  const showStep1Audit = f >= 18;

  // Spotlight enter & exit envelope (64..258)
  const spotIn = interpolate(f, [64, 82], [0, 1], { easing: easeOut, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const spotOut = interpolate(f, [240, 258], [1, 0], { easing: easeInOut, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const spotlightStrength = f >= 64 && f <= 258 ? Math.min(spotIn, spotOut) : 0;

  // Active page index (0 -> 1 -> 2 -> 3) flipped while inside the center spotlight
  const pageIdx = f >= 196 ? 3 : f >= 158 ? 2 : f >= 120 ? 1 : 0;
  const activePage = DISCREPANCY_PAGES[pageIdx];

  // Click feedback on `>` inside the spotlight
  const click1 = f >= 114 && f < 123;
  const click2 = f >= 152 && f < 161;
  const click3 = f >= 190 && f < 199;
  const isClickingNext = click1 || click2 || click3;

  const ripple1 = interpolate(f, [116, 134], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ripple2 = interpolate(f, [154, 172], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ripple3 = interpolate(f, [192, 210], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const nextRipple =
    f < 140 ? ripple1 : f < 180 ? ripple2 : ripple3;

  const injectClicked = f >= 394;
  const injectionDone = f >= 480;
  const isClickingInject = f >= 388 && f < 400;

  const auditSpring = spring({
    frame: Math.max(0, f - 18),
    fps,
    config: { damping: 22, stiffness: 150 },
  });

  const finalCardsSpring = spring({
    frame: Math.max(0, f - 480),
    fps,
    config: { damping: 20, stiffness: 140 },
  });

  // Smooth scroll through the chat report
  const scrollY = interpolate(
    f,
    [0, 42, 64, 258, 324, 396, 444, 484, 536, BASE],
    [0, 0, 180, 180, 650, 650, 770, 770, 1015, 1015],
    { easing: easeInOut, extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Cursor locked onto "⚡ INJECT 108 CHANGES INTO XML"
  const cursorApproach = interpolate(f, [342, 384], [0, 1], {
    easing: easeInOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cursorVisible = f >= 334 && f < 458;
  const cursorOffsetX = interpolate(cursorApproach, [0, 1], [110, 0]);
  const cursorOffsetY = interpolate(cursorApproach, [0, 1], [95, 0]);
  const cursorExitY = interpolate(f, [402, 440], [0, 65], {
    easing: easeOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const injectRipple = interpolate(f, [390, 418], [0, 1], {
    easing: easeOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const spinDeg = (f * 14) % 360;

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
          speed={0.07}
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

      {/* Top gradient veil */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, #060608 0%, rgba(6,6,8,0.92) 28%, rgba(6,6,8,0.48) 65%, rgba(6,6,8,0.88) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* 2. LEFT SLIM SIDEBAR */}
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

      {/* 3. MAIN SCROLLING REPORT VIEWPORT */}
      <div
        style={{
          position: "absolute",
          left: 68,
          right: 0,
          top: 0,
          bottom: 154,
          overflow: "hidden",
          zIndex: 10,
        }}
      >
        <div
          style={{
            width: 1040,
            margin: "0 auto",
            paddingTop: 34,
            paddingBottom: 120,
            transform: `translateY(${-scrollY}px)`,
            display: "flex",
            flexDirection: "column",
            gap: 24,
          }}
        >
          {/* User Command Pill: /executeProcess */}
          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <div
              style={{
                backgroundColor: "#FFFFFF",
                color: "#09090B",
                padding: "11px 22px",
                borderRadius: 18,
                fontFamily: FONT_MONO,
                fontSize: 15,
                fontWeight: 700,
              }}
            >
              /executeProcess
            </div>
          </div>

          {/* ALYSA 13:30 — Starting matrix comparative audit */}
          <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
            <AlysaAvatar />
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 6 }}>
              <span style={{ fontFamily: FONT_MONO, fontSize: 11, color: "#52525B" }}>13:30</span>
              <div style={{ fontSize: 14.5, lineHeight: 1.6, color: "#D4D4D8" }}>
                <strong style={{ color: "#FFFFFF" }}>Starting matrix comparative audit</strong> ({" "}
                <span style={{ fontFamily: FONT_MONO, fontSize: 12.5, backgroundColor: "#141418", border: "1px solid #27272A", padding: "2px 7px", borderRadius: 5, color: "#FFFFFF" }}>
                  csv_raw
                </span>{" "}
                vs{" "}
                <span style={{ fontFamily: FONT_MONO, fontSize: 12.5, backgroundColor: "#141418", border: "1px solid #27272A", padding: "2px 7px", borderRadius: 5, color: "#FFFFFF" }}>
                  csv_new_raw
                </span>{" "}
                )... Analyzing differences in catalog, base prices, options, new additions, and discontinued products.
              </div>
            </div>
          </div>

          {/* ALYSA 13:30 — Step 1 of 2 Complete */}
          {showStep1Audit && (
            <div
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 14,
                opacity: auditSpring,
                transform: `translateY(${(1 - auditSpring) * 16}px)`,
              }}
            >
              <AlysaAvatar />
              <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 20 }}>
                <span style={{ fontFamily: FONT_MONO, fontSize: 11, color: "#52525B" }}>13:30</span>

                <div style={{ display: "flex", flexDirection: "column", gap: 10, fontSize: 14.5, lineHeight: 1.58, color: "#D4D4D8" }}>
                  <div>
                    I have completed the <strong style={{ color: "#FFFFFF" }}>matrix comparative audit</strong> (Step 1 of 2).
                  </div>
                  <div>
                    I identified <strong style={{ color: "#FFFFFF" }}>108 price/cell changes</strong>,{" "}
                    <strong style={{ color: "#FFFFFF" }}>0 new products</strong>, and{" "}
                    <strong style={{ color: "#FFFFFF" }}>0 discontinued products</strong> (68 models evaluated).
                  </div>
                  <div>
                    Review the discrepancies in the report below. To transfer and inject these modifications into the original master XML tree, click the{" "}
                    <strong style={{ color: "#FFFFFF" }}>Inject Changes into XML</strong> button or type{" "}
                    <span style={{ fontFamily: FONT_MONO, color: "#FFFFFF", textDecoration: "underline" }}>/injectXML</span>.
                  </div>
                </div>

                {/* 4 KPI Cards */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
                  {[
                    { label: "PRICES / CELLS", value: "108", sub: "Modifications detected" },
                    { label: "NEW PRODUCTS", value: "+0", sub: "Catalog additions" },
                    { label: "DISCONTINUED", value: "-0", sub: "Catalog removals" },
                    { label: "MODELS EVALUATED", value: "68", sub: "Common catalog SKUs" },
                  ].map((kpi) => (
                    <div
                      key={kpi.label}
                      style={{
                        backgroundColor: "rgba(12, 12, 16, 0.94)",
                        border: "1px solid rgba(255, 255, 255, 0.11)",
                        borderRadius: 11,
                        padding: "14px 16px",
                        display: "flex",
                        flexDirection: "column",
                        gap: 5,
                      }}
                    >
                      <span style={{ fontFamily: FONT_MONO, fontSize: 10.5, letterSpacing: "0.08em", color: "#71717A" }}>
                        {kpi.label}
                      </span>
                      <span style={{ fontFamily: FONT_MONO, fontSize: 23, fontWeight: 700, color: "#FFFFFF" }}>
                        {kpi.value}
                      </span>
                      <span style={{ fontSize: 11.5, color: "#71717A" }}>{kpi.sub}</span>
                    </div>
                  ))}
                </div>

                {/* SECTION 1 IN-PLACE SLOT (dims smoothly while popped out in center spotlight!) */}
                <div style={{ opacity: 1 - spotlightStrength * 0.85, marginTop: 4 }}>
                  <MatrixDiscrepancyCard
                    pageLabel={activePage.pageLabel}
                    rows={activePage.rows}
                  />
                </div>

                {/* SECTION 2: Anomaly & Inconsistency Detection */}
                <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 12 }}>
                  <div>
                    <div style={{ fontSize: 16, fontWeight: 700, color: "#FFFFFF" }}>
                      2. Anomaly &amp; Inconsistency Detection (Heuristic Audit)
                    </div>
                    <div style={{ fontSize: 13, color: "#A1A1AA", marginTop: 3 }}>
                      Automatic identification of extreme price jumps, $0 values, empty cells, and potential typographical errors across the updated matrix.
                    </div>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ fontFamily: FONT_MONO, fontSize: 11, letterSpacing: "0.09em", color: "#A1A1AA" }}>
                      INTEGRITY &amp; COMMERCIAL HEURISTICS
                    </span>
                    <span
                      style={{
                        backgroundColor: "#FFFFFF",
                        color: "#09090B",
                        fontFamily: FONT_MONO,
                        fontSize: 11,
                        fontWeight: 700,
                        padding: "4px 12px",
                        borderRadius: 6,
                      }}
                    >
                      100% Safe Catalog
                    </span>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
                    {[
                      { label: "TOTAL INCONSISTENCIES", value: "0", sub: "Atypical cases" },
                      { label: "CRITICAL RISK", value: "0", sub: "$0 prices or drops > 40%" },
                      { label: "WARNINGS", value: "0", sub: "Increases > 100% or empty" },
                      { label: "AI ASSESSMENT", value: "Reliable", sub: "Catalog Heuristics" },
                    ].map((h) => (
                      <div
                        key={h.label}
                        style={{
                          backgroundColor: "rgba(12, 12, 16, 0.94)",
                          border: "1px solid rgba(255, 255, 255, 0.11)",
                          borderRadius: 11,
                          padding: "14px 16px",
                          display: "flex",
                          flexDirection: "column",
                          gap: 5,
                        }}
                      >
                        <span style={{ fontFamily: FONT_MONO, fontSize: 10, letterSpacing: "0.08em", color: "#71717A" }}>
                          {h.label}
                        </span>
                        <span style={{ fontFamily: FONT_MONO, fontSize: 20, fontWeight: 700, color: "#FFFFFF" }}>
                          {h.value}
                        </span>
                        <span style={{ fontSize: 11, color: "#71717A" }}>{h.sub}</span>
                      </div>
                    ))}
                  </div>

                  <div style={{ display: "flex", alignItems: "flex-start", gap: 10, paddingTop: 2 }}>
                    <span
                      style={{
                        width: 18,
                        height: 18,
                        borderRadius: "50%",
                        border: "1.5px solid #FFFFFF",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 11,
                        color: "#FFFFFF",
                        flexShrink: 0,
                        marginTop: 1,
                      }}
                    >
                      ✓
                    </span>
                    <div>
                      <div style={{ fontFamily: FONT_MONO, fontSize: 11.5, fontWeight: 700, letterSpacing: "0.08em", color: "#FFFFFF" }}>
                        CERTIFIED INTEGRITY AUDIT
                      </div>
                      <div style={{ fontSize: 12.5, color: "#A1A1AA", marginTop: 2 }}>
                        No anomalous values or commercial inconsistencies were detected. All updated prices, options, and cells comply with expected catalog margins and rules.
                      </div>
                    </div>
                  </div>

                  {/* STEP 2 OF 2: XML CATALOG INJECTION BANNER */}
                  <div
                    style={{
                      backgroundColor: "rgba(12, 12, 16, 0.96)",
                      border: "1px solid rgba(255, 255, 255, 0.14)",
                      borderRadius: 12,
                      padding: "20px 24px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 20,
                      marginTop: 4,
                    }}
                  >
                    <div style={{ display: "flex", flexDirection: "column", gap: 6, maxWidth: 620 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8, fontFamily: FONT_MONO, fontSize: 11.5, fontWeight: 700, letterSpacing: "0.08em", color: "#FFFFFF" }}>
                        <span style={{ width: 8, height: 8, borderRadius: "50%", backgroundColor: "#F59E0B", display: "inline-block" }} />
                        <span>STEP 2 OF 2: XML CATALOG INJECTION</span>
                      </div>
                      <div style={{ fontSize: 13, lineHeight: 1.5, color: "#A1A1AA" }}>
                        Audited and cross-referenced 108 commercial modifications. Click to inject these changes into the master XML file (
                        <span style={{ fontFamily: FONT_MONO, color: "#D4D4D8" }}>xml_actualizer_raw</span>) while preserving CET structure and namespaces.
                      </div>
                    </div>

                    <div style={{ position: "relative", flexShrink: 0 }}>
                      <div
                        style={{
                          height: 40,
                          padding: "0 18px",
                          borderRadius: 9,
                          backgroundColor: injectClicked ? "#3F3F46" : "#FFFFFF",
                          color: injectClicked ? "#D4D4D8" : "#09090B",
                          fontFamily: FONT_MONO,
                          fontSize: 12,
                          fontWeight: 800,
                          letterSpacing: "0.05em",
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 8,
                          transform: `scale(${isClickingInject ? 0.94 : 1})`,
                          boxShadow: isClickingInject ? "0 0 0 6px rgba(255,255,255,0.25)" : "none",
                        }}
                      >
                        {injectClicked ? (
                          <>
                            <span style={{ display: "inline-block", transform: `rotate(${spinDeg}deg)` }}>↻</span>
                            <span>{injectionDone ? "INJECTED INTO XML ✓" : "INJECTING INTO XML..."}</span>
                          </>
                        ) : (
                          <>
                            <span>⚡</span>
                            <span>INJECT 108 CHANGES INTO XML</span>
                          </>
                        )}
                      </div>

                      {cursorVisible && (
                        <div
                          style={{
                            position: "absolute",
                            left: "50%",
                            top: "50%",
                            transform: `translate(${cursorOffsetX}px, ${cursorOffsetY + cursorExitY}px)`,
                            zIndex: 80,
                            pointerEvents: "none",
                          }}
                        >
                          {injectRipple > 0.01 && injectRipple < 0.99 && (
                            <div
                              style={{
                                position: "absolute",
                                left: -18,
                                top: -18,
                                width: 36,
                                height: 36,
                                borderRadius: "50%",
                                border: "1.5px solid #FFFFFF",
                                transform: `scale(${0.4 + injectRipple * 1.4})`,
                                opacity: 1 - injectRipple,
                              }}
                            />
                          )}
                          <svg
                            width="26"
                            height="26"
                            viewBox="0 0 24 24"
                            style={{
                              transform: `scale(${isClickingInject ? 0.88 : 1})`,
                              transformOrigin: "2px 2px",
                              filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.75))",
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
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ALYSA 13:30 — Starting precise injection */}
          {injectClicked && (
            <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
              <AlysaAvatar />
              <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 6 }}>
                <span style={{ fontFamily: FONT_MONO, fontSize: 11, color: "#52525B" }}>13:30</span>
                <div style={{ fontSize: 14.5, lineHeight: 1.6, color: "#D4D4D8" }}>
                  Starting <strong style={{ color: "#FFFFFF" }}>precise injection of 108 modifications</strong> (108 price/option changes, 0 new SKUs, 0 discontinued SKUs) into the original master XML tree... Preserving 100% of the structure, namespaces, and commercial tags.
                </div>
              </div>
            </div>
          )}

          {/* ALYSA 13:30 — FINAL CERTIFIED DELIVERY BLOCK */}
          {injectionDone && (
            <div
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 14,
                opacity: finalCardsSpring,
                transform: `translateY(${(1 - finalCardsSpring) * 18}px)`,
              }}
            >
              <AlysaAvatar />
              <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 16 }}>
                <span style={{ fontFamily: FONT_MONO, fontSize: 11, color: "#52525B" }}>13:30</span>
                <div style={{ fontSize: 15.5, color: "#D4D4D8" }}>
                  <strong style={{ color: "#FFFFFF" }}>XML Catalog Updated — 108 changes</strong> injected into{" "}
                  <strong style={{ color: "#FFFFFF" }}>WBS.XML</strong> (0 DOM errors · 100% CET Certified · 68 SKUs).
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                  <div style={{ backgroundColor: "rgba(12, 12, 16, 0.95)", border: "1px solid rgba(255, 255, 255, 0.14)", borderRadius: 12, padding: "18px 20px", display: "flex", flexDirection: "column", gap: 14 }}>
                    <div>
                      <div style={{ fontSize: 15, fontWeight: 700, color: "#FFFFFF" }}>XML Catalog</div>
                      <div style={{ fontSize: 12.5, color: "#71717A", marginTop: 2 }}>CET Designer XML</div>
                    </div>
                    <div style={{ display: "flex", gap: 10 }}>
                      <span style={{ border: "1px solid rgba(255,255,255,0.18)", backgroundColor: "#141418", color: "#FFFFFF", borderRadius: 8, padding: "7px 14px", fontSize: 12.5, fontWeight: 600 }}>
                        XML &amp; Matrix Review
                      </span>
                      <span style={{ border: "1px solid rgba(255,255,255,0.18)", backgroundColor: "#141418", color: "#FFFFFF", borderRadius: 8, padding: "7px 14px", fontSize: 12.5, fontWeight: 600 }}>
                        Download .XML
                      </span>
                    </div>
                  </div>

                  <div style={{ backgroundColor: "rgba(12, 12, 16, 0.95)", border: "1px solid rgba(255, 255, 255, 0.14)", borderRadius: 12, padding: "18px 20px", display: "flex", flexDirection: "column", gap: 14 }}>
                    <div>
                      <div style={{ fontSize: 15, fontWeight: 700, color: "#FFFFFF" }}>Price Matrix</div>
                      <div style={{ fontSize: 12.5, color: "#71717A", marginTop: 2 }}>Updated Excel workbook</div>
                    </div>
                    <div>
                      <span style={{ display: "inline-block", border: "1px solid rgba(255,255,255,0.18)", backgroundColor: "#141418", color: "#FFFFFF", borderRadius: 8, padding: "7px 14px", fontSize: 12.5, fontWeight: 600 }}>
                        Download .XLSX
                      </span>
                    </div>
                  </div>

                  <div style={{ backgroundColor: "rgba(12, 12, 16, 0.95)", border: "1px solid rgba(255, 255, 255, 0.14)", borderRadius: 12, padding: "18px 20px", display: "flex", flexDirection: "column", gap: 14 }}>
                    <div>
                      <div style={{ fontSize: 15, fontWeight: 700, color: "#FFFFFF" }}>Audit Discrepancies</div>
                      <div style={{ fontSize: 12.5, color: "#71717A", marginTop: 2 }}>Cell-by-cell diff log</div>
                    </div>
                    <div>
                      <span style={{ display: "inline-block", border: "1px solid rgba(255,255,255,0.18)", backgroundColor: "#141418", color: "#FFFFFF", borderRadius: 8, padding: "7px 14px", fontSize: 12.5, fontWeight: 600 }}>
                        Export Discrepancies (.csv)
                      </span>
                    </div>
                  </div>

                  <div style={{ backgroundColor: "rgba(12, 12, 16, 0.95)", border: "1px solid rgba(255, 255, 255, 0.14)", borderRadius: 12, padding: "18px 20px", display: "flex", flexDirection: "column", gap: 14 }}>
                    <div>
                      <div style={{ fontSize: 15, fontWeight: 700, color: "#FFFFFF" }}>Client Audit Report</div>
                      <div style={{ fontSize: 12.5, color: "#71717A", marginTop: 2 }}>Executive audit PDF</div>
                    </div>
                    <div>
                      <span style={{ display: "inline-block", border: "1px solid rgba(255,255,255,0.18)", backgroundColor: "#141418", color: "#FFFFFF", borderRadius: 8, padding: "7px 14px", fontSize: 12.5, fontWeight: 600 }}>
                        Download Audit .PDF
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ================================================================= */}
      {/* CENTER SPOTLIGHT POP-OUT: Section 1 (Matrix Comparative Audit)    */}
      {/* Pops out to center, flips pages 1/18 -> 2/18 -> 4/18 -> 5/18,     */}
      {/* and smoothly returns to its place inside the chat!                */}
      {/* ================================================================= */}
      {spotlightStrength > 0.01 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: `rgba(4, 4, 6, ${spotlightStrength * 0.84})`,
            backdropFilter: `blur(${spotlightStrength * 8}px)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 60,
          }}
        >
          <div
            style={{
              width: 1180,
              backgroundColor: "#0B0B0F",
              border: "1px solid rgba(255, 255, 255, 0.24)",
              borderRadius: 18,
              padding: "28px 32px",
              boxShadow: "0 40px 120px rgba(0, 0, 0, 0.9)",
              opacity: spotlightStrength,
              transform: `scale(${interpolate(spotlightStrength, [0, 1], [0.88, 1.04])})`,
            }}
          >
            <MatrixDiscrepancyCard
              pageLabel={activePage.pageLabel}
              rows={activePage.rows}
              isSpotlight
              isClickingNext={isClickingNext}
              showNextCursor={f >= 82 && f <= 238}
              nextRipple={nextRipple}
            />
          </div>
        </div>
      )}

      {/* 4. DOCKED BOTTOM INPUT BAR */}
      <div
        style={{
          position: "absolute",
          left: "calc(50% + 34px)",
          bottom: 42,
          width: 1040,
          height: 98,
          transform: "translateX(-50%)",
          backgroundColor: "rgba(12, 12, 15, 0.95)",
          border: "1px solid rgba(255, 255, 255, 0.16)",
          borderRadius: 18,
          padding: "15px 18px 13px",
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          zIndex: 25,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 15, color: "#52525B" }}>
          <SparklesIcon color="#A1A1AA" size={16} />
          <span>Enter price changes, query catalog products or features, or type &apos;/&apos; for commands...</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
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
              padding: "0 15px",
              borderRadius: 9,
              backgroundColor: "rgba(255,255,255,0.1)",
              color: "#71717A",
              display: "inline-flex",
              alignItems: "center",
              gap: 7,
              fontSize: 13,
              fontWeight: 600,
            }}
          >
            <span>Send</span>
            <span>▷</span>
          </div>
        </div>
      </div>

      {/* Footer Copyright */}
      <div
        style={{
          position: "absolute",
          left: 68,
          right: 0,
          bottom: 14,
          textAlign: "center",
          fontSize: 11,
          color: "#52525B",
          zIndex: 25,
        }}
      >
        © 2026 GLYNNE S.A.S. All rights reserved. Creators and developers of Alysa and its underlying processes.
      </div>
    </AbsoluteFill>
  );
};
