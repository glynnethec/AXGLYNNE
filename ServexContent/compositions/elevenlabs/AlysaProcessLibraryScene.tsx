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

const BASE = 480;
const easeOut = Easing.bezier(0.22, 1, 0.36, 1);
const easeInOut = Easing.bezier(0.45, 0, 0.2, 1);
const FONT_SANS = 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
const FONT_MONO = '"SFMono-Regular", ui-monospace, Menlo, Monaco, Consolas, monospace';

interface ProcessCardData {
  id: string;
  file: string;
  status: "COMPLETED" | "INGESTED" | "AUDITED";
  active?: boolean;
  tooltip: string;
}

const PROCESS_CARDS: ProcessCardData[] = [
  { id: "p1", file: "WBS.XML.xml", status: "COMPLETED", active: true, tooltip: "WBS.XML.xml — Completed" },
  { id: "p2", file: "DWS.XML.xml", status: "INGESTED", tooltip: "DWS.XML.xml — Ingested" },
  { id: "p3", file: "WBS.XML.xml", status: "AUDITED", tooltip: "WBS.XML.xml — Audited" },
  { id: "p4", file: "LES-012626.xml", status: "COMPLETED", tooltip: "LES-012626.xml — Completed" },
  { id: "p5", file: "WBS.XML.xml", status: "COMPLETED", tooltip: "WBS.XML.xml — Completed" },
  { id: "p6", file: "ACD.XML.xml", status: "INGESTED", tooltip: "ACD.XML.xml — Ingested" },
  { id: "p7", file: "MGO.XML.xml", status: "COMPLETED", tooltip: "MGO.XML.xml — Completed" },
  { id: "p8", file: "WBO.XML.xml", status: "COMPLETED", tooltip: "WBO.XML.xml — Completed" },
  { id: "p9", file: "WBS.XML.xml", status: "COMPLETED", tooltip: "WBS.XML.xml — Completed" },
];

const OPTION_CHIPS: string[] = [
  "AC · Armcap Selection (+$402)",
  "APU · Black Urethane Armpads (+$68)",
  "C · With Front Casters (+$105)",
  "CAC · Arctic White Solid Surface (+$232)",
  "CLC · Luna Concrete Solid Surface (+$232)",
  "CLS · Luna Storm Solid Surface (+$232)",
  "COM · Customer's Own Material (+$94)",
  "CPU · Black Polyurethane (+$136)",
  "EK · Knife Edge (+$26)",
  "F04 · With Casters (+$73)",
  "GRD10 · Grade 10 (+$497)",
  "GRD3 · Grade 3 (+$94)",
  "GRD4 · Grade 4 (+$112)",
  "GRD5 · Grade 5 (+$134)",
  "GRD6 · Grade 6 (+$167)",
  "GRD7 · Grade 7 (+$215)",
  "GRD8 · Grade 8 (+$280)",
  "GRD9 · Grade 9 (+$373)",
  "P01 · Includes 1 grounded AC, 1 USB-A and 1 USB-C (+$222)",
  "P02 · Includes 1 grounded AC, 1 USB-A and 1 USB-C (+$222)",
  "PWC5 · Includes 1 grounded AC, 1 USB-A and 1 USB-C (+$222)",
  "PWT7 · Includes 1 grounded AC, 1 USB-A and 1 USB-C (+$222)",
  "SCS · Chrome (+$135)",
  "SS · Solid Surface Finishes (+$674)",
  "ST · Swivel Tablet Selection (+$467)",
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

const GridIcon: React.FC<{ color?: string; size?: number }> = ({
  color = "#52525B",
  size = 18,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.7">
    <rect x="3" y="3" width="7" height="7" rx="1" />
    <rect x="14" y="3" width="7" height="7" rx="1" />
    <rect x="3" y="14" width="7" height="7" rx="1" />
    <rect x="14" y="14" width="7" height="7" rx="1" />
  </svg>
);

const CornerBrackets: React.FC<{ bright?: boolean }> = ({ bright = false }) => {
  const col = bright ? "rgba(255,255,255,0.72)" : "rgba(255,255,255,0.28)";
  const common: React.CSSProperties = {
    position: "absolute",
    width: 12,
    height: 12,
    pointerEvents: "none",
  };
  return (
    <>
      <span style={{ ...common, top: 0, left: 0, borderTop: `1.5px solid ${col}`, borderLeft: `1.5px solid ${col}` }} />
      <span style={{ ...common, top: 0, right: 0, borderTop: `1.5px solid ${col}`, borderRight: `1.5px solid ${col}` }} />
      <span style={{ ...common, bottom: 0, left: 0, borderBottom: `1.5px solid ${col}`, borderLeft: `1.5px solid ${col}` }} />
      <span style={{ ...common, bottom: 0, right: 0, borderBottom: `1.5px solid ${col}`, borderRight: `1.5px solid ${col}` }} />
    </>
  );
};

export const AlysaProcessLibraryScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const safeDuration = Math.max(120, durationInFrames);
  const f = (frame / safeDuration) * BASE;

  const sceneOpacity = interpolate(f, [0, 12, BASE - 16, BASE], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Timeline (BASE = 480):
  // 0..76:    Chat finale -> cursor glides to left sidebar 4-square Grid icon (34, 240), popover "Process & Catalog History" appears, clicks (f=62..74)
  // 76..254:  "Historial de Procesos & Catálogos (11 PROCESOS)" 3x3 grid!
  //           Cursor hovers over DWS.XML.xml (INGRESADO, f=105..145) -> WBS.XML.xml (AUDITADO, glowing topography! f=145..205) -> clicks LES-012626.xml (TERMINADO, f=240..252)
  // 254..432: Centered Process Dossier Modal ("PROC #8 · LES-012626.xml · 532 modelos · 2995 features · 17.205 opciones")
  // 432..480: Cursor clicks ✕ to return to the full 11-process library grid -> smooth fade out

  const inLibrary = f >= 76;
  const showSidebarPopover = f >= 24 && f < 76;
  const dossierOpen = f >= 254 && f < 442;

  const librarySpring = spring({
    frame: Math.max(0, f - 76),
    fps,
    config: { damping: 22, stiffness: 155 },
  });

  const dossierEnter = spring({
    frame: Math.max(0, f - 254),
    fps,
    config: { damping: 22, stiffness: 170 },
  });
  const dossierExit = interpolate(f, [434, 444], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dossierOpacity = dossierOpen ? Math.min(dossierEnter, dossierExit) : 0;

  // Which card is hovered inside the 3x3 grid (0..8)
  const hoveredCardIdx = !inLibrary || dossierOpen
    ? -1
    : f >= 104 && f < 148
    ? 1 // DWS.XML.xml (INGRESADO)
    : f >= 148 && f < 210
    ? 2 // WBS.XML.xml (AUDITADO) — bright glowing topography!
    : f >= 210 && f < 254
    ? 3 // LES-012626.xml (TERMINADO)
    : -1;

  // Exact cursor coordinates across the 4 beats
  // Sidebar Grid icon center: (34, 240)
  // Grid card centers (grid left=140, width=1712, 3 cols gap=26 -> colWidth=553):
  //   Col 0 center X = 140 + 276 = 416
  //   Col 1 center X = 140 + 553 + 26 + 276 = 995
  //   Col 2 center X = 140 + 1106 + 52 + 276 = 1574
  //   Row 0 center Y = 148 + 142 = 290
  //   Row 1 center Y = 148 + 284 + 26 + 142 = 600
  // Dossier Modal close `✕` center: modal left=400, width=1120 -> right=1520; padding=22; close btn 32x32 at top-right -> (1482, 166)
  let cursorX = 780;
  let cursorY = 390;
  let isClicking = false;

  if (f < 76) {
    const p = interpolate(f, [6, 36], [0, 1], { easing: easeInOut, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    cursorX = interpolate(p, [0, 1], [780, 34]);
    cursorY = interpolate(p, [0, 1], [390, 240]);
    isClicking = f >= 62 && f < 74;
  } else if (f < 148) {
    const p = interpolate(f, [84, 118], [0, 1], { easing: easeInOut, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    cursorX = interpolate(p, [0, 1], [34, 995]);
    cursorY = interpolate(p, [0, 1], [240, 290]);
  } else if (f < 210) {
    const p = interpolate(f, [148, 174], [0, 1], { easing: easeInOut, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    cursorX = interpolate(p, [0, 1], [995, 1520]);
    cursorY = interpolate(p, [0, 1], [290, 275]);
  } else if (f < 254) {
    const p = interpolate(f, [210, 236], [0, 1], { easing: easeInOut, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    cursorX = interpolate(p, [0, 1], [1520, 416]);
    cursorY = interpolate(p, [0, 1], [275, 600]);
    isClicking = f >= 242 && f < 252;
  } else if (f < 444) {
    const p = interpolate(f, [388, 424], [0, 1], { easing: easeInOut, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    cursorX = interpolate(p, [0, 1], [416, 1482]);
    cursorY = interpolate(p, [0, 1], [600, 166]);
    isClicking = f >= 428 && f < 440;
  } else {
    cursorX = 1482;
    cursorY = 166;
  }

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
          padding: "20px 0 24px",
          zIndex: 40,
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
            <SparklesIcon color={inLibrary ? "#52525B" : "#FFFFFF"} size={20} />
            {/* 4-Square Process Grid Icon (center = 34, 240) */}
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: 8,
                backgroundColor: inLibrary || showSidebarPopover ? "rgba(255,255,255,0.12)" : "transparent",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <GridIcon color={inLibrary || showSidebarPopover ? "#FFFFFF" : "#52525B"} size={18} />
            </div>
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

      {/* ================================================================= */}
      {/* VIEW A (f < 76): END OF CHAT + SIDEBAR POPOVER "STEP 2 · GRID"    */}
      {/* ================================================================= */}
      {!inLibrary && (
        <div style={{ position: "absolute", left: 68, right: 0, top: 0, bottom: 0 }}>
          <div style={{ position: "absolute", inset: 0, opacity: 0.34, pointerEvents: "none" }}>
            <Topography
              lightMode={false}
              color="#63666E"
              lineCount={18}
              lineWidth={0.9}
              elevation={0.85}
              foreground={0.28}
              tilt={72}
              speed={0.06}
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

          <div
            style={{
              width: 1020,
              margin: "92px auto 0",
              display: "flex",
              flexDirection: "column",
              gap: 18,
              position: "relative",
              zIndex: 10,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: FONT_MONO, fontSize: 11, letterSpacing: "0.09em", color: "#A1A1AA" }}>
                INTEGRITY &amp; COMMERCIAL HEURISTICS
              </span>
              <span style={{ backgroundColor: "#FFFFFF", color: "#09090B", fontFamily: FONT_MONO, fontSize: 11, fontWeight: 700, padding: "4px 11px", borderRadius: 6 }}>
                100% Safe Catalog
              </span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
              {[
                { k: "TOTAL INCONSISTENCIES", v: "0", s: "Atypical cases" },
                { k: "CRITICAL RISK", v: "0", s: "$0 prices or drops > 40%" },
                { k: "WARNINGS", v: "0", s: "Increases > 100% or empty" },
                { k: "AI ASSESSMENT", v: "Reliable", s: "Catalog Heuristics" },
              ].map((m) => (
                <div key={m.k} style={{ backgroundColor: "rgba(12,12,16,0.92)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, padding: "14px 16px" }}>
                  <div style={{ fontFamily: FONT_MONO, fontSize: 10, color: "#71717A" }}>{m.k}</div>
                  <div style={{ fontFamily: FONT_MONO, fontSize: 20, fontWeight: 700, color: "#FFFFFF", marginTop: 4 }}>{m.v}</div>
                  <div style={{ fontSize: 11, color: "#71717A", marginTop: 2 }}>{m.s}</div>
                </div>
              ))}
            </div>
            <div style={{ fontSize: 15, color: "#D4D4D8", marginTop: 10 }}>
              <strong style={{ color: "#FFFFFF" }}>XML Catalog Updated — 108 changes</strong> injected into{" "}
              <strong style={{ color: "#FFFFFF" }}>WBS.XML</strong> (0 DOM errors · 100% CET Certified · 68 SKUs).
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              {[
                { t: "XML Catalog", s: "CET Designer XML", b: ["XML & Matrix Review", "Download .XML"] },
                { t: "Price Matrix", s: "Updated Excel workbook", b: ["Download .XLSX"] },
                { t: "Audit Discrepancies", s: "Cell-by-cell diff log", b: ["Export Discrepancies (.csv)"] },
                { t: "Client Audit Report", s: "Executive audit PDF", b: ["Download Audit .PDF"] },
              ].map((c) => (
                <div key={c.t} style={{ backgroundColor: "rgba(12,12,16,0.94)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 12, padding: "18px 20px", display: "flex", flexDirection: "column", gap: 12 }}>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 700, color: "#FFFFFF" }}>{c.t}</div>
                    <div style={{ fontSize: 12, color: "#71717A" }}>{c.s}</div>
                  </div>
                  <div style={{ display: "flex", gap: 8 }}>
                    {c.b.map((btn) => (
                      <span key={btn} style={{ border: "1px solid rgba(255,255,255,0.18)", backgroundColor: "#141418", color: "#FFFFFF", borderRadius: 8, padding: "6px 12px", fontSize: 12 }}>
                        {btn}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Exact Sidebar Popover Card ("● STEP 2 | GRID — Process & Catalog History") */}
          {showSidebarPopover && (
            <div
              style={{
                position: "absolute",
                left: 16,
                top: 168,
                width: 280,
                backgroundColor: "#0C0C10",
                border: "1px solid rgba(255,255,255,0.16)",
                borderRadius: 12,
                padding: "16px 18px",
                boxShadow: "0 24px 70px rgba(0,0,0,0.85)",
                display: "flex",
                flexDirection: "column",
                gap: 10,
                zIndex: 35,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: FONT_MONO, fontSize: 10.5 }}>
                <span style={{ color: "#FFFFFF", fontWeight: 700 }}>● STEP 2</span>
                <span style={{ color: "#52525B", letterSpacing: "0.1em" }}>GRID</span>
              </div>
              <div style={{ fontSize: 14.5, fontWeight: 700, color: "#FFFFFF" }}>Process &amp; Catalog History</div>
              <div style={{ fontSize: 12, lineHeight: 1.5, color: "#A1A1AA" }}>
                Central grid of catalogs and processes. Select any card to inspect its dossier, open Export Data Client, or access Certified XML once validated.
              </div>
              <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: 10, display: "flex", justifyContent: "space-between", fontFamily: FONT_MONO, fontSize: 11.5, color: "#D4D4D8" }}>
                <span>Open Process Grid</span>
                <span>→</span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ================================================================= */}
      {/* VIEW B (f >= 76): HISTORIAL DE PROCESOS & CATÁLOGOS (11 PROCESOS) */}
      {/* ================================================================= */}
      {inLibrary && (
        <div
          style={{
            position: "absolute",
            left: 68,
            right: 0,
            top: 0,
            bottom: 0,
            display: "flex",
            flexDirection: "column",
            backgroundColor: "#060608",
            opacity: librarySpring,
          }}
        >
          {/* Top Bar */}
          <div
            style={{
              height: 58,
              padding: "0 24px",
              borderBottom: "1px solid rgba(255,255,255,0.08)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              backgroundColor: "#08080A",
              flexShrink: 0,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <span style={{ border: "1px solid rgba(255,255,255,0.14)", backgroundColor: "#111114", borderRadius: 8, padding: "6px 13px", fontSize: 12.5, color: "#E4E4E7" }}>
                ← Back
              </span>
              <span style={{ width: 30, height: 30, borderRadius: 7, backgroundColor: "#FFFFFF", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                <GridIcon color="#09090B" size={16} />
              </span>
              <span style={{ fontSize: 15, fontWeight: 700, color: "#FFFFFF" }}>
                Process &amp; Catalog History
              </span>
              <span style={{ backgroundColor: "#FFFFFF", color: "#09090B", fontFamily: FONT_MONO, fontSize: 10.5, fontWeight: 800, padding: "3px 9px", borderRadius: 5, letterSpacing: "0.06em" }}>
                11 PROCESSES
              </span>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ border: "1px solid rgba(255,255,255,0.14)", backgroundColor: "#111114", borderRadius: 8, padding: "6px 13px", fontSize: 12.5, color: "#E4E4E7" }}>
                ↻ Sync
              </span>
              <span style={{ border: "1px solid rgba(255,255,255,0.1)", backgroundColor: "#0D0D10", borderRadius: 8, padding: "6px 13px", fontSize: 12, color: "#A1A1AA" }}>
                ⛁ Active RLS Vault
              </span>
            </div>
          </div>

          {/* Search + Status Filter Tabs */}
          <div
            style={{
              height: 58,
              padding: "0 24px",
              borderBottom: "1px solid rgba(255,255,255,0.06)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexShrink: 0,
            }}
          >
            <div style={{ width: 460, height: 34, backgroundColor: "#0B0B0E", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 8, padding: "0 14px", display: "flex", alignItems: "center", fontSize: 12.5, color: "#52525B" }}>
              Q Search catalog, code, phase, changes, or AI report...
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ backgroundColor: "#FFFFFF", color: "#09090B", borderRadius: 7, padding: "7px 14px", fontSize: 12, fontWeight: 700 }}>
                All (11)
              </span>
              <span style={{ backgroundColor: "#111114", border: "1px solid rgba(255,255,255,0.12)", color: "#D4D4D8", borderRadius: 7, padding: "7px 14px", fontSize: 12 }}>
                Completed · Phase 4 (8)
              </span>
              <span style={{ backgroundColor: "#111114", border: "1px solid rgba(255,255,255,0.12)", color: "#D4D4D8", borderRadius: 7, padding: "7px 14px", fontSize: 12 }}>
                In Progress · Phases 1-3 (3)
              </span>
              <span style={{ backgroundColor: "#111114", border: "1px solid rgba(255,255,255,0.12)", color: "#A1A1AA", borderRadius: 7, padding: "7px 14px", fontSize: 12 }}>
                Event Log (0)
              </span>
            </div>
          </div>

          {/* 3x3 PROCESS CARDS GRID */}
          <div
            style={{
              flex: 1,
              padding: "32px 72px",
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gridTemplateRows: "repeat(3, 284px)",
              gap: 26,
              overflow: "hidden",
            }}
          >
            {PROCESS_CARDS.map((card, idx) => {
              const isHovered = idx === hoveredCardIdx;
              const isTerminado = card.status === "COMPLETED";

              return (
                <div
                  key={card.id}
                  style={{
                    position: "relative",
                    backgroundColor: isHovered ? "#0E0E13" : "#09090C",
                    padding: "24px 26px",
                    boxSizing: "border-box",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    overflow: "hidden",
                  }}
                >
                  {/* Subtle wavy lines on resting cards + full animated Topography on EVERY hovered card */}
                  {isHovered ? (
                    <div style={{ position: "absolute", inset: 0, opacity: 0.9, pointerEvents: "none" }}>
                      <Topography
                        lightMode={false}
                        color="#D4D4D8"
                        lineCount={16}
                        lineWidth={1.1}
                        elevation={1.1}
                        foreground={0.3}
                        tilt={48}
                        speed={0.08}
                        direction="right"
                        glow={0}
                        depthOfField={0}
                        fog={0.15}
                        mouseInteraction={false}
                        intro={false}
                        scale={0.85}
                        opacity={0.75}
                        markers="none"
                        style={{ width: "100%", height: "100%" }}
                      />
                    </div>
                  ) : (
                    <svg
                      viewBox="0 0 550 280"
                      preserveAspectRatio="none"
                      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: isHovered ? 0.22 : 0.1, pointerEvents: "none" }}
                    >
                      {[45, 95, 145, 195, 240].map((y) => (
                        <path
                          key={y}
                          d={`M 0 ${y} Q 140 ${y - 24}, 275 ${y} T 550 ${y}`}
                          fill="none"
                          stroke="#A1A1AA"
                          strokeWidth="1"
                        />
                      ))}
                    </svg>
                  )}

                  <CornerBrackets bright={isHovered || card.active} />

                  {/* Card Top Row: Status Pill + ACTIVA ↗ */}
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", position: "relative", zIndex: 5 }}>
                    <span
                      style={{
                        backgroundColor: isTerminado ? "#FFFFFF" : "#111116",
                        color: isTerminado ? "#09090B" : "#D4D4D8",
                        border: isTerminado ? "1px solid #FFFFFF" : "1px solid rgba(255,255,255,0.22)",
                        fontFamily: FONT_MONO,
                        fontSize: 10.5,
                        fontWeight: 800,
                        letterSpacing: "0.08em",
                        padding: "5px 11px",
                        borderRadius: 5,
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 6,
                      }}
                    >
                      <span>{isTerminado ? "✓" : "◷"}</span>
                      <span>{card.status}</span>
                    </span>

                    <span style={{ fontFamily: FONT_MONO, fontSize: 11, color: card.active ? "#A1A1AA" : "#52525B", display: "inline-flex", alignItems: "center", gap: 6 }}>
                      {card.active && <span>ACTIVE</span>}
                      <span>↗</span>
                    </span>
                  </div>

                  {/* Hover tooltip badge in center (exact match to lib_05 & lib_06!) */}
                  {isHovered && (
                    <div
                      style={{
                        alignSelf: "center",
                        backgroundColor: "rgba(18, 18, 22, 0.94)",
                        border: "1px solid rgba(255,255,255,0.18)",
                        borderRadius: 6,
                        padding: "5px 12px",
                        fontSize: 12,
                        color: "#FFFFFF",
                        position: "relative",
                        zIndex: 6,
                      }}
                    >
                      {card.tooltip}
                    </div>
                  )}

                  {/* Card Bottom Filename */}
                  <div style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 500, color: "#FFFFFF", position: "relative", zIndex: 5 }}>
                    {card.file}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* PROCESS DOSSIER MODAL (PROC #8 · LES-012626.xml · lib_07/08)      */}
      {/* ================================================================= */}
      {dossierOpacity > 0.01 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: `rgba(0, 0, 0, ${dossierOpacity * 0.82})`,
            backdropFilter: `blur(${dossierOpacity * 6}px)`,
            zIndex: 55,
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 400,
              top: 130,
              width: 1120,
              backgroundColor: "#0A0A0D",
              border: "1px solid rgba(255,255,255,0.18)",
              borderRadius: 14,
              padding: "22px 24px",
              boxSizing: "border-box",
              boxShadow: "0 40px 120px rgba(0,0,0,0.92)",
              display: "flex",
              flexDirection: "column",
              gap: 18,
              opacity: dossierOpacity,
              transform: `scale(${interpolate(dossierOpacity, [0, 1], [0.95, 1])})`,
            }}
          >
            {/* Header Row: PROC #8 + File Meta + Action Buttons + Close ✕ */}
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 16 }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
                <div
                  style={{
                    width: 48,
                    height: 48,
                    backgroundColor: "#FFFFFF",
                    color: "#09090B",
                    borderRadius: 8,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: FONT_MONO,
                    fontSize: 10.5,
                    fontWeight: 800,
                    lineHeight: 1.15,
                    flexShrink: 0,
                  }}
                >
                  <span>PROC</span>
                  <span>#8</span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ fontFamily: FONT_MONO, fontSize: 17, fontWeight: 700, color: "#FFFFFF" }}>
                      LES-012626.xml
                    </span>
                    <span style={{ border: "1px solid rgba(255,255,255,0.16)", backgroundColor: "#141418", borderRadius: 5, padding: "2px 8px", fontFamily: FONT_MONO, fontSize: 10.5, color: "#E4E4E7" }}>
                      Phase 4: Completed · Certified XML
                    </span>
                    <span style={{ border: "1px solid rgba(255,255,255,0.12)", borderRadius: 5, padding: "2px 8px", fontFamily: FONT_MONO, fontSize: 10.5, color: "#A1A1AA" }}>
                      100% CET Certified
                    </span>
                  </div>
                  <div style={{ fontFamily: FONT_MONO, fontSize: 11.5, color: "#A1A1AA" }}>
                    12490.58 KB · SKUs: <strong style={{ color: "#FFFFFF" }}>532</strong> · Features:{" "}
                    <strong style={{ color: "#FFFFFF" }}>2995</strong> · Options:{" "}
                    <strong style={{ color: "#FFFFFF" }}>17,205</strong> · Changes:{" "}
                    <strong style={{ color: "#FFFFFF" }}>13 cells</strong> (+0 / -9) · Dec 07, 12:42
                  </div>
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 7, flexShrink: 0 }}>
                <span style={{ backgroundColor: "#FFFFFF", color: "#09090B", borderRadius: 7, padding: "7px 12px", fontSize: 12, fontWeight: 700 }}>
                  ⊞ Open Matrix
                </span>
                <span style={{ backgroundColor: "#FFFFFF", color: "#09090B", borderRadius: 7, padding: "7px 12px", fontSize: 12, fontWeight: 700 }}>
                  ⚡ Open Certified XML
                </span>
                <span style={{ border: "1px solid rgba(255,255,255,0.14)", backgroundColor: "#111115", color: "#E4E4E7", borderRadius: 7, padding: "7px 11px", fontSize: 12 }}>
                  ↻ Load in Chat
                </span>
                <span style={{ border: "1px solid rgba(255,255,255,0.14)", backgroundColor: "#111115", color: "#E4E4E7", borderRadius: 7, padding: "7px 11px", fontSize: 12 }}>
                  ↓ Download XML
                </span>
                <span
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: 7,
                    border: "1px solid rgba(255,255,255,0.16)",
                    backgroundColor: "#141418",
                    color: "#FFFFFF",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 13,
                  }}
                >
                  ✕
                </span>
              </div>
            </div>

            {/* 4-Stage Pipeline Bar */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10 }}>
              {[
                { t: "✓ Phase 1: XML Ingest & Schema", active: false },
                { t: "✓ Phase 2: CSV Matrix Edit", active: false },
                { t: "✓ Phase 3: AI Comparative Audit", active: false },
                { t: "✓ Phase 4: Completed · Certified XML", active: true },
              ].map((s) => (
                <div
                  key={s.t}
                  style={{
                    backgroundColor: s.active ? "#FFFFFF" : "#111115",
                    color: s.active ? "#09090B" : "#D4D4D8",
                    border: s.active ? "1px solid #FFFFFF" : "1px solid rgba(255,255,255,0.12)",
                    borderRadius: 7,
                    padding: "9px 12px",
                    fontFamily: FONT_MONO,
                    fontSize: 11,
                    fontWeight: s.active ? 800 : 500,
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {s.t}
                </div>
              ))}
            </div>

            {/* Sub-Tabs */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid rgba(255,255,255,0.08)", paddingBottom: 12 }}>
              <div style={{ display: "flex", gap: 8 }}>
                <span style={{ backgroundColor: "#FFFFFF", color: "#09090B", borderRadius: 7, padding: "6px 13px", fontSize: 12, fontWeight: 700 }}>
                  XML Schema &amp; Options
                </span>
                <span style={{ border: "1px solid rgba(255,255,255,0.12)", color: "#D4D4D8", borderRadius: 7, padding: "6px 13px", fontSize: 12 }}>
                  ✓ AI Audit &amp; Changes (13)
                </span>
                <span style={{ border: "1px solid rgba(255,255,255,0.12)", color: "#A1A1AA", borderRadius: 7, padding: "6px 13px", fontSize: 12 }}>
                  Conversation (0)
                </span>
                <span style={{ border: "1px solid rgba(255,255,255,0.12)", color: "#A1A1AA", borderRadius: 7, padding: "6px 13px", fontSize: 12 }}>
                  Executed Steps (0)
                </span>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <span style={{ border: "1px solid rgba(255,255,255,0.14)", color: "#D4D4D8", borderRadius: 7, padding: "6px 12px", fontSize: 12 }}>
                  ⊞ Export Data Client
                </span>
                <span style={{ border: "1px solid rgba(255,255,255,0.14)", color: "#D4D4D8", borderRadius: 7, padding: "6px 12px", fontSize: 12 }}>
                  Certified XML
                </span>
              </div>
            </div>

            {/* 4 KPI Boxes */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
              {[
                { k: "MASTER FILE", v: "LES-012626.xml" },
                { k: "SKUS / PRODUCTS", v: "532 models" },
                { k: "FEATURES / GROUPS", v: "2995 features" },
                { k: "PRICE OPTIONS", v: "17,205 options" },
              ].map((m) => (
                <div key={m.k} style={{ backgroundColor: "#101014", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 9, padding: "14px 16px" }}>
                  <div style={{ fontFamily: FONT_MONO, fontSize: 10, letterSpacing: "0.08em", color: "#71717A" }}>{m.k}</div>
                  <div style={{ fontFamily: FONT_MONO, fontSize: 16, fontWeight: 700, color: "#FFFFFF", marginTop: 5 }}>{m.v}</div>
                </div>
              ))}
            </div>

            {/* Commercial Options Chips */}
            <div style={{ backgroundColor: "#0D0D11", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, padding: "14px 16px", display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT_MONO, fontSize: 10.5, letterSpacing: "0.08em", color: "#A1A1AA" }}>
                <span>COMMERCIAL OPTIONS &amp; SURCHARGES IN XML SCHEMA</span>
                <span style={{ color: "#FFFFFF" }}>27 options</span>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
                {OPTION_CHIPS.map((chip) => (
                  <span
                    key={chip}
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 10.5,
                      color: "#D4D4D8",
                      backgroundColor: "#141419",
                      border: "1px solid rgba(255,255,255,0.12)",
                      borderRadius: 5,
                      padding: "4px 8px",
                    }}
                  >
                    {chip}
                  </span>
                ))}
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
          zIndex: 90,
          pointerEvents: "none",
        }}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          style={{
            transform: `scale(${isClicking ? 0.86 : 1})`,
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
    </AbsoluteFill>
  );
};
