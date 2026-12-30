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

const easeInOut = Easing.bezier(0.45, 0, 0.2, 1);
const FONT_SANS =
  'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
const FONT_MONO =
  '"SFMono-Regular", ui-monospace, Menlo, Monaco, Consolas, monospace';

const FINDER_XML_FILES = [
  "DWD.XML",
  "DWG.XML",
  "DWS.XML",
  "DWT.XML",
  "DWW.XML",
  "DWX.XML",
];

const INITIAL_EXPORT_ROWS = [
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

const PRICE_CHANGE_CARDS = [
  { sku: "1131", pct: "+3.8%", oldP: "$5109", newP: "$5303" },
  { sku: "HFDL8430230", pct: "+3.77%", oldP: "$9249", newP: "$9598" },
  { sku: "HFDL8430236", pct: "-2.99%", oldP: "$9894", newP: "$9598" },
  { sku: "HFDL8430430", pct: "+5.05%", oldP: "$9360", newP: "$9833" },
  { sku: "HFDL8430436", pct: "-1.72%", oldP: "$10005", newP: "$9833" },
  { sku: "HFDL8430530", pct: "+5.05%", oldP: "$10247", newP: "$10764" },
  { sku: "HFDL8430536", pct: "-1.18%", oldP: "$10892", newP: "$10764" },
  { sku: "HFDL8430630", pct: "+5.05%", oldP: "$11252", newP: "$11820" },
  { sku: "HFDL8430636", pct: "-0.65%", oldP: "$11897", newP: "$11820" },
  { sku: "HFDL8430730", pct: "+3.75%", oldP: "$8716", newP: "$9043" },
  { sku: "HFDL8430736", pct: "-3.4%", oldP: "$9361", newP: "$9043" },
  { sku: "HFDL8430L30", pct: "+5.05%", oldP: "$8913", newP: "$9363" },
];

const UPDATED_MATRIX_ROWS = [
  {
    idx: 1,
    sku: "1131",
    price: "$5303",
    cat: "aoCasegoods",
    name: 'Work Desk, Laminate Top, 60"W x 30"D x 30"H',
  },
  {
    idx: 2,
    sku: "HFDL8430230",
    price: "$9598",
    cat: "aoCasegoods",
    name: 'Mobile Demo Workstation, 3 Drawer Cabinet on Left Side & Hinge Right Door Cabinet, 84"W x 30"D x 30"H',
  },
  {
    idx: 3,
    sku: "HFDL8430236",
    price: "$9598",
    cat: "aoCasegoods",
    name: 'Mobile Demo Workstation, 3 Drawer Cabinet on Left Side & Hinge Right Door Cabinet, 84"W x 36"D x 36"H',
  },
  {
    idx: 4,
    sku: "HFDL8430430",
    price: "$9833",
    cat: "aoCasegoods",
    name: 'Mobile Demo Workstation, 3 Drawer Cabinet on Left Side & Hinge Right Door Cabinet, 84"W x 36"D x 30"H',
  },
  {
    idx: 5,
    sku: "HFDL8430436",
    price: "$9833",
    cat: "aoCasegoods",
    name: 'Mobile Demo Workstation, 3 Drawer Cabinet on Left Side & Hinge Right Door Cabinet, 84"W x 36"D x 36"H',
  },
  {
    idx: 6,
    sku: "HFDL8430530",
    price: "$10.764",
    cat: "aoCasegoods",
    name: 'Mobile Demo Workstation, 3 Drawer Cabinet on Left Side & Hinge Right Door Cabinet, 84"W x 36"D x 30"H',
  },
  {
    idx: 7,
    sku: "HFDL8430536",
    price: "$10.764",
    cat: "aoCasegoods",
    name: 'Mobile Demo Workstation, 3 Drawer Cabinet on Left Side & Hinge Right Door Cabinet, 84"W x 36"D x 36"H',
  },
  {
    idx: 8,
    sku: "HFDL8430630",
    price: "$11.820",
    cat: "aoCasegoods",
    name: 'Mobile Demo Workstation, 3 Drawer Cabinet on Left Side & Hinge Right Door Cabinet, 84"W x 36"D x 30"H',
  },
  {
    idx: 9,
    sku: "HFDL8430636",
    price: "$11.820",
    cat: "aoCasegoods",
    name: 'Mobile Demo Workstation, 3 Drawer Cabinet on Left Side & Hinge Right Door Cabinet, 84"W x 36"D x 36"H',
  },
  {
    idx: 10,
    sku: "HFDL8430730",
    price: "$9043",
    cat: "aoCasegoods",
    name: 'Mobile Demo Workstation, 3 Drawer Cabinet on Left Side & Hinge Right Door Cabinet, 84"W x 36"D x 30"H',
  },
  {
    idx: 11,
    sku: "HFDL8430736",
    price: "$9043",
    cat: "aoCasegoods",
    name: 'Mobile Demo Workstation, 3 Drawer Cabinet on Left Side & Hinge Right Door Cabinet, 84"W x 36"D x 36"H',
  },
  {
    idx: 12,
    sku: "HFDL8430L30",
    price: "$9363",
    cat: "aoCasegoods",
    name: 'Mobile Demo Workstation, 3 Drawer Cabinet on Left Side & Hinge Right Door Cabinet, 84"W x 36"D x 30"H',
  },
];

const DISCREPANCY_ROWS = [
  {
    sku: "HFDR9636230",
    field: "List Price",
    prev: "$13,249.00",
    next: "$13,747.00",
    delta: "+3.8%",
    pos: true,
  },
  {
    sku: "HFDR9630436",
    field: "List Price",
    prev: "$10,163.00",
    next: "$9,877.00",
    delta: "-2.8%",
    pos: false,
  },
  {
    sku: "HFDR8430736",
    field: "List Price",
    prev: "$9,361.00",
    next: "$9,043.00",
    delta: "-3.4%",
    pos: false,
  },
  {
    sku: "HFDL8430230",
    field: "List Price",
    prev: "$9,249.00",
    next: "$9,598.00",
    delta: "+3.8%",
    pos: true,
  },
  {
    sku: "HFDR8430730",
    field: "List Price",
    prev: "$8,716.00",
    next: "$9,043.00",
    delta: "+3.8%",
    pos: true,
  },
  {
    sku: "HFDL8430630",
    field: "List Price",
    prev: "$11,252.00",
    next: "$11,820.00",
    delta: "+5.0%",
    pos: true,
  },
];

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

const SupportQrBadge: React.FC = () => {
  const cells: Array<{ x: number; y: number }> = [];
  for (let r = 0; r < 17; r++) {
    for (let c = 0; c < 17; c++) {
      const inFinderTL = r < 6 && c < 6;
      const inFinderTR = r < 6 && c > 10;
      const inFinderBL = r > 10 && c < 6;
      const inCenter = r >= 6 && r <= 10 && c >= 6 && c <= 10;
      if (inFinderTL || inFinderTR || inFinderBL || inCenter) continue;
      if ((r * 7 + c * 11 + r * c) % 3 === 0 || (r + c) % 5 === 0) {
        cells.push({ x: c, y: r });
      }
    }
  }
  return (
    <div
      style={{
        width: 132,
        height: 132,
        borderRadius: 12,
        backgroundColor: "#FFFFFF",
        padding: 10,
        boxSizing: "border-box",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      <svg width="112" height="112" viewBox="0 0 17 17">
        {[
          [0, 0],
          [12, 0],
          [0, 12],
        ].map(([fx, fy], idx) => (
          <g key={idx}>
            <rect
              x={fx}
              y={fy}
              width="5"
              height="5"
              fill="none"
              stroke="#111111"
              strokeWidth="0.9"
            />
            <rect x={fx + 1.4} y={fy + 1.4} width="2.2" height="2.2" fill="#111111" />
          </g>
        ))}
        {cells.map((pt, i) => (
          <rect
            key={i}
            x={pt.x}
            y={pt.y}
            width="0.82"
            height="0.82"
            fill="#111111"
          />
        ))}
        <rect
          x="5.6"
          y="6.2"
          width="5.8"
          height="4.6"
          rx="0.6"
          fill="#FFFFFF"
          stroke="#111111"
          strokeWidth="0.45"
        />
        <text
          x="8.5"
          y="8.2"
          textAnchor="middle"
          fontSize="1.65"
          fontWeight="800"
          fill="#111111"
          fontFamily={FONT_MONO}
        >
          GLY
        </text>
        <text
          x="8.5"
          y="10.0"
          textAnchor="middle"
          fontSize="1.65"
          fontWeight="800"
          fill="#111111"
          fontFamily={FONT_MONO}
        >
          NNE
        </text>
      </svg>
    </div>
  );
};

/** Shared dark-mode Alysa workspace shell (Topography, 68px sidebar, DWD.XML pill, composer, cursor) */
const PricebookShell: React.FC<{
  opacity: number;
  scrollY: number;
  cursorX: number;
  cursorY: number;
  clicking?: boolean;
  overlay?: React.ReactNode;
  children: React.ReactNode;
}> = ({
  opacity,
  scrollY,
  cursorX,
  cursorY,
  clicking = false,
  overlay,
  children,
}) => (
  <AbsoluteFill
    style={{
      backgroundColor: "#060608",
      fontFamily: FONT_SANS,
      color: "#F4F4F5",
      opacity,
      overflow: "hidden",
    }}
  >
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        opacity: 0.42,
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
        opacity={0.56}
        markers="none"
        style={{ width: "100%", height: "100%" }}
      />
    </div>

    <div
      style={{
        position: "absolute",
        inset: 0,
        background:
          "linear-gradient(180deg, #060608 0%, rgba(6,6,8,0.92) 32%, rgba(6,6,8,0.45) 66%, rgba(6,6,8,0.84) 100%)",
        pointerEvents: "none",
      }}
    />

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
          transform: `translateY(${-scrollY}px)`,
          display: "flex",
          flexDirection: "column",
          gap: 24,
        }}
      >
        {children}
      </div>
    </div>

    {overlay}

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
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#71717A"
              strokeWidth="1.8"
            >
              <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />
            </svg>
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

    <MacCursor x={cursorX} y={cursorY} clicking={clicking} />
  </AbsoluteFill>
);

const GreenExportMatrixCard: React.FC<{
  title: string;
  badge: string;
  highlightGreenPrices?: boolean;
}> = ({ title, badge, highlightGreenPrices = false }) => (
  <div
    style={{
      backgroundColor: "rgba(9, 18, 13, 0.96)",
      border: "1px solid rgba(74, 222, 128, 0.22)",
      borderRadius: 12,
      overflow: "hidden",
    }}
  >
    <div
      style={{
        padding: "10px 14px",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ fontSize: 12.5, fontWeight: 700, color: "#FFFFFF" }}>
          ⊞ {title}
        </span>
        <span
          style={{
            fontFamily: FONT_MONO,
            fontSize: 10.5,
            color: "#A1A1AA",
            backgroundColor: "#18181B",
            padding: "2px 7px",
            borderRadius: 5,
          }}
        >
          99 items
        </span>
        <span
          style={{
            fontFamily: FONT_MONO,
            fontSize: 10.5,
            color: "#4ADE80",
            backgroundColor: "rgba(34, 197, 94, 0.14)",
            border: "1px solid rgba(34, 197, 94, 0.35)",
            padding: "2px 7px",
            borderRadius: 5,
          }}
        >
          {badge}
        </span>
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        <div
          style={{
            width: 150,
            height: 28,
            borderRadius: 6,
            backgroundColor: "#09090B",
            border: "1px solid #27272A",
            padding: "0 10px",
            display: "flex",
            alignItems: "center",
            fontSize: 11.5,
            color: "#71717A",
          }}
        >
          🔍 Search...
        </div>
        <div
          style={{
            height: 28,
            padding: "0 10px",
            borderRadius: 6,
            backgroundColor: "#FFFFFF",
            color: "#111111",
            fontSize: 11.5,
            fontWeight: 700,
            display: "flex",
            alignItems: "center",
          }}
        >
          ⬇ Excel
        </div>
      </div>
    </div>

    <div
      style={{
        display: "grid",
        gridTemplateColumns: "36px 135px 95px 80px 125px 1fr",
        padding: "8px 14px",
        fontFamily: FONT_MONO,
        fontSize: 10.5,
        fontWeight: 700,
        color: "#A1A1AA",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <span>#</span>
      <span>MODEL #</span>
      <span>LIST PRICE</span>
      <span>WEIGHT</span>
      <span>CLASSIC/ PREMIUM</span>
      <span>MODEL NAME</span>
    </div>
    {UPDATED_MATRIX_ROWS.map((row) => (
      <div
        key={row.idx}
        style={{
          display: "grid",
          gridTemplateColumns: "36px 135px 95px 80px 125px 1fr",
          padding: "7px 14px",
          borderBottom: "1px solid rgba(255,255,255,0.04)",
          fontSize: 11.5,
          alignItems: "center",
        }}
      >
        <span style={{ fontFamily: FONT_MONO, color: "#71717A" }}>
          {row.idx}
        </span>
        <span style={{ fontFamily: FONT_MONO, fontWeight: 700, color: "#FFFFFF" }}>
          {row.sku}
        </span>
        <span
          style={{
            fontFamily: FONT_MONO,
            fontWeight: 700,
            color: highlightGreenPrices ? "#4ADE80" : "#FFFFFF",
          }}
        >
          {row.price}
        </span>
        <span style={{ color: "#71717A" }}>N/A</span>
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
);

// ============================================================================
// SCENE 18: PRICEBOOK UPLOAD (PDF / EXCEL / CSV + MULTI-FILE + ANALYZE FILE)
// ============================================================================
export const ServexPricebookUploadScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const BASE = 270;
  const f = (frame / Math.max(120, durationInFrames)) * BASE;

  const opacity = interpolate(f, [0, 10, BASE - 10, BASE], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const finderOpen = f >= 44 && f < 130;
  const finderSpring = spring({
    frame: Math.max(0, f - 44),
    fps,
    config: { damping: 22, stiffness: 190 },
  });
  const csvSelected = f >= 80;
  const fileStaged = f >= 130 && f < 216;
  const isCompiling = f >= 216;

  const scrollY = interpolate(f, [0, 130, 152, 270], [0, 0, 230, 230], {
    easing: easeInOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  let cursorX = 990;
  let cursorY = 610;
  let clicking = false;
  if (f < 44) {
    const p = interpolate(f, [8, 34], [0, 1], {
      easing: easeInOut,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    cursorX = interpolate(p, [0, 1], [990, 995]);
    cursorY = interpolate(p, [0, 1], [610, 712]);
    clicking = f >= 36 && f < 43;
  } else if (f < 130) {
    if (f < 94) {
      const p = interpolate(f, [52, 76], [0, 1], {
        easing: easeInOut,
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      cursorX = interpolate(p, [0, 1], [995, 312]);
      cursorY = interpolate(p, [0, 1], [712, 465]);
      clicking = f >= 78 && f < 86;
    } else {
      const p = interpolate(f, [94, 118], [0, 1], {
        easing: easeInOut,
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      cursorX = interpolate(p, [0, 1], [312, 1790]);
      cursorY = interpolate(p, [0, 1], [465, 758]);
      clicking = f >= 120 && f < 128;
    }
  } else {
    const p = interpolate(f, [145, 200], [0, 1], {
      easing: easeInOut,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    cursorX = interpolate(p, [0, 1], [1790, 578]);
    cursorY = interpolate(p, [0, 1], [758, 565]);
    clicking = f >= 204 && f < 214;
  }

  return (
    <PricebookShell
      opacity={opacity}
      scrollY={scrollY}
      cursorX={cursorX}
      cursorY={cursorY}
      clicking={clicking}
      overlay={
        finderOpen ? (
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

              <div
                style={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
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
                        width: 118,
                      }}
                    >
                      <div
                        style={{
                          width: 58,
                          height: 68,
                          borderRadius: 6,
                          backgroundColor: csvSelected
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
                            backgroundColor: "#FAFAFA",
                            borderRadius: 4,
                            border: "1px solid #D4D4D8",
                          }}
                        />
                      </div>
                      <div
                        style={{
                          fontSize: 11.5,
                          fontWeight: csvSelected ? 600 : 400,
                          color: "#FFFFFF",
                          backgroundColor: csvSelected ? "#0A84FF" : "transparent",
                          padding: "2px 6px",
                          borderRadius: 4,
                          textAlign: "center",
                          marginTop: 4,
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
                      {FINDER_XML_FILES.map((fileName) => (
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
                          <div
                            style={{
                              marginTop: 6,
                              fontSize: 12,
                              color: "#D4D4D8",
                            }}
                          >
                            {fileName}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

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
                        backgroundColor: csvSelected ? "#0A84FF" : "#2D2E33",
                        fontSize: 13,
                        fontWeight: 600,
                        color: csvSelected ? "#FFFFFF" : "#71717A",
                      }}
                    >
                      Abrir
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </AbsoluteFill>
        ) : undefined
      }
    >
      {/* Initial Export Table Bottom Rows */}
      <div style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
        <div style={{ width: 28 }} />
        <div style={{ flex: 1 }}>
          <div
            style={{
              backgroundColor: "rgba(10, 10, 13, 0.96)",
              border: "1px solid rgba(255,255,255,0.12)",
              borderTop: "none",
              borderBottomLeftRadius: 12,
              borderBottomRightRadius: 12,
              overflow: "hidden",
            }}
          >
            {INITIAL_EXPORT_ROWS.map((row) => (
              <div
                key={row.idx}
                style={{
                  display: "grid",
                  gridTemplateColumns: "40px 145px 100px 85px 130px 1fr",
                  padding: "8px 14px",
                  borderBottom: "1px solid rgba(255,255,255,0.05)",
                  fontSize: 12,
                  alignItems: "center",
                }}
              >
                <span style={{ fontFamily: FONT_MONO, color: "#71717A" }}>
                  {row.idx}
                </span>
                <span style={{ fontFamily: FONT_MONO, fontWeight: 700, color: "#FFFFFF" }}>
                  {row.sku}
                </span>
                <span style={{ fontFamily: FONT_MONO, fontWeight: 700, color: "#FFFFFF" }}>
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
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              fontFamily: FONT_MONO,
              fontSize: 11.5,
              color: "#71717A",
              marginTop: 10,
            }}
          >
            <span>
              Cols: <strong style={{ color: "#FFFFFF" }}>5</strong> · Showing{" "}
              <strong style={{ color: "#FFFFFF" }}>99</strong> of{" "}
              <strong style={{ color: "#FFFFFF" }}>99</strong>
            </span>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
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

      {/* Pricebook Compiler & Reconciler Dropzone + Multi-File Staging */}
      <div style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
        <AlysaAvatar />
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14 }}>
          <span style={{ fontFamily: FONT_MONO, fontSize: 11.5, color: "#52525B" }}>
            16:26
          </span>
          <div style={{ fontSize: 15, color: "#D4D4D8", lineHeight: 1.5 }}>
            You can now upload your{" "}
            <strong style={{ color: "#FFFFFF" }}>Price List</strong> (PDF, Excel, or
            CSV) here to compare it against the base XML matrix. Once the analysis
            completes, the summary and change cards will appear right here for
            review and injection:
          </div>

          <div
            style={{
              backgroundColor: "rgba(10, 10, 13, 0.96)",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: 14,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                padding: "14px 20px",
                borderBottom: "1px solid rgba(255,255,255,0.08)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div>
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
                    marginTop: 2,
                  }}
                >
                  Base XML: 99 SKUs (canonical guide)
                </div>
              </div>
              {isCompiling && (
                <div
                  style={{
                    padding: "5px 12px",
                    borderRadius: 7,
                    border: "1px solid rgba(255,255,255,0.14)",
                    backgroundColor: "#141418",
                    fontSize: 12,
                    color: "#D4D4D8",
                    fontWeight: 500,
                  }}
                >
                  ✕ Clear
                </div>
              )}
            </div>

            <div style={{ padding: 20 }}>
              {!isCompiling ? (
                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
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
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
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
                        Converts multi-page PDF catalogs, complex Excel sheets, or %
                        lists into a Canonical Matrix compatible with your base XML
                        and audits every cell change.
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
                        splits parallel 2-column tables, inherits headers, and
                        captures{" "}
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
                        <span style={{ fontFamily: FONT_MONO }}>-FG, CL-MCS</span>)
                        and unpivots multi-SKU rows.
                      </div>
                      <div>
                        •{" "}
                        <strong style={{ color: "#E4E4E7" }}>
                          6-view CET audit:
                        </strong>{" "}
                        <span style={{ fontFamily: FONT_MONO }}>Δ$ / Δ%</span>{" "}
                        changes, verified unchanged, missing, new SKUs, and special
                        rates.
                      </div>
                    </div>

                    <div
                      style={{
                        marginTop: 4,
                        border: "1px dashed rgba(255,255,255,0.18)",
                        borderRadius: 12,
                        backgroundColor: "rgba(255,255,255,0.015)",
                        padding: "30px 20px",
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
                        style={{ fontSize: 14, fontWeight: 600, color: "#FFFFFF" }}
                      >
                        {fileStaged
                          ? "Drop another complementary file here if needed"
                          : "Drag and drop here or click to select file"}
                      </div>
                      <div
                        style={{
                          fontFamily: FONT_MONO,
                          fontSize: 11.5,
                          color: "#71717A",
                          letterSpacing: "0.08em",
                        }}
                      >
                        .PDF &nbsp;·&nbsp; .XLSX &nbsp;·&nbsp; .XLS &nbsp;·&nbsp;
                        .CSV
                      </div>
                    </div>
                  </div>

                  {fileStaged && (
                    <div
                      style={{
                        border: "1px solid rgba(255,255,255,0.12)",
                        borderRadius: 12,
                        backgroundColor: "#09090C",
                        padding: "16px 20px",
                        display: "flex",
                        flexDirection: "column",
                        gap: 12,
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
                        <SparklesIcon color="#D4D4D8" size={16} />
                        <span>Alysa</span>
                      </div>
                      <div>
                        <span
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 10,
                            padding: "6px 12px",
                            borderRadius: 8,
                            backgroundColor: "#18181B",
                            border: "1px solid #27272A",
                            fontFamily: FONT_MONO,
                            fontSize: 12,
                            color: "#E4E4E7",
                          }}
                        >
                          <span>
                            1. Diversified Spaces 2027 Pricing(Base Uni...
                          </span>
                          <span style={{ color: "#71717A" }}>✕</span>
                        </span>
                      </div>
                      <div
                        style={{ fontSize: 13, color: "#A1A1AA", lineHeight: 1.5 }}
                      >
                        Received{" "}
                        <strong style={{ color: "#FFFFFF" }}>
                          Diversified Spaces 2027 Pricing(Base Units-2027).csv
                        </strong>
                        . If you need to complement this catalog with another file
                        (for example an{" "}
                        <strong style={{ color: "#FFFFFF" }}>Option Prices</strong>{" "}
                        addendum or{" "}
                        <strong style={{ color: "#FFFFFF" }}>% list</strong>), drag
                        it into the box above; if this is the only file, start the
                        analysis here:
                      </div>
                      <div>
                        <div
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            height: 34,
                            padding: "0 16px",
                            borderRadius: 8,
                            backgroundColor: "#FFFFFF",
                            color: "#111111",
                            fontSize: 13,
                            fontWeight: 700,
                          }}
                        >
                          Analyze file
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div
                  style={{
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: 12,
                    backgroundColor: "#09090C",
                    padding: "46px 24px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 10,
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      fontSize: 22,
                      color: "#D4D4D8",
                      transform: `rotate(${(frame * 14) % 360}deg)`,
                    }}
                  >
                    ↻
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: "#FFFFFF" }}>
                    Compiling Diversified Spaces 2027 Pricing(Base Units-2027).csv
                    to Canonical Matrix...
                  </div>
                  <div style={{ fontSize: 12.5, color: "#71717A" }}>
                    Extracting spatial tables and reconciling against 99 XML SKUs.
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </PricebookShell>
  );
};

// ============================================================================
// SCENE 19: COVERAGE AUDIT, MULTI-FILE MERGE, CHANGE CARDS & UPDATED MATRIX
// ============================================================================
export const ServexPricebookAuditScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const BASE = 330;
  const f = (frame / Math.max(120, durationInFrames)) * BASE;

  const opacity = interpolate(f, [0, 10, BASE - 10, BASE], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const changesExpanded = f >= 95 && f < 220;
  const scrollY = interpolate(
    f,
    [0, 50, 92, 128, 210, 265, 330],
    [0, 320, 320, 650, 650, 1340, 1340],
    {
      easing: easeInOut,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const cursorX = interpolate(
    f,
    [20, 90, 220, 300],
    [1640, 1060, 1610, 1500],
    { easing: easeInOut, extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const cursorY = interpolate(
    f,
    [20, 90, 220, 300],
    [720, 185, 420, 540],
    { easing: easeInOut, extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const clicking = f >= 90 && f < 98;

  return (
    <PricebookShell
      opacity={opacity}
      scrollY={scrollY}
      cursorX={cursorX}
      cursorY={cursorY}
      clicking={clicking}
    >
      <div style={{ paddingTop: 22, display: "flex", alignItems: "flex-start", gap: 16 }}>
        <AlysaAvatar />
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14 }}>
          <div
            style={{
              backgroundColor: "rgba(10, 10, 13, 0.96)",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: 14,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                padding: "14px 20px",
                borderBottom: "1px solid rgba(255,255,255,0.08)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div>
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
                    marginTop: 2,
                  }}
                >
                  Base XML: 99 SKUs (canonical guide)
                </div>
              </div>
              <div
                style={{
                  padding: "5px 12px",
                  borderRadius: 7,
                  border: "1px solid rgba(255,255,255,0.14)",
                  backgroundColor: "#141418",
                  fontSize: 12,
                  color: "#D4D4D8",
                  fontWeight: 500,
                }}
              >
                ✕ Clear
              </div>
            </div>

            <div style={{ padding: 20, display: "flex", flexDirection: "column", gap: 20 }}>
              {/* 1. Coverage Audit */}
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <div style={{ fontSize: 14.5, fontWeight: 700, color: "#FFFFFF" }}>
                    1. Price List Reconciled &amp; Coverage Audit
                  </div>
                  <div style={{ display: "flex", gap: 8 }}>
                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: 600,
                        color: "#D4D4D8",
                        backgroundColor: "#141418",
                        border: "1px solid #27272A",
                        padding: "3px 10px",
                        borderRadius: 999,
                      }}
                    >
                      Formato Óptimo
                    </span>
                    <span
                      style={{
                        fontFamily: FONT_MONO,
                        fontSize: 11,
                        color: "#A1A1AA",
                        backgroundColor: "#141418",
                        border: "1px solid #27272A",
                        padding: "3px 10px",
                        borderRadius: 999,
                      }}
                    >
                      1 tables · 97% coverage
                    </span>
                  </div>
                </div>
                <div style={{ fontSize: 12.5, color: "#A1A1AA" }}>
                  Processed{" "}
                  <strong style={{ color: "#FFFFFF" }}>
                    Diversified Spaces 2027 Pricing(Base Units-2027).csv
                  </strong>{" "}
                  against <strong style={{ color: "#FFFFFF" }}>99 SKUs</strong> in
                  the XML (96 covered) without modifying the base file.
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(4, 1fr)",
                    gap: 12,
                  }}
                >
                  {[
                    { label: "List Price Changes", val: "96", sub: "Average +1.31%" },
                    { label: "Option Prices", val: "0", sub: "Bounded" },
                    { label: "Unchanged", val: "0", sub: "Verified in XML" },
                    { label: "Missing in File", val: "3", sub: "2764 new SKUs" },
                  ].map((k) => (
                    <div
                      key={k.label}
                      style={{
                        backgroundColor: "rgba(255,255,255,0.02)",
                        border: "1px solid rgba(255,255,255,0.08)",
                        borderRadius: 10,
                        padding: "12px 14px",
                      }}
                    >
                      <div style={{ fontSize: 11.5, color: "#71717A", marginBottom: 6 }}>
                        {k.label}
                      </div>
                      <div
                        style={{
                          fontFamily: FONT_MONO,
                          fontSize: 24,
                          fontWeight: 700,
                          color: "#FFFFFF",
                          marginBottom: 4,
                        }}
                      >
                        {k.val}
                      </div>
                      <div style={{ fontSize: 11, color: "#71717A" }}>{k.sub}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 2. AI Summary & Quality Diagnosis */}
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <div style={{ fontSize: 14.5, fontWeight: 700, color: "#FFFFFF" }}>
                  ✨ 2. AI Summary &amp; Quality Diagnosis
                </div>
                <div
                  style={{
                    backgroundColor: "rgba(255,255,255,0.02)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: 10,
                    padding: "14px 16px",
                    fontSize: 12.5,
                    color: "#A1A1AA",
                    lineHeight: 1.7,
                  }}
                >
                  <div>
                    • <strong style={{ color: "#FFFFFF" }}>List Price:</strong> 96
                    changes (average +1.31% · range -3.40% to +5.06%)
                  </div>
                  <div>
                    • <strong style={{ color: "#FFFFFF" }}>Option Prices:</strong> 0
                    bounded updates ·{" "}
                    <strong style={{ color: "#FFFFFF" }}>Unchanged:</strong> 0
                  </div>
                  <div>
                    • <strong style={{ color: "#FFFFFF" }}>Gaps:</strong> 3 missing
                    in file · 2764 new SKUs
                  </div>
                  <div
                    style={{
                      marginTop: 10,
                      paddingTop: 10,
                      borderTop: "1px solid rgba(255,255,255,0.06)",
                    }}
                  >
                    • Alta cobertura (97.0% · 96/99 SKUs) con variaciones
                    consistentes respecto al XML base.
                  </div>
                  <div
                    style={{
                      marginTop: 10,
                      padding: "10px 12px",
                      borderRadius: 8,
                      backgroundColor: "rgba(245, 158, 11, 0.08)",
                      border: "1px solid rgba(245, 158, 11, 0.28)",
                      color: "#FCD34D",
                      fontSize: 12,
                    }}
                  >
                    ⓘ Human review recommended: highly accurate on tabular files
                    (.xlsx / .csv); for complex PDFs, always review coverage alerts
                    and extreme changes before injecting.
                  </div>
                </div>
              </div>

              {/* 3. CET Export & Multi-File Merge */}
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <div style={{ fontSize: 14.5, fontWeight: 700, color: "#FFFFFF" }}>
                  3. CET Export &amp; File Accumulation
                </div>
                <div
                  style={{
                    backgroundColor: "rgba(255,255,255,0.02)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: 10,
                    padding: "12px 16px",
                    display: "flex",
                    flexDirection: "column",
                    gap: 12,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <span style={{ fontSize: 12.5, fontWeight: 600, color: "#E4E4E7" }}>
                      📄 Diversified Spaces 2027 Pricing(Base Units-2027).csv
                    </span>
                    <div style={{ display: "flex", gap: 8 }}>
                      <span
                        style={{
                          fontSize: 11.5,
                          color: "#E4E4E7",
                          backgroundColor: "#141418",
                          border: "1px solid #27272A",
                          padding: "5px 10px",
                          borderRadius: 7,
                        }}
                      >
                        ⬇ Converted Matrix (.xlsx)
                      </span>
                      <span
                        style={{
                          fontSize: 11.5,
                          color: "#E4E4E7",
                          backgroundColor: "#141418",
                          border: "1px solid #27272A",
                          padding: "5px 10px",
                          borderRadius: 7,
                        }}
                      >
                        ⬇ Dossier CET (.xlsx)
                      </span>
                    </div>
                  </div>
                  <div
                    style={{
                      borderTop: "1px solid rgba(255,255,255,0.06)",
                      paddingTop: 10,
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      fontSize: 12,
                      color: "#D4D4D8",
                    }}
                  >
                    <span
                      style={{
                        width: 14,
                        height: 14,
                        borderRadius: 3,
                        backgroundColor: "#FFFFFF",
                        display: "inline-block",
                      }}
                    />
                    <span>Acumular siguiente archivo (Multi-File Merge)</span>
                  </div>
                </div>
              </div>

              {/* 4. Detailed Audit by Category */}
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <div style={{ fontSize: 14.5, fontWeight: 700, color: "#FFFFFF" }}>
                  4. Detailed Audit by Category
                </div>
                <div style={{ fontSize: 12, color: "#71717A" }}>
                  Open each category to review or approve product cards before
                  injecting.
                </div>
                <div
                  style={{
                    height: 36,
                    borderRadius: 8,
                    border: "1px solid rgba(255,255,255,0.1)",
                    backgroundColor: "#08080B",
                    padding: "0 12px",
                    display: "flex",
                    alignItems: "center",
                    fontSize: 12.5,
                    color: "#52525B",
                  }}
                >
                  🔍 Search SKU, series, page, or table...
                </div>

                <div
                  style={{
                    borderRadius: 10,
                    border: "1px solid rgba(255,255,255,0.1)",
                    backgroundColor: "#0B0B0E",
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
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <span style={{ fontSize: 13, fontWeight: 700, color: "#FFFFFF" }}>
                        1. List Price Changes
                      </span>
                      <span
                        style={{
                          fontFamily: FONT_MONO,
                          fontSize: 11,
                          color: "#D4D4D8",
                          backgroundColor: "#18181B",
                          border: "1px solid #27272A",
                          padding: "1px 7px",
                          borderRadius: 5,
                        }}
                      >
                        96
                      </span>
                    </div>
                    <span style={{ color: "#A1A1AA", fontSize: 13 }}>
                      {changesExpanded ? "⌄" : "›"}
                    </span>
                  </div>

                  {changesExpanded && (
                    <div
                      style={{
                        padding: "10px 16px 16px",
                        borderTop: "1px solid rgba(255,255,255,0.06)",
                      }}
                    >
                      <div style={{ fontSize: 11.5, color: "#71717A", marginBottom: 10 }}>
                        Current XML vs. Proposed Comparison (Δ% &amp; source evidence)
                      </div>
                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns: "repeat(3, 1fr)",
                          gap: 10,
                        }}
                      >
                        {PRICE_CHANGE_CARDS.map((card) => (
                          <div
                            key={card.sku}
                            style={{
                              borderRadius: 9,
                              border: "1px solid rgba(255,255,255,0.1)",
                              backgroundColor: "#111115",
                              padding: "10px 12px",
                              display: "flex",
                              flexDirection: "column",
                              gap: 8,
                            }}
                          >
                            <div
                              style={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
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
                                ☑ {card.sku}
                              </span>
                              <span
                                style={{
                                  fontFamily: FONT_MONO,
                                  fontSize: 11,
                                  color: "#D4D4D8",
                                  backgroundColor: "#18181B",
                                  border: "1px solid #27272A",
                                  padding: "2px 6px",
                                  borderRadius: 4,
                                }}
                              >
                                {card.pct}
                              </span>
                            </div>
                            <div
                              style={{
                                backgroundColor: "#08080A",
                                borderRadius: 6,
                                padding: "6px 10px",
                                fontFamily: FONT_MONO,
                                fontSize: 12,
                              }}
                            >
                              <span
                                style={{
                                  color: "#71717A",
                                  textDecoration: "line-through",
                                }}
                              >
                                {card.oldP}
                              </span>{" "}
                              <span style={{ color: "#71717A" }}>→</span>{" "}
                              <strong style={{ color: "#FFFFFF" }}>
                                {card.newP}
                              </strong>
                            </div>
                            <div
                              style={{
                                display: "flex",
                                justifyContent: "space-between",
                                fontSize: 10.5,
                                color: "#71717A",
                              }}
                            >
                              <span>Diversified Spaces 2027 Pricing...</span>
                              <span
                                style={{
                                  textDecoration: "underline",
                                  color: "#A1A1AA",
                                }}
                              >
                                Evidencia
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {[
                  { title: "3. Verified Unchanged", count: "0" },
                  { title: "4. In XML but Missing in File", count: "3" },
                  { title: "5. New SKUs (Not in XML)", count: "2764" },
                ].map((acc) => (
                  <div
                    key={acc.title}
                    style={{
                      height: 42,
                      borderRadius: 10,
                      border: "1px solid rgba(255,255,255,0.08)",
                      backgroundColor: "#0B0B0E",
                      padding: "0 16px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <span style={{ fontSize: 13, fontWeight: 600, color: "#E4E4E7" }}>
                        {acc.title}
                      </span>
                      <span
                        style={{
                          fontFamily: FONT_MONO,
                          fontSize: 11,
                          color: "#A1A1AA",
                          backgroundColor: "#18181B",
                          border: "1px solid #27272A",
                          padding: "1px 7px",
                          borderRadius: 5,
                        }}
                      >
                        {acc.count}
                      </span>
                    </div>
                    <span style={{ color: "#71717A" }}>›</span>
                  </div>
                ))}
              </div>

              {/* Updated Green Matrix */}
              <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 4 }}>
                <div style={{ fontSize: 13.5, fontWeight: 700, color: "#4ADE80" }}>
                  ✓ Updated base matrix in chat (96 modified SKUs):
                </div>
                <div style={{ fontSize: 12.5, color: "#71717A" }}>
                  Here is the preview of your matrix with the new injected prices. You
                  can search any SKU or download the updated Excel.
                </div>
                <GreenExportMatrixCard
                  title="Export Data Client"
                  badge="Updated"
                  highlightGreenPrices
                />
                <div style={{ fontSize: 11, color: "#71717A" }}>
                  Price List and analysis saved to cloud
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PricebookShell>
  );
};

// ============================================================================
// SCENE 20: /executeProcess -> COMPARATIVE AUDIT & HEURISTIC SAFETY AUDIT
// ============================================================================
export const ServexPricebookExecuteScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const BASE = 300;
  const f = (frame / Math.max(120, durationInFrames)) * BASE;

  const opacity = interpolate(f, [0, 10, BASE - 10, BASE], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const scrollY = interpolate(f, [0, 40, 130, 180, 265, 300], [0, 0, 520, 520, 960, 960], {
    easing: easeInOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const cursorX = interpolate(f, [20, 160, 260], [1500, 1460, 1502], {
    easing: easeInOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cursorY = interpolate(f, [20, 160, 260], [540, 560, 585], {
    easing: easeInOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <PricebookShell
      opacity={opacity}
      scrollY={scrollY}
      cursorX={cursorX}
      cursorY={cursorY}
    >
      <div style={{ paddingTop: 22, display: "flex", flexDirection: "column", gap: 22 }}>
        <div style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
          <div style={{ width: 28 }} />
          <div style={{ flex: 1 }}>
            <GreenExportMatrixCard
              title="Export Data Client"
              badge="Updated"
              highlightGreenPrices
            />
            <div style={{ fontSize: 11, color: "#71717A", marginTop: 8 }}>
              Price List and analysis saved to cloud
            </div>
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "flex-end" }}>
          <div
            style={{
              backgroundColor: "#FFFFFF",
              color: "#111111",
              fontFamily: FONT_MONO,
              fontSize: 14.5,
              fontWeight: 700,
              padding: "11px 20px",
              borderRadius: 14,
              boxShadow: "0 10px 30px rgba(0,0,0,0.45)",
            }}
          >
            /executeProcess
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "flex-start", gap: 16, paddingBottom: 40 }}>
          <AlysaAvatar />
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 16 }}>
            <span style={{ fontFamily: FONT_MONO, fontSize: 11.5, color: "#52525B" }}>
              16:45
            </span>
            <div style={{ fontSize: 14.5, color: "#D4D4D8", lineHeight: 1.55 }}>
              <strong style={{ color: "#FFFFFF" }}>
                Starting matrix comparative audit
              </strong>{" "}
              (
              <span
                style={{
                  fontFamily: FONT_MONO,
                  backgroundColor: "#18181B",
                  padding: "1px 6px",
                  borderRadius: 4,
                }}
              >
                csv_raw
              </span>{" "}
              vs{" "}
              <span
                style={{
                  fontFamily: FONT_MONO,
                  backgroundColor: "#18181B",
                  padding: "1px 6px",
                  borderRadius: 4,
                }}
              >
                csv_new_raw
              </span>
              )... Analyzing differences in catalog, base prices, options, new
              additions, and discontinued products.
            </div>

            <div style={{ fontSize: 14.5, color: "#D4D4D8", lineHeight: 1.6 }}>
              <div>
                I have completed the{" "}
                <strong style={{ color: "#FFFFFF" }}>
                  matrix comparative audit
                </strong>{" "}
                (Step 1 of 2).
              </div>
              <div style={{ marginTop: 6 }}>
                Identified{" "}
                <strong style={{ color: "#FFFFFF" }}>
                  96 price/cell changes, 0 new products, and 0 discontinued products
                </strong>{" "}
                (99 models evaluated).
              </div>
              <div style={{ marginTop: 6 }}>
                Automatically starting{" "}
                <strong style={{ color: "#FFFFFF" }}>
                  Step 2 of 2: Master XML Injection
                </strong>{" "}
                while preserving CET structure and namespaces.
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
              {[
                { label: "PRICES / CELLS", val: "96", sub: "Modifications detected" },
                { label: "NEW PRODUCTS", val: "+0", sub: "Catalog additions" },
                { label: "DISCONTINUED", val: "-0", sub: "Catalog removals" },
                { label: "MODELS EVALUATED", val: "99", sub: "Common catalog SKUs" },
              ].map((c) => (
                <div
                  key={c.label}
                  style={{
                    backgroundColor: "rgba(12,12,15,0.94)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: 10,
                    padding: "14px 16px",
                  }}
                >
                  <div
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 10.5,
                      color: "#71717A",
                      marginBottom: 8,
                    }}
                  >
                    {c.label}
                  </div>
                  <div
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 22,
                      fontWeight: 700,
                      color: "#FFFFFF",
                      marginBottom: 4,
                    }}
                  >
                    {c.val}
                  </div>
                  <div style={{ fontSize: 11.5, color: "#71717A" }}>{c.sub}</div>
                </div>
              ))}
            </div>

            <div style={{ fontSize: 16, fontWeight: 700, color: "#FFFFFF" }}>
              1. Matrix Comparative Audit (Cell-by-Cell Discrepancies)
            </div>
            <div style={{ fontSize: 13, color: "#A1A1AA" }}>
              Deterministic cell-by-cell comparison between the original base matrix
              and the updated price catalog.
            </div>

            <div
              style={{
                backgroundColor: "rgba(10,10,13,0.96)",
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: 12,
                padding: 16,
                display: "flex",
                flexDirection: "column",
                gap: 12,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 11.5,
                    color: "#A1A1AA",
                    letterSpacing: "0.08em",
                  }}
                >
                  COMPARISON STATUS &amp; DISCREPANCY MATRIX
                </span>
                <span
                  style={{
                    backgroundColor: "#FFFFFF",
                    color: "#111111",
                    fontFamily: FONT_MONO,
                    fontSize: 11.5,
                    fontWeight: 700,
                    padding: "4px 10px",
                    borderRadius: 6,
                  }}
                >
                  ⓘ xml_actualizer_raw Updated (96)
                </span>
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div style={{ display: "flex", gap: 8 }}>
                  <span
                    style={{
                      backgroundColor: "#FFFFFF",
                      color: "#111111",
                      fontSize: 12,
                      fontWeight: 700,
                      padding: "5px 12px",
                      borderRadius: 7,
                    }}
                  >
                    ⊞ Discrepancies (96)
                  </span>
                  <span
                    style={{
                      backgroundColor: "#141418",
                      color: "#A1A1AA",
                      border: "1px solid #27272A",
                      fontSize: 12,
                      padding: "5px 12px",
                      borderRadius: 7,
                    }}
                  >
                    ⊕ Added (+0)
                  </span>
                  <span
                    style={{
                      backgroundColor: "#141418",
                      color: "#A1A1AA",
                      border: "1px solid #27272A",
                      fontSize: 12,
                      padding: "5px 12px",
                      borderRadius: 7,
                    }}
                  >
                    ⊖ Removed (-0)
                  </span>
                </div>
                <div
                  style={{
                    width: 240,
                    height: 30,
                    borderRadius: 7,
                    backgroundColor: "#08080A",
                    border: "1px solid #27272A",
                    padding: "0 10px",
                    display: "flex",
                    alignItems: "center",
                    fontSize: 12,
                    color: "#52525B",
                  }}
                >
                  🔍 Search SKU or column...
                </div>
              </div>

              <div
                style={{
                  borderRadius: 9,
                  border: "1px solid rgba(255,255,255,0.08)",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1.2fr 1fr 1fr 1fr 0.7fr",
                    padding: "9px 14px",
                    backgroundColor: "#08080B",
                    fontFamily: FONT_MONO,
                    fontSize: 10.5,
                    color: "#71717A",
                  }}
                >
                  <span>MODEL # (SKU)</span>
                  <span>FIELD / OPTION</span>
                  <span>PREVIOUS BASE</span>
                  <span>NEW VALUE</span>
                  <span>VARIATION</span>
                </div>
                {DISCREPANCY_ROWS.map((d) => (
                  <div
                    key={d.sku}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1.2fr 1fr 1fr 1fr 0.7fr",
                      padding: "9px 14px",
                      borderTop: "1px solid rgba(255,255,255,0.05)",
                      fontFamily: FONT_MONO,
                      fontSize: 12,
                    }}
                  >
                    <span style={{ fontWeight: 700, color: "#FFFFFF" }}>{d.sku}</span>
                    <span style={{ color: "#A1A1AA" }}>{d.field}</span>
                    <span style={{ color: "#71717A" }}>{d.prev}</span>
                    <span style={{ fontWeight: 700, color: "#FFFFFF" }}>
                      {d.next}
                    </span>
                    <span
                      style={{
                        color: d.pos ? "#4ADE80" : "#F87171",
                        fontWeight: 600,
                      }}
                    >
                      {d.pos ? "↗" : "↘"} {d.delta}
                    </span>
                  </div>
                ))}
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: 11.5,
                  color: "#71717A",
                }}
              >
                <span>
                  Showing <strong style={{ color: "#FFFFFF" }}>6</strong> of{" "}
                  <strong style={{ color: "#FFFFFF" }}>96</strong> discrepancies
                </span>
                <span style={{ fontFamily: FONT_MONO, color: "#E4E4E7" }}>
                  ‹ &nbsp; 3 / 16 &nbsp; ›
                </span>
              </div>
            </div>

            <div
              style={{
                fontSize: 16,
                fontWeight: 700,
                color: "#FFFFFF",
                marginTop: 6,
              }}
            >
              2. Anomaly &amp; Inconsistency Detection (Heuristic Audit)
            </div>
            <div style={{ fontSize: 13, color: "#A1A1AA" }}>
              Automatic identification of extreme price jumps, $0 values, empty cells,
              and potential typographical errors across the updated matrix.
            </div>

            <div
              style={{
                backgroundColor: "rgba(10,10,13,0.96)",
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: 12,
                padding: 18,
                display: "flex",
                flexDirection: "column",
                gap: 14,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 11.5,
                    color: "#A1A1AA",
                    letterSpacing: "0.08em",
                  }}
                >
                  INTEGRITY &amp; COMMERCIAL HEURISTICS
                </span>
                <span
                  style={{
                    backgroundColor: "#FFFFFF",
                    color: "#111111",
                    fontFamily: FONT_MONO,
                    fontSize: 11.5,
                    fontWeight: 700,
                    padding: "4px 10px",
                    borderRadius: 6,
                  }}
                >
                  100% Safe Catalog
                </span>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(4, 1fr)",
                  gap: 12,
                }}
              >
                {[
                  { label: "TOTAL INCONSISTENCIES", val: "0", sub: "Atypical cases" },
                  {
                    label: "CRITICAL RISK",
                    val: "0",
                    sub: "$0 prices or drops > 40%",
                  },
                  {
                    label: "WARNINGS",
                    val: "0",
                    sub: "Increases > 100% or empty",
                  },
                  {
                    label: "AI ASSESSMENT",
                    val: "Reliable",
                    sub: "Catalog Heuristics",
                  },
                ].map((h) => (
                  <div
                    key={h.label}
                    style={{
                      backgroundColor: "rgba(255,255,255,0.02)",
                      border: "1px solid rgba(255,255,255,0.08)",
                      borderRadius: 10,
                      padding: "12px 14px",
                    }}
                  >
                    <div
                      style={{
                        fontFamily: FONT_MONO,
                        fontSize: 10,
                        color: "#71717A",
                        marginBottom: 8,
                      }}
                    >
                      {h.label}
                    </div>
                    <div
                      style={{
                        fontSize: 22,
                        fontWeight: 700,
                        color: "#FFFFFF",
                        marginBottom: 4,
                      }}
                    >
                      {h.val}
                    </div>
                    <div style={{ fontSize: 11, color: "#71717A" }}>{h.sub}</div>
                  </div>
                ))}
              </div>

              <div
                style={{
                  borderTop: "1px solid rgba(255,255,255,0.08)",
                  paddingTop: 12,
                  fontSize: 12.5,
                  color: "#A1A1AA",
                }}
              >
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 11.5,
                    fontWeight: 700,
                    color: "#FFFFFF",
                    marginBottom: 4,
                  }}
                >
                  ✓ CERTIFIED INTEGRITY AUDIT
                </div>
                No anomalous values or commercial inconsistencies were detected. All
                updated prices, options, and cells comply with expected catalog
                margins and rules.
              </div>
            </div>
          </div>
        </div>
      </div>
    </PricebookShell>
  );
};

// ============================================================================
// SCENE 21: XML INJECTION DELIVERABLES, CERTIFIED MATRIX & QR SUPPORT CARD
// ============================================================================
export const ServexPricebookOutputScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const BASE = 300;
  const f = (frame / Math.max(120, durationInFrames)) * BASE;

  const opacity = interpolate(f, [0, 10, BASE - 10, BASE], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const scrollY = interpolate(f, [0, 75, 195, 300], [0, 0, 560, 560], {
    easing: easeInOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const cursorX = interpolate(f, [20, 160, 260], [1146, 1510, 1146], {
    easing: easeInOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cursorY = interpolate(f, [20, 160, 260], [320, 500, 650], {
    easing: easeInOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <PricebookShell
      opacity={opacity}
      scrollY={scrollY}
      cursorX={cursorX}
      cursorY={cursorY}
    >
      <div
        style={{
          paddingTop: 26,
          display: "flex",
          alignItems: "flex-start",
          gap: 16,
          paddingBottom: 60,
        }}
      >
        <AlysaAvatar />
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 16 }}>
          <span style={{ fontFamily: FONT_MONO, fontSize: 11.5, color: "#52525B" }}>
            16:45
          </span>
          <div style={{ fontSize: 14, color: "#D4D4D8", lineHeight: 1.55 }}>
            Starting{" "}
            <strong style={{ color: "#FFFFFF" }}>
              precise injection of 96 modifications
            </strong>{" "}
            (96 price/option changes, 0 new SKUs, 0 discontinued SKUs) into the
            original master XML tree... Preserving 100% of the structure,
            namespaces, and commercial tags.
          </div>

          <div style={{ fontSize: 15, color: "#D4D4D8" }}>
            <strong style={{ color: "#FFFFFF" }}>
              XML Catalog Updated — 96 changes
            </strong>{" "}
            injected into <strong style={{ color: "#FFFFFF" }}>DWD.XML</strong> (0
            DOM errors · 100% CET Certified · 99 SKUs).
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            <div
              style={{
                backgroundColor: "rgba(12,12,15,0.94)",
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: 12,
                padding: 18,
              }}
            >
              <div style={{ fontSize: 14, fontWeight: 700, color: "#FFFFFF" }}>
                XML Catalog
              </div>
              <div style={{ fontSize: 12, color: "#71717A", marginBottom: 14 }}>
                CET Designer XML
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <span
                  style={{
                    padding: "7px 14px",
                    borderRadius: 8,
                    border: "1px solid #27272A",
                    backgroundColor: "#141418",
                    fontSize: 12.5,
                    fontWeight: 600,
                    color: "#E4E4E7",
                  }}
                >
                  XML &amp; Matrix Review
                </span>
                <span
                  style={{
                    padding: "7px 14px",
                    borderRadius: 8,
                    border: "1px solid #27272A",
                    backgroundColor: "#141418",
                    fontSize: 12.5,
                    fontWeight: 600,
                    color: "#E4E4E7",
                  }}
                >
                  Download .XML
                </span>
              </div>
            </div>

            <div
              style={{
                backgroundColor: "rgba(12,12,15,0.94)",
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: 12,
                padding: 18,
              }}
            >
              <div style={{ fontSize: 14, fontWeight: 700, color: "#FFFFFF" }}>
                Price Matrix
              </div>
              <div style={{ fontSize: 12, color: "#71717A", marginBottom: 14 }}>
                Updated Excel workbook
              </div>
              <span
                style={{
                  display: "inline-block",
                  padding: "7px 16px",
                  borderRadius: 8,
                  backgroundColor: "#FFFFFF",
                  fontSize: 12.5,
                  fontWeight: 700,
                  color: "#111111",
                }}
              >
                Download .XLSX
              </span>
            </div>

            <div
              style={{
                backgroundColor: "rgba(12,12,15,0.94)",
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: 12,
                padding: 18,
              }}
            >
              <div style={{ fontSize: 14, fontWeight: 700, color: "#FFFFFF" }}>
                Audit Discrepancies
              </div>
              <div style={{ fontSize: 12, color: "#71717A", marginBottom: 14 }}>
                Cell-by-cell diff log
              </div>
              <span
                style={{
                  display: "inline-block",
                  padding: "7px 14px",
                  borderRadius: 8,
                  border: "1px solid #27272A",
                  backgroundColor: "#141418",
                  fontSize: 12.5,
                  fontWeight: 600,
                  color: "#E4E4E7",
                }}
              >
                Export Discrepancies (.csv)
              </span>
            </div>

            <div
              style={{
                backgroundColor: "rgba(12,12,15,0.94)",
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: 12,
                padding: 18,
              }}
            >
              <div style={{ fontSize: 14, fontWeight: 700, color: "#FFFFFF" }}>
                Client Audit Report
              </div>
              <div style={{ fontSize: 12, color: "#71717A", marginBottom: 14 }}>
                Executive audit PDF
              </div>
              <span
                style={{
                  display: "inline-block",
                  padding: "7px 14px",
                  borderRadius: 8,
                  border: "1px solid #27272A",
                  backgroundColor: "#141418",
                  fontSize: 12.5,
                  fontWeight: 600,
                  color: "#E4E4E7",
                }}
              >
                Download Audit .PDF
              </span>
            </div>
          </div>

          <div
            style={{
              fontSize: 13.5,
              fontWeight: 700,
              color: "#4ADE80",
              marginTop: 4,
            }}
          >
            ✓ Certified XML Matrix ready for CET (99 SKUs):
          </div>
          <div style={{ fontSize: 12.5, color: "#71717A" }}>
            This preview is generated directly from the injected and validated{" "}
            <strong style={{ color: "#FFFFFF" }}>Certified XML</strong> file, ready
            to load into <strong style={{ color: "#FFFFFF" }}>CET Designer</strong>.
          </div>

          <GreenExportMatrixCard
            title="Certified XML Matrix"
            badge="Ready for CET"
          />

          <div
            style={{
              backgroundColor: "rgba(12,12,15,0.96)",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: 14,
              padding: "22px 24px",
              display: "flex",
              flexDirection: "column",
              gap: 14,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 24,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
                <SupportQrBadge />
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <div
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 10.5,
                      letterSpacing: "0.14em",
                      color: "#71717A",
                    }}
                  >
                    SERVEX COPILOT SUPPORT · GLYNNE
                  </div>
                  <div
                    style={{
                      fontSize: 16,
                      fontStyle: "italic",
                      color: "#E4E4E7",
                    }}
                  >
                    &quot;Precision at the source is freedom in the outcome.&quot;
                  </div>
                  <div style={{ fontSize: 12.5, color: "#71717A" }}>
                    Questions about any format?
                  </div>
                </div>
              </div>

              <div
                style={{
                  padding: "9px 18px",
                  borderRadius: 9,
                  backgroundColor: "#FFFFFF",
                  color: "#111111",
                  fontSize: 13,
                  fontWeight: 700,
                  whiteSpace: "nowrap",
                }}
              >
                ✉ Access Support
              </div>
            </div>

            <div
              style={{
                borderTop: "1px solid rgba(255,255,255,0.06)",
                paddingTop: 10,
                textAlign: "center",
                fontFamily: FONT_MONO,
                fontSize: 10.5,
                color: "#71717A",
              }}
            >
              <strong style={{ color: "#D4D4D8" }}>
                EXCLUSIVE TO SERVEX COPILOT
              </strong>{" "}
              · Private operational tool; session-isolated processing.
            </div>
          </div>
        </div>
      </div>
    </PricebookShell>
  );
};

export const ServexPricebookReconcilerScene = ServexPricebookUploadScene;
