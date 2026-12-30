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

const BASE = 560;
const easeOut = Easing.bezier(0.22, 1, 0.36, 1);
const FONT_SANS = 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
const FONT_MONO = '"SFMono-Regular", ui-monospace, Menlo, Monaco, Consolas, monospace';

interface DeliverableItem {
  id: "xml" | "xlsx" | "csv" | "pdf";
  indexLabel: string;
  ext: string;
  fileName: string;
  title: string;
  subtitle: string;
  buttons: string[];
  roleTag: string;
  headline: string;
  description: string;
}

const DELIVERABLES: DeliverableItem[] = [
  {
    id: "xml",
    indexLabel: "01 / 04",
    ext: ".XML",
    fileName: "WBS_updated.XML",
    title: "XML Catalog",
    subtitle: "CET Designer XML",
    buttons: ["XML & Matrix Review", "Download .XML"],
    roleTag: "MASTER CATALOG FOR CET DESIGNER",
    headline: "Updated catalog ready for CET.",
    description:
      "Preserves 100% of OFDA structure, namespaces, and commercial hierarchy with all 108 changes injected and 0 DOM errors.",
  },
  {
    id: "xlsx",
    indexLabel: "02 / 04",
    ext: ".XLSX",
    fileName: "WBS_Price_Matrix_Updated.xlsx",
    title: "Price Matrix",
    subtitle: "Updated Excel workbook",
    buttons: ["Download .XLSX"],
    roleTag: "WORKING & UPDATE MATRIX",
    headline: "Excel workbook to operate and update the catalog.",
    description:
      "Structured workbook with 9 deterministic columns (68 SKUs and active surcharges) to validate, edit, or run new updates.",
  },
  {
    id: "csv",
    indexLabel: "03 / 04",
    ext: ".CSV",
    fileName: "WBS_Audit_Discrepancies.csv",
    title: "Audit Discrepancies",
    subtitle: "Cell-by-cell diff log",
    buttons: ["Export Discrepancies (.csv)"],
    roleTag: "CLIENT-READY CHANGE DELIVERABLE",
    headline: "Only the exact changes, cell by cell.",
    description:
      "Filtered catalog sent to the client showing only the 108 modifications: previous value, new value, and percentage variance.",
  },
  {
    id: "pdf",
    indexLabel: "04 / 04",
    ext: ".PDF",
    fileName: "WBS_Client_Audit_Report.pdf",
    title: "Client Audit Report",
    subtitle: "Executive audit PDF",
    buttons: ["Download Audit .PDF"],
    roleTag: "COMPLETE EXECUTIVE REPORT",
    headline: "Full process documented for the client.",
    description:
      "Comprehensive executive document with change summary, heuristic validation (100% Safe Catalog), 0 inconsistencies, and final certification.",
  },
];

export const AlysaDeliverablesScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const safeDuration = Math.max(120, durationInFrames);
  const f = (frame / safeDuration) * BASE;

  const sceneOpacity = interpolate(f, [0, 14, BASE - 18, BASE], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 4 clean beats across BASE = 560:
  // 0..135:   01 XML Catalog
  // 135..270: 02 Price Matrix (.xlsx)
  // 270..405: 03 Audit Discrepancies (.csv)
  // 405..560: 04 Client Audit Report (.pdf) (with all-4 finale glow at 515..560)
  const activeIdx = f < 135 ? 0 : f < 270 ? 1 : f < 405 ? 2 : 3;
  const allReadyGlow = f >= 512;
  const activeItem = DELIVERABLES[activeIdx];

  const beatStart = activeIdx * 135;
  const beatSpring = spring({
    frame: Math.max(0, f - beatStart),
    fps,
    config: { damping: 22, stiffness: 155 },
  });

  const headerOpacity = interpolate(f, [4, 24], [0, 1], {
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
      {/* 1. Dark Topographic Horizon */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity: 0.34 }}>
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

      {/* Subtle radial spotlight veil */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 80% 70% at 62% 52%, rgba(255,255,255,0.035) 0%, rgba(6,6,8,0.88) 72%, #060608 100%)",
          pointerEvents: "none",
        }}
      />

      {/* 2. MAIN CONTENT CONTAINER */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          padding: "58px 86px 56px",
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          zIndex: 10,
        }}
      >
        {/* TOP HEADER: Exact certified status line from 13:30 */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            borderBottom: "1px solid rgba(255,255,255,0.1)",
            paddingBottom: 22,
            opacity: headerOpacity,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 11.5,
                  letterSpacing: "0.14em",
                  color: "#A1A1AA",
                }}
              >
                13:30 · CERTIFIED FINAL DELIVERY
              </span>
              <span
                style={{
                  backgroundColor: "#FFFFFF",
                  color: "#09090B",
                  fontFamily: FONT_MONO,
                  fontSize: 10.5,
                  fontWeight: 700,
                  padding: "2px 9px",
                  borderRadius: 4,
                  letterSpacing: "0.06em",
                }}
              >
                100% CET CERTIFIED
              </span>
            </div>
            <div
              style={{
                fontSize: 34,
                fontWeight: 300,
                letterSpacing: "-0.025em",
                color: "#FFFFFF",
                lineHeight: 1.15,
              }}
            >
              XML Catalog Updated —{" "}
              <span style={{ fontWeight: 500 }}>108 changes injected into WBS.XML</span>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: FONT_MONO, fontSize: 12 }}>
            {["0 DOM errors", "68 SKUs", "4 deliverables"].map((pill) => (
              <span
                key={pill}
                style={{
                  border: "1px solid rgba(255,255,255,0.14)",
                  backgroundColor: "rgba(14,14,18,0.85)",
                  color: "#D4D4D8",
                  padding: "6px 12px",
                  borderRadius: 8,
                }}
              >
                {pill}
              </span>
            ))}
          </div>
        </div>

        {/* CENTER SPLIT STAGE: LEFT = 4 EXACT DELIVERABLE CARDS | RIGHT = LIVE FILE PREVIEW & EXPLANATION */}
        <div
          style={{
            flex: 1,
            display: "grid",
            gridTemplateColumns: "488px 1fr",
            gap: 36,
            alignItems: "center",
            padding: "26px 0 12px",
          }}
        >
          {/* LEFT: 4 Exact Deliverable Cards */}
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {DELIVERABLES.map((item, idx) => {
              const isActive = idx === activeIdx || allReadyGlow;
              const isFocused = idx === activeIdx && !allReadyGlow;
              return (
                <div
                  key={item.id}
                  style={{
                    backgroundColor: isFocused
                      ? "rgba(18, 18, 24, 0.96)"
                      : "rgba(11, 11, 15, 0.86)",
                    border: isActive
                      ? "1px solid rgba(255, 255, 255, 0.34)"
                      : "1px solid rgba(255, 255, 255, 0.09)",
                    borderLeft: isActive
                      ? "4px solid #FFFFFF"
                      : "4px solid rgba(255, 255, 255, 0.08)",
                    borderRadius: 13,
                    padding: "16px 20px",
                    display: "flex",
                    flexDirection: "column",
                    gap: 12,
                    opacity: isActive ? 1 : 0.44,
                    transform: `translateX(${isFocused ? 8 : 0}px)`,
                    boxShadow: isFocused ? "0 18px 50px rgba(0, 0, 0, 0.65)" : "none",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div>
                      <div style={{ fontSize: 16.5, fontWeight: 600, color: "#FFFFFF" }}>
                        {item.title}
                      </div>
                      <div style={{ fontSize: 12.5, color: "#A1A1AA", marginTop: 2 }}>
                        {item.subtitle}
                      </div>
                    </div>
                    <span
                      style={{
                        fontFamily: FONT_MONO,
                        fontSize: 12,
                        fontWeight: 700,
                        padding: "4px 10px",
                        borderRadius: 6,
                        backgroundColor: isActive ? "#FFFFFF" : "#18181B",
                        color: isActive ? "#09090B" : "#71717A",
                        letterSpacing: "0.06em",
                      }}
                    >
                      {item.ext}
                    </span>
                  </div>

                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                    {item.buttons.map((btn) => (
                      <span
                        key={btn}
                        style={{
                          border: isActive
                            ? "1px solid rgba(255,255,255,0.28)"
                            : "1px solid rgba(255,255,255,0.12)",
                          backgroundColor: "#141418",
                          color: "#FFFFFF",
                          borderRadius: 8,
                          padding: "6px 13px",
                          fontSize: 12,
                          fontWeight: 500,
                        }}
                      >
                        {btn}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* RIGHT: LARGE SPOTLIGHT PREVIEW + ROLE EXPLANATION */}
          <div
            style={{
              height: 675,
              backgroundColor: "rgba(10, 10, 14, 0.96)",
              border: "1px solid rgba(255, 255, 255, 0.16)",
              borderRadius: 18,
              padding: "32px 36px",
              boxSizing: "border-box",
              boxShadow: "0 36px 100px rgba(0, 0, 0, 0.78)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              opacity: beatSpring,
              transform: `translateY(${(1 - beatSpring) * 14}px)`,
            }}
          >
            {/* Top Role Tag + Explanation */}
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 11.5,
                    letterSpacing: "0.14em",
                    color: "#A1A1AA",
                  }}
                >
                  {activeItem.indexLabel} · {activeItem.roleTag}
                </span>
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 12,
                    color: "#E4E4E7",
                    backgroundColor: "#16161C",
                    border: "1px solid rgba(255,255,255,0.14)",
                    padding: "4px 12px",
                    borderRadius: 6,
                  }}
                >
                  {activeItem.fileName}
                </span>
              </div>

              <div
                style={{
                  fontSize: 34,
                  fontWeight: 400,
                  letterSpacing: "-0.025em",
                  color: "#FFFFFF",
                  lineHeight: 1.15,
                  marginTop: 4,
                }}
              >
                {activeItem.headline}
              </div>

              <div
                style={{
                  fontSize: 17.5,
                  fontWeight: 300,
                  lineHeight: 1.5,
                  color: "#D4D4D8",
                  maxWidth: 960,
                }}
              >
                {activeItem.description}
              </div>
            </div>

            {/* Live Visual Preview of Each File Format */}
            <div
              style={{
                flex: 1,
                marginTop: 22,
                backgroundColor: "#07070A",
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: 14,
                padding: "22px 24px",
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                overflow: "hidden",
              }}
            >
              {/* PREVIEW 1: .XML (CET Designer OFDA XML) */}
              {activeItem.id === "xml" && (
                <div style={{ fontFamily: FONT_MONO, fontSize: 13.5, lineHeight: 1.75, color: "#A1A1AA" }}>
                  <div style={{ color: "#71717A", marginBottom: 8 }}>
                    &lt;!-- WBS_updated.XML · OFDA 4.0 · 100% CET Designer Certified · 0 DOM Errors --&gt;
                  </div>
                  <div>&lt;<span style={{ color: "#FFFFFF" }}>Product</span> code=&quot;<span style={{ color: "#FFFFFF" }}>CHR12-4</span>&quot; category=&quot;aoSeating&quot;&gt;</div>
                  <div style={{ paddingLeft: 26 }}>
                    &lt;<span style={{ color: "#FFFFFF" }}>Description</span>&gt;Stackable chair, 4-legged, nylon glides&lt;/Description&gt;
                  </div>
                  <div
                    style={{
                      paddingLeft: 26,
                      backgroundColor: "rgba(255,255,255,0.07)",
                      borderLeft: "3px solid #FFFFFF",
                      borderRadius: 4,
                      margin: "4px 0",
                      color: "#FFFFFF",
                    }}
                  >
                    &lt;ListPrice currency=&quot;USD&quot;&gt;<strong>230.04</strong>&lt;/ListPrice&gt;{" "}
                    <span style={{ color: "#22C55E", fontSize: 12 }}>&lt;!-- +8.0% from 213.00 --&gt;</span>
                  </div>
                  <div style={{ paddingLeft: 26 }}>&lt;Feature code=&quot;-FG&quot; name=&quot;Felt Glide&quot;&gt;</div>
                  <div
                    style={{
                      paddingLeft: 52,
                      backgroundColor: "rgba(255,255,255,0.07)",
                      borderLeft: "3px solid #FFFFFF",
                      borderRadius: 4,
                      margin: "4px 0",
                      color: "#FFFFFF",
                    }}
                  >
                    &lt;OptionPrice&gt;<strong>11.88</strong>&lt;/OptionPrice&gt;{" "}
                    <span style={{ color: "#22C55E", fontSize: 12 }}>&lt;!-- +8.0% from 11.00 --&gt;</span>
                  </div>
                  <div style={{ paddingLeft: 26 }}>&lt;/Feature&gt;</div>
                  <div>&lt;/<span style={{ color: "#FFFFFF" }}>Product</span>&gt;</div>
                </div>
              )}

              {/* PREVIEW 2: .XLSX (Updated Excel Price Matrix) */}
              {activeItem.id === "xlsx" && (
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT_MONO, fontSize: 11.5, color: "#71717A" }}>
                    <span>SHEET 1: WBS_PRICE_MATRIX · 68 SKUS × 9 COLUMNS</span>
                    <span style={{ color: "#FFFFFF" }}>READY FOR UPDATE</span>
                  </div>
                  <div style={{ border: "1px solid rgba(255,255,255,0.12)", borderRadius: 10, overflow: "hidden", fontFamily: FONT_MONO, fontSize: 12.5 }}>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "150px 120px 1fr 110px 110px 110px",
                        padding: "10px 14px",
                        backgroundColor: "rgba(255,255,255,0.06)",
                        color: "#FFFFFF",
                        fontWeight: 700,
                        fontSize: 11,
                      }}
                    >
                      <span>MODEL #</span>
                      <span>LIST PRICE</span>
                      <span>MODEL NAME</span>
                      <span>-FG</span>
                      <span>-SG</span>
                      <span>PRM</span>
                    </div>
                    {[
                      ["BKT1521", "$225.72", 'Locker Bench Wall Mount Brackets, 24"', "—", "—", "—"],
                      ["CHR12-4", "$230.04", "Stackable chair, 4-legged, nylon glides", "$11.88", "$11.88", "—"],
                      ["CHR14-C", "$272.16", "Stackable chair, cantilever, nylon glides", "$12.96", "$12.96", "—"],
                      ["CHR30-4F", "$379.08", "4-Legged Café Base, Nylon Glides", "$11.88", "$11.88", "—"],
                      ["STL7186-AJ4-BZ", "$741.96", '4 Legged Fixed Counter w/Backrest 24"H', "—", "—", "$561.60"],
                      ["STL7186-AQ4-BZ", "$767.88", '4 Legged Counter w/Backrest 18"-28"H', "—", "—", "$561.60"],
                    ].map((r, i) => (
                      <div
                        key={r[0]}
                        style={{
                          display: "grid",
                          gridTemplateColumns: "150px 120px 1fr 110px 110px 110px",
                          padding: "10px 14px",
                          borderTop: "1px solid rgba(255,255,255,0.06)",
                          backgroundColor: i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.02)",
                          color: "#D4D4D8",
                        }}
                      >
                        <span style={{ color: "#FFFFFF", fontWeight: 700 }}>{r[0]}</span>
                        <span style={{ color: "#FFFFFF", fontWeight: 600 }}>{r[1]}</span>
                        <span style={{ color: "#A1A1AA", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", paddingRight: 10 }}>{r[2]}</span>
                        <span>{r[3]}</span>
                        <span>{r[4]}</span>
                        <span>{r[5]}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* PREVIEW 3: .CSV (Audit Discrepancies — Solo Cambios para Cliente) */}
              {activeItem.id === "csv" && (
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT_MONO, fontSize: 11.5, color: "#71717A" }}>
                    <span>DIFF LOG · MODIFIED CELLS ONLY (108 RECORDS)</span>
                    <span style={{ color: "#22C55E" }}>0 UNCHANGED INCLUDED</span>
                  </div>
                  <div style={{ border: "1px solid rgba(255,255,255,0.12)", borderRadius: 10, overflow: "hidden", fontFamily: FONT_MONO, fontSize: 12.5 }}>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "180px 1fr 140px 140px 110px",
                        padding: "10px 16px",
                        backgroundColor: "rgba(255,255,255,0.06)",
                        color: "#A1A1AA",
                        fontSize: 11,
                      }}
                    >
                      <span>MODEL # (SKU)</span>
                      <span>FIELD / OPTION</span>
                      <span style={{ textAlign: "right" }}>PREVIOUS BASE</span>
                      <span style={{ textAlign: "right" }}>NEW VALUE</span>
                      <span style={{ textAlign: "right" }}>VARIATION</span>
                    </div>
                    {[
                      ["STL7186-AJ4-BZ", "PRM (Premium)", "$520.00", "$561.60", "+8.0%"],
                      ["CHR30-4F", "List Price", "$351.00", "$379.08", "+8.0%"],
                      ["CHR30-4F", "-FG (Felt Glide)", "$11.00", "$11.88", "+8.0%"],
                      ["CHR30-4F", "-SG (Steel Glide)", "$11.00", "$11.88", "+8.0%"],
                      ["STL7186-AQ4-BZ", "List Price", "$711.00", "$767.88", "+8.0%"],
                      ["STL7186-AQ4-BZ", "PRM (Premium)", "$520.00", "$561.60", "+8.0%"],
                    ].map((r, i) => (
                      <div
                        key={`${r[0]}-${r[1]}-${i}`}
                        style={{
                          display: "grid",
                          gridTemplateColumns: "180px 1fr 140px 140px 110px",
                          padding: "10px 16px",
                          borderTop: "1px solid rgba(255,255,255,0.06)",
                        }}
                      >
                        <span style={{ color: "#FFFFFF", fontWeight: 700 }}>{r[0]}</span>
                        <span style={{ color: "#D4D4D8" }}>{r[1]}</span>
                        <span style={{ textAlign: "right", color: "#71717A" }}>{r[2]}</span>
                        <span style={{ textAlign: "right", color: "#FFFFFF", fontWeight: 700 }}>{r[3]}</span>
                        <span style={{ textAlign: "right", color: "#22C55E", fontWeight: 700 }}>↗ {r[4]}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* PREVIEW 4: .PDF (Executive Client Audit Report) */}
              {activeItem.id === "pdf" && (
                <div
                  style={{
                    backgroundColor: "#0D0D12",
                    border: "1px solid rgba(255,255,255,0.16)",
                    borderRadius: 12,
                    padding: "22px 26px",
                    display: "flex",
                    flexDirection: "column",
                    gap: 16,
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid rgba(255,255,255,0.1)", paddingBottom: 14 }}>
                    <div>
                      <div style={{ fontFamily: FONT_MONO, fontSize: 11, letterSpacing: "0.14em", color: "#A1A1AA" }}>
                        SERVEX · EXECUTIVE AUDIT DOCUMENT
                      </div>
                      <div style={{ fontSize: 20, fontWeight: 600, color: "#FFFFFF", marginTop: 3 }}>
                        Client Audit Report — WBS.XML
                      </div>
                    </div>
                    <span
                      style={{
                        backgroundColor: "#FFFFFF",
                        color: "#09090B",
                        fontFamily: FONT_MONO,
                        fontSize: 11,
                        fontWeight: 800,
                        padding: "5px 12px",
                        borderRadius: 6,
                      }}
                    >
                      100% SAFE CATALOG
                    </span>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
                    {[
                      { k: "CHANGES INJECTED", v: "108" },
                      { k: "SKUS EVALUATED", v: "68" },
                      { k: "INCONSISTENCIES", v: "0" },
                      { k: "DOM ERRORS", v: "0" },
                    ].map((m) => (
                      <div
                        key={m.k}
                        style={{
                          backgroundColor: "#14141A",
                          border: "1px solid rgba(255,255,255,0.09)",
                          borderRadius: 9,
                          padding: "12px 14px",
                        }}
                      >
                        <div style={{ fontFamily: FONT_MONO, fontSize: 9.5, letterSpacing: "0.08em", color: "#71717A" }}>{m.k}</div>
                        <div style={{ fontFamily: FONT_MONO, fontSize: 22, fontWeight: 700, color: "#FFFFFF", marginTop: 4 }}>{m.v}</div>
                      </div>
                    ))}
                  </div>

                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 13, color: "#D4D4D8", backgroundColor: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 9, padding: "12px 16px" }}>
                    <span>✓ Certified integrity audit · Full traceability for client approval</span>
                    <span style={{ fontFamily: FONT_MONO, fontSize: 11.5, color: "#A1A1AA" }}>PDF · READY</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
