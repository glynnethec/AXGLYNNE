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

const BASE = 500;
const easeOut = Easing.bezier(0.22, 1, 0.36, 1);
const easeInOut = Easing.bezier(0.45, 0, 0.2, 1);
const FONT_SANS =
  'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
const FONT_MONO =
  '"SFMono-Regular", ui-monospace, Menlo, Monaco, Consolas, monospace';

const MCP_SUBPROCESSES = [
  {
    name: "Memory Buffer Inspection",
    tag: "STORAGE_L1",
    ms: "14ms",
    start: 146,
    done: 156,
  },
  {
    name: "CET Hierarchy & Namespaces Validation",
    tag: "DOM_PARSER",
    ms: "36ms",
    start: 156,
    done: 168,
  },
  {
    name: "In-Memory SKU & Base Price Indexing",
    tag: "SKU_INDEXER",
    ms: "112ms",
    start: 168,
    done: 180,
  },
  {
    name: "Feature Matrix Classification",
    tag: "FEATURE_MAP",
    ms: "82ms",
    start: 180,
    done: 192,
  },
  {
    name: "Options & Surcharges Extraction <OptionPrice>",
    tag: "OPTION_PRICE",
    ms: "145ms",
    start: 192,
    done: 204,
  },
  {
    name: "SKU-Feature-Option Relational Graph Construction",
    tag: "GRAPH_SYNTH",
    ms: "68ms",
    start: 204,
    done: 214,
  },
  {
    name: "100% CET In-Memory Integrity Certification",
    tag: "VALIDATOR",
    ms: "22ms",
    start: 214,
    done: 224,
  },
];

const FINDER_XML_FILES = [
  "DWD.XML",
  "DWG.XML",
  "DWS.XML",
  "DWT.XML",
  "DWW.XML",
  "DWX.XML",
];

const EXPORT_TABLE_ROWS = [
  {
    idx: 1,
    sku: "1131",
    price: "$5109",
    weight: "N/A",
    cat: "aoCasegoods",
    name: 'Work Desk, Laminate Top, 60"W x 30"D x 30"H',
  },
  {
    idx: 2,
    sku: "HFDL8430230",
    price: "$9249",
    weight: "N/A",
    cat: "aoCasegoods",
    name: 'Mobile Demo Workstation, 3 Drawer Cabinet on Left Side & Hinge Right Door Cabinet, 84"W...',
  },
  {
    idx: 3,
    sku: "HFDL8430236",
    price: "$9894",
    weight: "N/A",
    cat: "aoCasegoods",
    name: 'Mobile Demo Workstation, 3 Drawer Cabinet on Left Side & Hinge Right Door Cabinet, 84"W...',
  },
  {
    idx: 4,
    sku: "HFDL8430430",
    price: "$9360",
    weight: "N/A",
    cat: "aoCasegoods",
    name: 'Mobile Demo Workstation, 3 Drawer Cabinet on Left Side & Hinge Right Door Cabinet, 84"W...',
  },
  {
    idx: 5,
    sku: "HFDL8430436",
    price: "$10.005",
    weight: "N/A",
    cat: "aoCasegoods",
    name: 'Mobile Demo Workstation, 3 Drawer Cabinet on Left Side & Hinge Right Door Cabinet, 84"W...',
  },
  {
    idx: 6,
    sku: "HFDL8430530",
    price: "$10.247",
    weight: "N/A",
    cat: "aoCasegoods",
    name: 'Mobile Demo Workstation, 3 Drawer Cabinet on Left Side & Hinge Right Door Cabinet, 84"W...',
  },
  {
    idx: 7,
    sku: "HFDL8430536",
    price: "$10.892",
    weight: "N/A",
    cat: "aoCasegoods",
    name: 'Mobile Demo Workstation, 3 Drawer Cabinet on Left Side & Hinge Right Door Cabinet, 84"W...',
  },
  {
    idx: 8,
    sku: "HFDL8430630",
    price: "$11.252",
    weight: "N/A",
    cat: "aoCasegoods",
    name: 'Mobile Demo Workstation, 3 Drawer Cabinet on Left Side & Hinge Right Door Cabinet, 84"W...',
  },
  {
    idx: 9,
    sku: "HFDL8430636",
    price: "$11.897",
    weight: "N/A",
    cat: "aoCasegoods",
    name: 'Mobile Demo Workstation, 3 Drawer Cabinet on Left Side & Hinge Right Door Cabinet, 84"W...',
  },
  {
    idx: 10,
    sku: "HFDL8430730",
    price: "$8716",
    weight: "N/A",
    cat: "aoCasegoods",
    name: 'Mobile Demo Workstation, 3 Drawer Cabinet on Left Side & Hinge Right Door Cabinet, 84"W...',
  },
  {
    idx: 11,
    sku: "HFDL8430736",
    price: "$9361",
    weight: "N/A",
    cat: "aoCasegoods",
    name: 'Mobile Demo Workstation, 3 Drawer Cabinet on Left Side & Hinge Right Door Cabinet, 84"W...',
  },
  {
    idx: 12,
    sku: "HFDL8430L30",
    price: "$8913",
    weight: "N/A",
    cat: "aoCasegoods",
    name: 'Mobile Demo Workstation, 3 Drawer Cabinet on Left Side & Hinge Right Door Cabinet, 84"W...',
  },
  {
    idx: 13,
    sku: "HFDL8430L36",
    price: "$9558",
    weight: "N/A",
    cat: "aoCasegoods",
    name: 'Mobile Demo Workstation, 3 Drawer Cabinet on Left Side & Hinge Right Door Cabinet, 84"W...',
  },
  {
    idx: 14,
    sku: "HFDL8436230",
    price: "$10.507",
    weight: "N/A",
    cat: "aoCasegoods",
    name: 'Mobile Demo Workstation, 3 Drawer Cabinet on Left Side & Hinge Right Door Cabinet, 84"W...',
  },
  {
    idx: 15,
    sku: "HFDL8436236",
    price: "$11.152",
    weight: "N/A",
    cat: "aoCasegoods",
    name: 'Mobile Demo Workstation, 3 Drawer Cabinet on Left Side & Hinge Right Door Cabinet, 84"W...',
  },
];

/** Exact hollow-outline ALYSA wordmark from the live chat landing screen */
const AlysaOutlineWordmark: React.FC<{ width?: number }> = ({ width = 285 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={width}
    height={width * (393 / 982)}
    viewBox="0 0 982 393"
    preserveAspectRatio="xMidYMid meet"
  >
    <g
      transform="translate(0,393) scale(0.1,-0.1)"
      fill="none"
      stroke="rgba(255,255,255,0.72)"
      strokeWidth="22"
      strokeLinejoin="round"
    >
      <path d="M2563 2683 c3 -1250 0 -1190 69 -1331 133 -269 414 -412 816 -412 l82 0 0 214 0 213 -66 7 c-108 11 -189 43 -249 98 -61 55 -90 116 -105 215 -6 41 -10 473 -10 1096 l0 1027 -270 0 -271 0 4 -1127z" />
      <path d="M970 2910 c-353 -37 -649 -264 -784 -604 -80 -200 -87 -496 -17 -713 84 -258 276 -474 523 -587 109 -50 188 -67 333 -73 154 -6 254 9 370 58 85 35 215 127 269 191 l35 41 3 -124 3 -124 243 -3 242 -2 0 955 0 955 -242 -2 -243 -3 -5 -118 -5 -118 -48 55 c-143 167 -391 245 -677 216z m333 -449 c107 -28 152 -54 232 -135 69 -70 103 -126 140 -231 27 -77 26 -249 -2 -340 -97 -310 -446 -461 -740 -319 -126 60 -218 171 -269 324 -29 85 -26 273 4 362 43 124 153 252 265 310 95 48 247 60 370 29z" />
      <path d="M6400 2915 c-8 -2 -49 -9 -90 -15 -273 -45 -474 -206 -525 -421 -19 -81 -19 -204 0 -292 31 -146 121 -253 282 -334 104 -53 140 -64 461 -142 219 -54 300 -89 327 -141 86 -166 -224 -279 -490 -179 -68 25 -161 109 -195 173 -13 25 -28 46 -34 46 -9 0 -434 -168 -445 -176 -2 -2 16 -38 40 -81 52 -93 195 -241 281 -291 148 -87 271 -123 489 -144 338 -32 655 89 798 303 62 92 83 172 83 304 1 168 -38 265 -142 358 -109 98 -239 154 -523 227 -352 90 -417 125 -417 228 0 38 5 50 38 82 53 53 129 74 239 67 136 -8 230 -68 285 -182 12 -25 25 -45 28 -45 12 0 420 168 429 176 17 15 -103 196 -174 263 -151 143 -328 207 -595 216 -74 2 -142 2 -150 0z" />
      <path d="M8330 2895 c-172 -37 -314 -112 -446 -237 -218 -208 -317 -441 -315 -739 2 -283 99 -511 305 -714 188 -184 419 -275 701 -275 217 0 382 63 529 201 l81 77 0 -117 0 -116 255 0 255 0 0 950 0 950 -255 0 -255 0 0 -123 c0 -67 -1 -122 -2 -122 -2 0 -35 33 -75 73 -82 83 -170 137 -286 175 -68 22 -98 25 -252 28 -123 2 -194 -1 -240 -11z m444 -430 c192 -36 351 -189 402 -386 24 -91 22 -236 -5 -319 -57 -181 -205 -323 -377 -363 -75 -18 -193 -21 -264 -7 -75 14 -188 71 -249 126 -64 57 -128 164 -153 252 -26 94 -25 239 3 328 44 143 146 267 273 329 113 56 226 68 370 40z" />
      <path d="M3490 2868 c0 -16 164 -406 205 -488 47 -93 111 -160 194 -204 62 -32 479 -161 489 -151 8 7 -200 622 -230 680 -37 72 -70 110 -123 138 -37 21 -56 22 -287 25 -137 2 -248 2 -248 0z" />
      <path d="M5147 2855 c-47 -16 -81 -47 -113 -101 -20 -33 -369 -1022 -430 -1216 -10 -32 -20 -58 -24 -58 -3 0 -30 53 -58 118 -94 210 -145 259 -342 321 -153 49 -329 96 -335 89 -3 -2 7 -29 21 -59 29 -59 58 -120 222 -469 60 -129 130 -278 155 -330 24 -52 50 -112 57 -134 26 -81 -16 -194 -99 -267 -97 -86 -241 -129 -431 -129 l-110 0 0 -250 0 -250 146 0 c81 0 193 7 251 16 336 49 602 223 741 484 22 41 175 435 340 875 165 440 346 922 402 1070 56 149 105 278 107 288 5 16 -10 17 -228 17 -172 -1 -244 -5 -272 -15z" />
    </g>
  </svg>
);

/** Top-left "A" pixel mark matching the live Alysa sidebar */
const AlysaSidebarLogo: React.FC = () => (
  <div
    style={{
      width: 34,
      height: 34,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      position: "relative",
    }}
  >
    <span
      style={{
        fontSize: 28,
        fontWeight: 900,
        color: "#FFFFFF",
        letterSpacing: "-0.06em",
        lineHeight: 1,
      }}
    >
      A
    </span>
    <span
      style={{
        position: "absolute",
        right: 2,
        top: 5,
        width: 5,
        height: 5,
        backgroundColor: "#FFFFFF",
      }}
    />
    <span
      style={{
        position: "absolute",
        right: -3,
        top: 10,
        width: 4,
        height: 4,
        backgroundColor: "#D4D4D8",
      }}
    />
    <span
      style={{
        position: "absolute",
        right: 3,
        top: 15,
        width: 3,
        height: 3,
        backgroundColor: "#A1A1AA",
      }}
    />
  </div>
);

/** Small muted "A·" avatar icon next to ALYSA replies */
const AlysaAvatar: React.FC = () => (
  <div
    style={{
      width: 28,
      height: 28,
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      color: "#52525B",
      fontSize: 18,
      fontWeight: 900,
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
        top: 4,
        width: 4,
        height: 4,
        backgroundColor: "#71717A",
      }}
    />
  </div>
);

const SparklesIcon: React.FC<{ color?: string; size?: number }> = ({
  color = "#A1A1AA",
  size = 18,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z" />
    <path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z" />
  </svg>
);

const MacCursor: React.FC<{ x: number; y: number; clicking?: boolean }> = ({
  x,
  y,
  clicking = false,
}) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      transform: `scale(${clicking ? 0.88 : 1})`,
      transformOrigin: "2px 2px",
      pointerEvents: "none",
      zIndex: 90,
      filter: "drop-shadow(0 3px 6px rgba(0,0,0,0.65))",
    }}
  >
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path
        d="M4 2L4 19L8.5 14.5L12 21L14.5 19.7L11 13.2L17 13.2L4 2Z"
        fill="#111111"
        stroke="#FFFFFF"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  </div>
);

export const ServexAutoPipelineScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const safeDuration = Math.max(120, durationInFrames);
  const f = (frame / safeDuration) * BASE;

  const sceneOpacity = interpolate(f, [0, 10, BASE - 12, BASE], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // =========================================================================
  // TIMELINE MAPPING (Exact 1:1 with Grabacion 4.26.06 p. m.)
  // 0..48:    Landing screen ("alysa"), cursor moves to paperclip & clicks
  // 48..122:  macOS Finder open-file dialog ("DWI XML"), selects DWD.XML & clicks Abrir
  // 122..232: Top-right DWD.XML pill + white upload card (0->100%) + 7-step MCP pipeline
  // 232..360: Scroll down through Sample Product Structural Audit + EXPORT DATA CLIENT (99 items)
  // 360..500: Scroll to Price List upload section ("CET Pricebook Compiler & Matcher")
  // =========================================================================

  const showLanding = f < 122;
  const finderOpen = f >= 48 && f < 122;
  const finderSpring = spring({
    frame: Math.max(0, f - 48),
    fps,
    config: { damping: 22, stiffness: 190 },
  });
  const dwdSelected = f >= 84;
  const xmlAttached = f >= 122;

  // Upload card progress (80% -> 100%)
  const uploadPct = Math.round(
    interpolate(f, [122, 148], [15, 100], {
      easing: easeOut,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  // Pipeline block appears right at f=138
  const pipelineOpacity = interpolate(f, [136, 146], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pipelineDone = f >= 224;
  const completedSteps = MCP_SUBPROCESSES.filter((s) => f >= s.done).length;
  const currentStepNum = Math.min(7, completedSteps + 1);

  // Smooth scroll down after pipeline completes (f=232..410)
  // First reveals Sample Product + Export Data Client table, then reveals CET Pricebook Compiler & Matcher
  const scrollY = interpolate(
    f,
    [0, 232, 315, 345, 425, 500],
    [0, 0, 860, 860, 1790, 1790],
    {
      easing: easeInOut,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  // Pricebook Compiler card loads cleanly right after scroll arrives
  const compilerReady = f >= 398;
  const compilerFade = interpolate(f, [398, 412], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Cursor path across the entire scene
  let cursorX = 12;
  let cursorY = 128;
  let isClicking = false;

  if (f < 48) {
    // Move to paperclip icon at bottom-left of centered landing composer
    const p = interpolate(f, [6, 36], [0, 1], {
      easing: easeInOut,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    cursorX = interpolate(p, [0, 1], [12, 611]);
    cursorY = interpolate(p, [0, 1], [128, 612]);
    isClicking = f >= 40 && f < 47;
  } else if (f < 122) {
    // In Finder modal: move to DWD.XML (312, 608), click, then move to Abrir (1792, 756), click
    if (f < 92) {
      const p = interpolate(f, [56, 80], [0, 1], {
        easing: easeInOut,
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      cursorX = interpolate(p, [0, 1], [611, 312]);
      cursorY = interpolate(p, [0, 1], [612, 608]);
      isClicking = f >= 82 && f < 89;
    } else {
      const p = interpolate(f, [92, 114], [0, 1], {
        easing: easeInOut,
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      cursorX = interpolate(p, [0, 1], [312, 1792]);
      cursorY = interpolate(p, [0, 1], [608, 756]);
      isClicking = f >= 115 && f < 121;
    }
  } else if (f < 250) {
    // Rest inside pipeline area matching frame_006/007
    const p = interpolate(f, [122, 150], [0, 1], {
      easing: easeOut,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    cursorX = interpolate(p, [0, 1], [1792, 1308]);
    cursorY = interpolate(p, [0, 1], [756, 540]);
  } else {
    // Move slightly right/down like frame_011..017
    const p = interpolate(f, [250, 380], [0, 1], {
      easing: easeInOut,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    cursorX = interpolate(p, [0, 1], [1308, 1652]);
    cursorY = interpolate(p, [0, 1], [540, 882]);
  }

  const paperclipHovered = f >= 34 && f < 48;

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
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          opacity: 0.36,
        }}
      >
        <Topography
          lightMode={false}
          color="#71717A"
          lineCount={18}
          lineWidth={0.95}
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
          opacity={0.58}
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
            "linear-gradient(180deg, #060608 0%, rgba(6,6,8,0.92) 32%, rgba(6,6,8,0.45) 66%, rgba(6,6,8,0.84) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* 2. LEFT SLIM SIDEBAR (Exact Alysa app sidebar) */}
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
          padding: "18px 0 24px",
          zIndex: 30,
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 28,
          }}
        >
          <AlysaSidebarLogo />

          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#52525B"
            strokeWidth="1.6"
          >
            <rect x="3" y="3" width="18" height="18" rx="3" />
            <line x1="9" y1="3" x2="9" y2="21" />
            <polyline points="14 9 17 12 14 15" />
          </svg>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 26,
              marginTop: 14,
            }}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#52525B"
              strokeWidth="1.6"
            >
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
            </svg>
            <SparklesIcon color="#FFFFFF" size={20} />
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#52525B"
              strokeWidth="1.6"
            >
              <rect x="3" y="3" width="7" height="7" rx="1" />
              <rect x="14" y="3" width="7" height="7" rx="1" />
              <rect x="3" y="14" width="7" height="7" rx="1" />
              <rect x="14" y="14" width="7" height="7" rx="1" />
            </svg>
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#52525B"
              strokeWidth="1.6"
            >
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
              <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
              <line x1="12" y1="22.08" x2="12" y2="12" />
            </svg>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 24,
          }}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#52525B"
            strokeWidth="1.6"
          >
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
          </svg>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#52525B"
            strokeWidth="1.6"
          >
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
        </div>
      </aside>

      {/* Top-Right Active XML Pill (● DWD.XML) */}
      {xmlAttached && (
        <div
          style={{
            position: "absolute",
            top: 18,
            right: 22,
            height: 28,
            padding: "0 12px",
            borderRadius: 999,
            backgroundColor: "rgba(18, 18, 22, 0.92)",
            border: "1px solid rgba(255,255,255,0.12)",
            display: "flex",
            alignItems: "center",
            gap: 8,
            zIndex: 45,
          }}
        >
          <span
            style={{
              width: 7,
              height: 7,
              borderRadius: "50%",
              backgroundColor: "#22C55E",
            }}
          />
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 11.5,
              fontWeight: 600,
              color: "#E4E4E7",
            }}
          >
            DWD.XML
          </span>
        </div>
      )}

      {/* =================================================================== */}
      {/* 3A. LANDING VIEW ("alysa" + centered composer + 4 quick pills)      */}
      {/* =================================================================== */}
      {showLanding && (
        <AbsoluteFill
          style={{
            left: 68,
            justifyContent: "center",
            alignItems: "center",
            zIndex: 12,
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              width: 840,
              marginTop: -24,
            }}
          >
            <AlysaOutlineWordmark width={275} />
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: 11.5,
                letterSpacing: "0.26em",
                color: "#A1A1AA",
                marginTop: 12,
                marginBottom: 42,
              }}
            >
              AI AUTONOMOUS LOGIC &amp; YIELD SYSTEM ARCHITECT
            </div>

            {/* Centered Prompt Composer */}
            <div
              style={{
                width: "100%",
                height: 116,
                backgroundColor: "rgba(15, 15, 19, 0.9)",
                border: "1px solid rgba(255, 255, 255, 0.14)",
                borderRadius: 16,
                padding: "18px 20px 14px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                boxSizing: "border-box",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <SparklesIcon color="#A1A1AA" size={18} />
                <span style={{ fontSize: 15, color: "#71717A" }}>
                  Enter price changes, query catalog products or features, or
                  type &apos;/&apos; for commands...
                </span>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <div
                    style={{
                      width: 30,
                      height: 30,
                      borderRadius: 8,
                      backgroundColor: paperclipHovered
                        ? "rgba(255,255,255,0.12)"
                        : "transparent",
                      border: paperclipHovered
                        ? "1px solid rgba(255,255,255,0.35)"
                        : "1px solid transparent",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke={paperclipHovered ? "#FFFFFF" : "#71717A"}
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />
                    </svg>
                  </div>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#71717A"
                    strokeWidth="1.8"
                  >
                    <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
                    <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                  </svg>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#71717A"
                    strokeWidth="1.8"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                    <line x1="12" y1="17" x2="12.01" y2="17" />
                  </svg>
                </div>

                <div
                  style={{
                    height: 36,
                    padding: "0 18px",
                    borderRadius: 10,
                    backgroundColor: "#1F1F24",
                    border: "1px solid rgba(255,255,255,0.08)",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    fontSize: 13.5,
                    fontWeight: 500,
                    color: "#71717A",
                  }}
                >
                  <span>Send</span>
                  <span style={{ fontSize: 11 }}>▷</span>
                </div>
              </div>
            </div>

            {/* 4 Quick Action Pills */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                marginTop: 18,
              }}
            >
              {[
                "Export Data Client (Live Editor)",
                "Complete Update Flow",
                "Audit & XML Injection",
                "Session Status",
              ].map((pill) => (
                <div
                  key={pill}
                  style={{
                    height: 36,
                    padding: "0 16px",
                    borderRadius: 10,
                    backgroundColor: "rgba(15, 15, 19, 0.86)",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    fontSize: 12.5,
                    color: "#D4D4D8",
                    fontWeight: 500,
                  }}
                >
                  <span
                    style={{
                      width: 12,
                      height: 12,
                      borderRadius: 3,
                      border: "1px solid #71717A",
                      display: "inline-block",
                    }}
                  />
                  <span>{pill}</span>
                </div>
              ))}
            </div>

            <div
              style={{
                fontSize: 11,
                color: "#52525B",
                marginTop: 22,
              }}
            >
              © 2026 GLYNNE S.A.S. All rights reserved. Creators and developers
              of Alysa and its underlying processes.
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* =================================================================== */}
      {/* 3B. macOS FINDER MODAL SELECTING DWD.XML (f = 48..122)              */}
      {/* =================================================================== */}
      {finderOpen && (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: "rgba(0,0,0,0.42)",
            zIndex: 50,
          }}
        >
          <div
            style={{
              width: 1790,
              height: 495,
              borderRadius: 14,
              backgroundColor: "#232428",
              border: "1px solid rgba(255,255,255,0.16)",
              boxShadow: "0 36px 90px rgba(0,0,0,0.75)",
              display: "flex",
              overflow: "hidden",
              transform: `scale(${interpolate(finderSpring, [0, 1], [0.96, 1])})`,
              opacity: finderSpring,
            }}
          >
            {/* Finder Left Sidebar */}
            <div
              style={{
                width: 185,
                backgroundColor: "#1B1C20",
                borderRight: "1px solid rgba(255,255,255,0.08)",
                padding: "16px 14px",
                display: "flex",
                flexDirection: "column",
                gap: 16,
                fontSize: 13,
                color: "#D4D4D8",
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <div>◷ Recientes</div>
                <div>🗂 Compartido</div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                <div style={{ fontSize: 11, color: "#71717A", fontWeight: 600 }}>
                  Favoritos
                </div>
                <div>⌘ Aplicaciones</div>
                <div>▭ Escritorio</div>
                <div>📄 Documentos</div>
                <div>⬇ Descargas</div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                <div style={{ fontSize: 11, color: "#71717A", fontWeight: 600 }}>
                  Ubicaciones
                </div>
                <div>☁ iCloud Drive</div>
                <div>🏠 glynne</div>
                <div>💻 Macintosh HD</div>
                <div>⏏ Google Ch...</div>
                <div>⏏ Antigravity</div>
              </div>
            </div>

            {/* Finder Main Area */}
            <div
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              {/* Top Toolbar */}
              <div
                style={{
                  height: 48,
                  padding: "0 18px",
                  borderBottom: "1px solid rgba(255,255,255,0.08)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div
                    style={{
                      padding: "4px 10px",
                      borderRadius: 6,
                      backgroundColor: "#2E3036",
                      fontSize: 13,
                      color: "#A1A1AA",
                    }}
                  >
                    ‹ &nbsp; ›
                  </div>
                  <div
                    style={{
                      padding: "4px 10px",
                      borderRadius: 6,
                      backgroundColor: "#2E3036",
                      fontSize: 12,
                      color: "#E4E4E7",
                    }}
                  >
                    ⊞ ⌄
                  </div>
                  <div
                    style={{
                      padding: "4px 10px",
                      borderRadius: 6,
                      backgroundColor: "#2E3036",
                      fontSize: 12,
                      color: "#E4E4E7",
                    }}
                  >
                    ☰ ⌄
                  </div>
                </div>

                <div
                  style={{
                    width: 245,
                    height: 28,
                    borderRadius: 6,
                    backgroundColor: "#2E3036",
                    border: "1px solid rgba(255,255,255,0.08)",
                    padding: "0 10px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    fontSize: 13,
                    color: "#E4E4E7",
                  }}
                >
                  <span>📁 DWI XML</span>
                  <span style={{ color: "#A1A1AA" }}>⌄</span>
                </div>

                <div
                  style={{
                    width: 215,
                    height: 28,
                    borderRadius: 6,
                    backgroundColor: "#2E3036",
                    padding: "0 10px",
                    display: "flex",
                    alignItems: "center",
                    fontSize: 12.5,
                    color: "#71717A",
                  }}
                >
                  🔍 Buscar
                </div>
              </div>

              {/* Files Grid */}
              <div
                style={{
                  flex: 1,
                  padding: "14px 28px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 18,
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: 13,
                      fontWeight: 600,
                      color: "#A1A1AA",
                      marginBottom: 10,
                    }}
                  >
                    Últimos 7 días
                  </div>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      width: 110,
                    }}
                  >
                    <div
                      style={{
                        width: 48,
                        height: 62,
                        backgroundColor: "#FAFAFA",
                        borderRadius: 4,
                        border: "1px solid #D4D4D8",
                      }}
                    />
                    <div
                      style={{
                        fontSize: 11.5,
                        color: "#D4D4D8",
                        textAlign: "center",
                        marginTop: 6,
                        lineHeight: 1.2,
                      }}
                    >
                      Diversified Spaces...027).csv
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: 12,
                  }}
                >
                  <div
                    style={{
                      fontSize: 13,
                      fontWeight: 600,
                      color: "#A1A1AA",
                      marginBottom: 12,
                    }}
                  >
                    Últimos 30 días
                  </div>
                  <div style={{ display: "flex", gap: 46 }}>
                    {FINDER_XML_FILES.map((fileName) => {
                      const selected = dwdSelected && fileName === "DWD.XML";
                      return (
                        <div
                          key={fileName}
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            width: 82,
                          }}
                        >
                          <div
                            style={{
                              width: 58,
                              height: 70,
                              borderRadius: 6,
                              backgroundColor: selected
                                ? "rgba(255,255,255,0.14)"
                                : "transparent",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            <div
                              style={{
                                width: 46,
                                height: 60,
                                backgroundColor: "#F4F4F5",
                                borderRadius: 4,
                                padding: 6,
                                boxSizing: "border-box",
                                display: "flex",
                                flexDirection: "column",
                                gap: 3,
                              }}
                            >
                              {Array.from({ length: 8 }).map((_, idx) => (
                                <div
                                  key={idx}
                                  style={{
                                    height: 2,
                                    width: idx % 2 === 0 ? "90%" : "68%",
                                    backgroundColor: "#A1A1AA",
                                  }}
                                />
                              ))}
                            </div>
                          </div>
                          <div
                            style={{
                              marginTop: 6,
                              fontSize: 12,
                              fontWeight: selected ? 600 : 400,
                              color: "#FFFFFF",
                              backgroundColor: selected
                                ? "#0A84FF"
                                : "transparent",
                              padding: "2px 8px",
                              borderRadius: 4,
                            }}
                          >
                            {fileName}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Bottom Finder Footer */}
              <div
                style={{
                  height: 52,
                  padding: "0 20px",
                  borderTop: "1px solid rgba(255,255,255,0.08)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div
                  style={{
                    padding: "5px 14px",
                    borderRadius: 999,
                    backgroundColor: "#3A3B40",
                    fontSize: 13,
                    color: "#E4E4E7",
                  }}
                >
                  Mostrar opciones
                </div>
                <div style={{ display: "flex", gap: 10 }}>
                  <div
                    style={{
                      padding: "5px 18px",
                      borderRadius: 999,
                      backgroundColor: "#3A3B40",
                      fontSize: 13,
                      color: "#E4E4E7",
                    }}
                  >
                    Cancelar
                  </div>
                  <div
                    style={{
                      padding: "5px 22px",
                      borderRadius: 999,
                      backgroundColor: dwdSelected ? "#0A84FF" : "#2D2E33",
                      fontSize: 13,
                      fontWeight: 600,
                      color: dwdSelected ? "#FFFFFF" : "#71717A",
                    }}
                  >
                    Abrir
                  </div>
                </div>
              </div>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* =================================================================== */}
      {/* 4. MAIN SCROLLING PIPELINE + AUDIT + EXPORT TABLE + COMPILER VIEW   */}
      {/* =================================================================== */}
      {xmlAttached && (
        <div
          style={{
            position: "absolute",
            left: 68,
            right: 0,
            top: 0,
            bottom: 146,
            overflow: "hidden",
            zIndex: 10,
          }}
        >
          <div
            style={{
              width: 1080,
              margin: "0 auto",
              paddingTop: 26,
              transform: `translateY(${-scrollY}px)`,
              display: "flex",
              flexDirection: "column",
              gap: 26,
            }}
          >
            {/* BLOCK A: WHITE FILE UPLOAD CARD (Top Right) */}
            <div style={{ display: "flex", justifyContent: "flex-end" }}>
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
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    marginBottom: 14,
                  }}
                >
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
                      fontSize: 10.5,
                      fontWeight: 700,
                      color: "#18181B",
                    }}
                  >
                    XML
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: 12.5,
                        color: "#52525B",
                        marginBottom: 2,
                      }}
                    >
                      XML file attached for ingestion:
                    </div>
                    <div
                      style={{ display: "flex", alignItems: "center", gap: 8 }}
                    >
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
                        DWD.XML
                      </span>
                      <span
                        style={{
                          fontFamily: FONT_MONO,
                          fontSize: 12,
                          color: "#71717A",
                        }}
                      >
                        (459.6 KB)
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
                  <span>
                    {uploadPct === 100
                      ? "✓ File uploaded and ingested"
                      : "↻ Uploading and ingesting in memory..."}
                  </span>
                  <span style={{ fontFamily: FONT_MONO }}>{uploadPct}%</span>
                </div>
              </div>
            </div>

            {/* BLOCK B: IN-MEMORY DESTRUCTURING & ANALYSIS PIPELINE */}
            <div
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 16,
                opacity: pipelineOpacity,
              }}
            >
              <AlysaAvatar />
              <div
                style={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 11.5,
                    color: "#52525B",
                  }}
                >
                  16:26
                </span>
                <div
                  style={{ fontSize: 17, fontWeight: 700, color: "#FFFFFF" }}
                >
                  Catalog saved successfully in Supabase Storage.
                </div>
                <div
                  style={{
                    fontSize: 15.5,
                    color: "#A1A1AA",
                    lineHeight: 1.5,
                    marginBottom: 6,
                  }}
                >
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
                    DWD.XML
                  </span>{" "}
                  has been backed up in the secure bucket. Starting in-memory
                  destructuring and analysis of its products, prices, and
                  features...
                </div>

                {/* Pipeline Card */}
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
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <span
                      style={{
                        fontSize: 16,
                        fontWeight: 700,
                        color: "#FFFFFF",
                      }}
                    >
                      In-Memory Destructuring &amp; Analysis Pipeline
                    </span>
                    <span
                      style={{
                        fontFamily: FONT_MONO,
                        fontSize: 12,
                        color: "#71717A",
                      }}
                    >
                      DWD.XML · {pipelineDone ? "459.63 KB" : "393.24 KB"}
                    </span>
                  </div>

                  <div
                    style={{
                      fontSize: 13.5,
                      color: "#A1A1AA",
                      marginBottom: 6,
                    }}
                  >
                    {pipelineDone ? (
                      <>
                        Successfully completed all{" "}
                        <strong style={{ color: "#FFFFFF" }}>
                          7 MCP subprocesses
                        </strong>{" "}
                        in{" "}
                        <strong
                          style={{ color: "#FFFFFF", fontFamily: FONT_MONO }}
                        >
                          2.06s
                        </strong>
                        . The catalog{" "}
                        <span
                          style={{
                            fontFamily: FONT_MONO,
                            color: "#FFFFFF",
                            backgroundColor: "#18181B",
                            padding: "1px 6px",
                            borderRadius: 4,
                          }}
                        >
                          DWD.XML
                        </span>{" "}
                        has been destructured in memory with a certified
                        integrity level of{" "}
                        <strong style={{ color: "#FFFFFF" }}>100% CET</strong>:
                      </>
                    ) : (
                      <>
                        Running MCP subprocesses to analyze the master file{" "}
                        <span
                          style={{
                            fontFamily: FONT_MONO,
                            color: "#FFFFFF",
                            backgroundColor: "#18181B",
                            padding: "1px 6px",
                            borderRadius: 4,
                          }}
                        >
                          DWD.XML
                        </span>{" "}
                        directly in RAM (Zero-Excel). Follow the live progress
                        below:
                      </>
                    )}
                  </div>

                  {MCP_SUBPROCESSES.map((step) => {
                    const isDone = f >= step.done;
                    const isProcessing = f >= step.start && f < step.done;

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
                          height: 44,
                          padding: "0 16px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 12,
                          }}
                        >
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
                              color:
                                isDone || isProcessing ? "#F4F4F5" : "#52525B",
                            }}
                          >
                            {step.name}
                          </span>
                          <span
                            style={{
                              fontFamily: FONT_MONO,
                              fontSize: 10.5,
                              color:
                                isDone || isProcessing ? "#A1A1AA" : "#3F3F46",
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
                            color: isProcessing
                              ? "#FFFFFF"
                              : isDone
                              ? "#A1A1AA"
                              : "#3F3F46",
                          }}
                        >
                          {isDone
                            ? `completed · ${step.ms}  ⌄`
                            : isProcessing
                            ? "processing...  ⌄"
                            : "queued  ⌄"}
                        </div>
                      </div>
                    );
                  })}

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
                        {pipelineDone
                          ? "7/7 subprocesses completed"
                          : `Step ${currentStepNum} of 7`}
                      </strong>
                    </span>
                    <span>● Zero-Excel In-Memory Pipeline</span>
                  </div>
                </div>
              </div>
            </div>

            {/* BLOCK C: MASTER XML CATALOG + SAMPLE PRODUCT + EXPORT DATA CLIENT */}
            {pipelineDone && (
              <>
                <div
                  style={{ display: "flex", alignItems: "flex-start", gap: 16 }}
                >
                  <AlysaAvatar />
                  <div
                    style={{
                      flex: 1,
                      display: "flex",
                      flexDirection: "column",
                      gap: 16,
                    }}
                  >
                    <div>
                      <span
                        style={{
                          fontFamily: FONT_MONO,
                          fontSize: 11.5,
                          color: "#52525B",
                        }}
                      >
                        16:26
                      </span>
                      <div
                        style={{
                          fontSize: 18,
                          fontWeight: 700,
                          color: "#FFFFFF",
                          marginTop: 4,
                          marginBottom: 6,
                        }}
                      >
                        Master XML Catalog Ingested and Destructured in Memory
                      </div>
                      <div style={{ fontSize: 14.5, color: "#A1A1AA" }}>
                        The file{" "}
                        <span
                          style={{
                            fontFamily: FONT_MONO,
                            color: "#FFFFFF",
                            backgroundColor: "#18181B",
                            padding: "2px 7px",
                            borderRadius: 4,
                          }}
                        >
                          DWD.XML
                        </span>{" "}
                        was analyzed without touching Excel. The catalog is
                        ready to receive price update instructions or feature
                        queries.
                      </div>
                    </div>

                    {/* Base Families Snippet (visible above section 4) */}
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(3, 1fr)",
                        gap: 12,
                      }}
                    >
                      {[
                        {
                          code: "Casebody_Wood_KineticLec",
                          opts: "2 options",
                          desc: "Casebody Finish",
                          type: "Type: Maderas",
                        },
                        {
                          code: "Casebody_Wood_KineticLec-Td",
                          opts: "2 options",
                          desc: "Casebody Finish",
                          type: "Type: Maderas",
                        },
                        {
                          code: "HPL_Edge_Color",
                          opts: "11 options",
                          desc: "Edge HPL Colors",
                          type: "Type: Colores y Laminados",
                        },
                      ].map((fam) => (
                        <div
                          key={fam.code}
                          style={{
                            backgroundColor: "rgba(12, 12, 15, 0.92)",
                            border: "1px solid rgba(255,255,255,0.1)",
                            borderRadius: 10,
                            padding: "12px 14px",
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              marginBottom: 4,
                            }}
                          >
                            <span
                              style={{
                                fontFamily: FONT_MONO,
                                fontSize: 12,
                                fontWeight: 700,
                                color: "#FFFFFF",
                              }}
                            >
                              {fam.code}
                            </span>
                            <span
                              style={{
                                fontFamily: FONT_MONO,
                                fontSize: 10.5,
                                color: "#A1A1AA",
                                backgroundColor: "#18181B",
                                padding: "1px 7px",
                                borderRadius: 4,
                              }}
                            >
                              {fam.opts}
                            </span>
                          </div>
                          <div style={{ fontSize: 12, color: "#D4D4D8" }}>
                            {fam.desc}
                          </div>
                          <div
                            style={{
                              fontSize: 11,
                              color: "#71717A",
                              marginTop: 4,
                            }}
                          >
                            {fam.type}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* 4. Sample Product Structural Audit (In-Memory Sample) */}
                    <div
                      style={{
                        backgroundColor: "rgba(12, 12, 15, 0.94)",
                        border: "1px solid rgba(255,255,255,0.12)",
                        borderRadius: 14,
                        padding: "20px 22px",
                        display: "flex",
                        flexDirection: "column",
                        gap: 14,
                      }}
                    >
                      <div
                        style={{
                          fontSize: 16,
                          fontWeight: 700,
                          color: "#FFFFFF",
                        }}
                      >
                        4. Sample Product Structural Audit (In-Memory Sample)
                      </div>
                      <div style={{ fontSize: 14, color: "#A1A1AA" }}>
                        To validate that relational links work properly, I
                        selected a real sample from memory:{" "}
                        <strong style={{ color: "#FFFFFF" }}>
                          SKU 1131 (Base Price: $5109 USD)
                        </strong>
                        . Here you can verify how its child features and options
                        are linked:
                      </div>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                        }}
                      >
                        <span
                          style={{
                            fontFamily: FONT_MONO,
                            fontSize: 11.5,
                            letterSpacing: "0.08em",
                            color: "#A1A1AA",
                          }}
                        >
                          IN-MEMORY PRODUCT SAMPLE
                        </span>
                        <div style={{ display: "flex", gap: 8 }}>
                          <span
                            style={{
                              backgroundColor: "#FFFFFF",
                              color: "#111111",
                              fontFamily: FONT_MONO,
                              fontSize: 12,
                              fontWeight: 700,
                              padding: "4px 10px",
                              borderRadius: 6,
                            }}
                          >
                            SKU: 1131
                          </span>
                          <span
                            style={{
                              backgroundColor: "#18181B",
                              color: "#FFFFFF",
                              border: "1px solid #27272A",
                              fontFamily: FONT_MONO,
                              fontSize: 12,
                              fontWeight: 600,
                              padding: "4px 10px",
                              borderRadius: 6,
                            }}
                          >
                            Base Price: $5109
                          </span>
                        </div>
                      </div>
                      <div style={{ fontSize: 13.5, color: "#E4E4E7" }}>
                        Work Desk, Laminate Top, 60&quot;W x 30&quot;D x
                        30&quot;H
                      </div>
                      <div
                        style={{
                          fontFamily: FONT_MONO,
                          fontSize: 10.5,
                          color: "#71717A",
                          letterSpacing: "0.08em",
                        }}
                      >
                        PRODUCT LINKED FEATURES &amp; OPTIONS TREE:
                      </div>
                      <div
                        style={{
                          width: 470,
                          backgroundColor: "rgba(255,255,255,0.03)",
                          border: "1px solid rgba(255,255,255,0.08)",
                          borderRadius: 9,
                          padding: "12px 14px",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            marginBottom: 4,
                          }}
                        >
                          <span
                            style={{
                              fontFamily: FONT_MONO,
                              fontSize: 12.5,
                              fontWeight: 700,
                              color: "#FFFFFF",
                            }}
                          >
                            Casebody_Wood_AccesDemoC
                          </span>
                          <span
                            style={{
                              fontFamily: FONT_MONO,
                              fontSize: 11,
                              color: "#A1A1AA",
                            }}
                          >
                            2 options
                          </span>
                        </div>
                        <div
                          style={{
                            fontSize: 12,
                            color: "#A1A1AA",
                            marginBottom: 8,
                          }}
                        >
                          Casebody Finish
                        </div>
                        <div style={{ display: "flex", gap: 6 }}>
                          {["K", "M"].map((opt) => (
                            <span
                              key={opt}
                              style={{
                                fontFamily: FONT_MONO,
                                fontSize: 11,
                                color: "#D4D4D8",
                                backgroundColor: "#18181B",
                                border: "1px solid #27272A",
                                padding: "2px 8px",
                                borderRadius: 4,
                              }}
                            >
                              {opt}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* BLOCK D: EXPORT DATA CLIENT TABLE (99 items) */}
                <div
                  style={{ display: "flex", alignItems: "flex-start", gap: 16 }}
                >
                  <AlysaAvatar />
                  <div
                    style={{
                      flex: 1,
                      display: "flex",
                      flexDirection: "column",
                      gap: 12,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: FONT_MONO,
                        fontSize: 11.5,
                        color: "#52525B",
                      }}
                    >
                      16:26
                    </span>
                    <div
                      style={{
                        fontSize: 14,
                        color: "#D4D4D8",
                        lineHeight: 1.55,
                      }}
                    >
                      Here is the catalog matrix preview: ·{" "}
                      <strong style={{ color: "#FFFFFF" }}>
                        Complementary Excel Export:
                      </strong>{" "}
                      Click{" "}
                      <strong style={{ color: "#FFFFFF" }}>Excel</strong> to
                      download the styled{" "}
                      <span
                        style={{
                          fontFamily: FONT_MONO,
                          backgroundColor: "#18181B",
                          padding: "1px 6px",
                          borderRadius: 4,
                        }}
                      >
                        .xlsx
                      </span>{" "}
                      matrix for client delivery or offline editing via{" "}
                      <span
                        style={{
                          fontFamily: FONT_MONO,
                          backgroundColor: "#18181B",
                          padding: "1px 6px",
                          borderRadius: 4,
                        }}
                      >
                        /importBase
                      </span>{" "}
                      · <strong style={{ color: "#FFFFFF" }}>Live Matrix Editor:</strong>{" "}
                      Once you inject your Price List updates below, you can
                      open{" "}
                      <strong style={{ color: "#FFFFFF" }}>
                        Export Data Client
                      </strong>{" "}
                      directly from the chat or via{" "}
                      <strong style={{ color: "#FFFFFF" }}>
                        Historial de Procesos &amp; Catálogos
                      </strong>
                      .
                    </div>

                    {/* Table Header Toolbar */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        marginTop: 4,
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 10,
                        }}
                      >
                        <span
                          style={{
                            fontFamily: FONT_MONO,
                            fontSize: 12.5,
                            fontWeight: 700,
                            color: "#FFFFFF",
                            letterSpacing: "0.06em",
                          }}
                        >
                          EXPORT DATA CLIENT
                        </span>
                        <span
                          style={{
                            fontFamily: FONT_MONO,
                            fontSize: 11,
                            color: "#A1A1AA",
                            backgroundColor: "#18181B",
                            border: "1px solid #27272A",
                            padding: "2px 8px",
                            borderRadius: 999,
                          }}
                        >
                          99 items
                        </span>
                      </div>

                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 8,
                        }}
                      >
                        <div
                          style={{
                            width: 170,
                            height: 30,
                            borderRadius: 7,
                            backgroundColor: "#0C0C0F",
                            border: "1px solid #27272A",
                            padding: "0 10px",
                            display: "flex",
                            alignItems: "center",
                            fontSize: 12,
                            color: "#71717A",
                          }}
                        >
                          🔍 Search...
                        </div>
                        <div
                          style={{
                            width: 30,
                            height: 30,
                            borderRadius: 7,
                            backgroundColor: "#0C0C0F",
                            border: "1px solid #27272A",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: 13,
                            color: "#A1A1AA",
                          }}
                        >
                          ↻
                        </div>
                        <div
                          style={{
                            height: 30,
                            padding: "0 12px",
                            borderRadius: 7,
                            backgroundColor: "#FFFFFF",
                            color: "#111111",
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 6,
                            fontSize: 12,
                            fontWeight: 700,
                          }}
                        >
                          <span>⬇</span>
                          <span>Excel</span>
                        </div>
                      </div>
                    </div>

                    {/* Data Table */}
                    <div
                      style={{
                        backgroundColor: "rgba(10, 10, 13, 0.96)",
                        border: "1px solid rgba(255,255,255,0.12)",
                        borderRadius: 12,
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns:
                            "40px 145px 100px 85px 130px 1fr",
                          padding: "10px 14px",
                          backgroundColor: "#09090B",
                          borderBottom: "1px solid rgba(255,255,255,0.1)",
                          fontFamily: FONT_MONO,
                          fontSize: 11,
                          fontWeight: 700,
                          color: "#A1A1AA",
                        }}
                      >
                        <span>#</span>
                        <span>MODEL # ▽</span>
                        <span>LIST PRICE ▽</span>
                        <span>WEIGHT ▽</span>
                        <span>CLASSIC/ PREMIUM ▽</span>
                        <span>MODEL NAME ▽</span>
                      </div>

                      {EXPORT_TABLE_ROWS.map((row) => (
                        <div
                          key={row.idx}
                          style={{
                            display: "grid",
                            gridTemplateColumns:
                              "40px 145px 100px 85px 130px 1fr",
                            padding: "8px 14px",
                            borderBottom: "1px solid rgba(255,255,255,0.05)",
                            fontSize: 12,
                            alignItems: "center",
                          }}
                        >
                          <span
                            style={{
                              fontFamily: FONT_MONO,
                              color: "#71717A",
                            }}
                          >
                            {row.idx}
                          </span>
                          <span
                            style={{
                              fontFamily: FONT_MONO,
                              fontWeight: 700,
                              color: "#FFFFFF",
                            }}
                          >
                            {row.sku}
                          </span>
                          <span
                            style={{
                              fontFamily: FONT_MONO,
                              fontWeight: 700,
                              color: "#FFFFFF",
                            }}
                          >
                            {row.price}
                          </span>
                          <span style={{ color: "#71717A" }}>{row.weight}</span>
                          <span style={{ color: "#D4D4D8" }}>{row.cat}</span>
                          <span
                            style={{
                              color: "#A1A1AA",
                              whiteSpace: "nowrap",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                            }}
                          >
                            {row.name}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Table Pagination Footer */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        fontFamily: FONT_MONO,
                        fontSize: 11.5,
                        color: "#71717A",
                      }}
                    >
                      <span>
                        Cols: <strong style={{ color: "#FFFFFF" }}>5</strong> ·
                        Showing{" "}
                        <strong style={{ color: "#FFFFFF" }}>99</strong> of{" "}
                        <strong style={{ color: "#FFFFFF" }}>99</strong>
                      </span>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 8,
                        }}
                      >
                        <span
                          style={{
                            padding: "3px 10px",
                            borderRadius: 6,
                            border: "1px solid #27272A",
                            color: "#52525B",
                          }}
                        >
                          Prev
                        </span>
                        <span style={{ color: "#E4E4E7" }}>1 / 7</span>
                        <span
                          style={{
                            padding: "3px 10px",
                            borderRadius: 6,
                            border: "1px solid #27272A",
                            color: "#E4E4E7",
                            backgroundColor: "#18181B",
                          }}
                        >
                          Next
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* BLOCK E: PRICE LIST UPLOAD SECTION (PDF, EXCEL, CSV/XML) */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 16,
                    paddingBottom: 60,
                  }}
                >
                  <AlysaAvatar />
                  <div
                    style={{
                      flex: 1,
                      display: "flex",
                      flexDirection: "column",
                      gap: 14,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: FONT_MONO,
                        fontSize: 11.5,
                        color: "#52525B",
                      }}
                    >
                      16:26
                    </span>
                    <div
                      style={{
                        fontSize: 15,
                        color: "#D4D4D8",
                        lineHeight: 1.5,
                      }}
                    >
                      You can now upload your{" "}
                      <strong style={{ color: "#FFFFFF" }}>Price List</strong>{" "}
                      (PDF, Excel, or CSV) here to compare it against the base
                      XML matrix. Once the analysis completes, the summary and
                      change cards will appear right here for review and
                      injection:
                    </div>

                    {!compilerReady ? (
                      <div
                        style={{
                          height: 46,
                          borderRadius: 10,
                          border: "1px solid rgba(255,255,255,0.12)",
                          backgroundColor: "rgba(12,12,15,0.9)",
                          padding: "0 18px",
                          display: "flex",
                          alignItems: "center",
                          fontFamily: FONT_MONO,
                          fontSize: 12.5,
                          color: "#A1A1AA",
                        }}
                      >
                        Loading canonical XML guide to compare Price List...
                      </div>
                    ) : (
                      <div
                        style={{
                          opacity: compilerFade,
                          backgroundColor: "rgba(10, 10, 13, 0.96)",
                          border: "1px solid rgba(255,255,255,0.12)",
                          borderRadius: 14,
                          overflow: "hidden",
                        }}
                      >
                        {/* Top Header Strip */}
                        <div
                          style={{
                            padding: "14px 20px",
                            borderBottom: "1px solid rgba(255,255,255,0.08)",
                            display: "flex",
                            flexDirection: "column",
                            gap: 3,
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: 8,
                              fontSize: 13.5,
                              fontWeight: 700,
                              color: "#FFFFFF",
                            }}
                          >
                            <span style={{ color: "#A1A1AA" }}>⧉</span>
                            <span>CET Pricebook Compiler &amp; Matcher</span>
                          </div>
                          <div
                            style={{
                              fontFamily: FONT_MONO,
                              fontSize: 11.5,
                              color: "#71717A",
                            }}
                          >
                            Base XML: 99 SKUs (canonical guide)
                          </div>
                        </div>

                        {/* Inner Compiler Card */}
                        <div style={{ padding: 20 }}>
                          <div
                            style={{
                              border: "1px solid rgba(255,255,255,0.1)",
                              borderRadius: 12,
                              backgroundColor: "#09090C",
                              padding: "22px 24px",
                              display: "flex",
                              flexDirection: "column",
                              gap: 14,
                            }}
                          >
                            {/* Servex Pixel Wordmark + CET COMPILER badge */}
                            <div
                              style={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                              }}
                            >
                              <div
                                style={{
                                  display: "flex",
                                  alignItems: "center",
                                  gap: 8,
                                }}
                              >
                                <span
                                  style={{
                                    fontSize: 22,
                                    fontWeight: 800,
                                    color: "#FFFFFF",
                                    letterSpacing: "-0.03em",
                                  }}
                                >
                                  Servex
                                </span>
                                <span
                                  style={{
                                    fontFamily: FONT_MONO,
                                    fontSize: 10,
                                    color: "#D4D4D8",
                                    letterSpacing: "0.08em",
                                  }}
                                >
                                  ▪▫▪▪▫
                                </span>
                              </div>
                              <div
                                style={{
                                  fontFamily: FONT_MONO,
                                  fontSize: 11,
                                  color: "#D4D4D8",
                                  border: "1px solid rgba(255,255,255,0.16)",
                                  backgroundColor: "#141418",
                                  padding: "4px 10px",
                                  borderRadius: 6,
                                }}
                              >
                                CET COMPILER
                              </div>
                            </div>

                            <div>
                              <div
                                style={{
                                  fontSize: 16,
                                  fontWeight: 700,
                                  color: "#FFFFFF",
                                  marginBottom: 6,
                                }}
                              >
                                Pricebook Compiler &amp; Reconciler
                              </div>
                              <div
                                style={{
                                  fontSize: 13.5,
                                  color: "#A1A1AA",
                                  lineHeight: 1.45,
                                }}
                              >
                                Converts multi-page PDF catalogs, complex Excel
                                sheets, or % lists into a Canonical Matrix
                                compatible with your base XML and audits every
                                cell change.
                              </div>
                            </div>

                            <div
                              style={{
                                display: "flex",
                                flexDirection: "column",
                                gap: 6,
                                fontSize: 12.5,
                                color: "#A1A1AA",
                              }}
                            >
                              <div>
                                •{" "}
                                <strong style={{ color: "#E4E4E7" }}>
                                  XY spatial reading:
                                </strong>{" "}
                                splits parallel 2-column tables, inherits
                                headers, and captures{" "}
                                <span style={{ fontFamily: FONT_MONO }}>
                                  Options: / ADD $
                                </span>{" "}
                                notes.
                              </div>
                              <div>
                                •{" "}
                                <strong style={{ color: "#E4E4E7" }}>
                                  XML-guided expansion:
                                </strong>{" "}
                                resolves column suffixes/prefixes (e.g.{" "}
                                <span style={{ fontFamily: FONT_MONO }}>
                                  -FG, CL-MCS
                                </span>
                                ) and unpivots multi-SKU rows.
                              </div>
                              <div>
                                •{" "}
                                <strong style={{ color: "#E4E4E7" }}>
                                  6-view CET audit:
                                </strong>{" "}
                                <span style={{ fontFamily: FONT_MONO }}>
                                  Δ$ / Δ%
                                </span>{" "}
                                changes, verified unchanged, missing, new SKUs,
                                and special rates.
                              </div>
                            </div>

                            {/* Dashed Upload Dropzone (.PDF .XLSX .XLS .CSV) */}
                            <div
                              style={{
                                marginTop: 6,
                                border: "1px dashed rgba(255,255,255,0.18)",
                                borderRadius: 12,
                                backgroundColor: "rgba(255,255,255,0.015)",
                                padding: "34px 20px",
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center",
                                justifyContent: "center",
                                gap: 10,
                              }}
                            >
                              <div
                                style={{
                                  width: 36,
                                  height: 36,
                                  borderRadius: "50%",
                                  border: "1px solid rgba(255,255,255,0.2)",
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  color: "#D4D4D8",
                                  fontSize: 16,
                                }}
                              >
                                ↑
                              </div>
                              <div
                                style={{
                                  fontSize: 14,
                                  fontWeight: 600,
                                  color: "#FFFFFF",
                                }}
                              >
                                Drag and drop here or click to select file
                              </div>
                              <div
                                style={{
                                  fontFamily: FONT_MONO,
                                  fontSize: 11.5,
                                  color: "#71717A",
                                  letterSpacing: "0.08em",
                                }}
                              >
                                .PDF &nbsp;·&nbsp; .XLSX &nbsp;·&nbsp; .XLS
                                &nbsp;·&nbsp; .CSV
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* 5. BOTTOM FIXED CHAT COMPOSER (Visible once XML is attached)        */}
      {/* =================================================================== */}
      {xmlAttached && (
        <div
          style={{
            position: "absolute",
            left: 68,
            right: 0,
            bottom: 0,
            height: 146,
            background:
              "linear-gradient(180deg, rgba(6,6,8,0) 0%, rgba(6,6,8,0.92) 26%, #060608 100%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "flex-end",
            paddingBottom: 14,
            zIndex: 35,
          }}
        >
          <div
            style={{
              width: 1110,
              height: 98,
              backgroundColor: "rgba(15, 15, 19, 0.94)",
              border: "1px solid rgba(255, 255, 255, 0.14)",
              borderRadius: 16,
              padding: "14px 18px 12px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              boxSizing: "border-box",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <SparklesIcon color="#A1A1AA" size={17} />
              <span style={{ fontSize: 14.5, color: "#71717A" }}>
                Enter price changes, query catalog products or features, or type
                &apos;/&apos; for commands...
              </span>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 8,
                    backgroundColor: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 13,
                    color: "#D4D4D8",
                  }}
                >
                  ↻
                </div>
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#71717A"
                  strokeWidth="1.8"
                >
                  <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
                  <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                </svg>
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#71717A"
                  strokeWidth="1.8"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                  <line x1="12" y1="17" x2="12.01" y2="17" />
                </svg>
              </div>

              <div
                style={{
                  height: 34,
                  padding: "0 16px",
                  borderRadius: 9,
                  backgroundColor: "#1F1F24",
                  border: "1px solid rgba(255,255,255,0.08)",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  fontSize: 13,
                  fontWeight: 500,
                  color: "#71717A",
                }}
              >
                <span>Send</span>
                <span style={{ fontSize: 11 }}>▷</span>
              </div>
            </div>
          </div>

          <div style={{ fontSize: 11, color: "#52525B", marginTop: 8 }}>
            © 2026 GLYNNE S.A.S. All rights reserved. Creators and developers of
            Alysa and its underlying processes.
          </div>
        </div>
      )}

      {/* Animated macOS Cursor */}
      <MacCursor x={cursorX} y={cursorY} clicking={isClicking} />
    </AbsoluteFill>
  );
};
