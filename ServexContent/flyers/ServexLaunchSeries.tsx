import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import Topography from "../effects/Topography";

const FONT_SANS =
  'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
const FONT_MONO =
  '"SFMono-Regular", ui-monospace, Menlo, Monaco, Consolas, monospace';

const W = 1080;
const H = 1350;

const TopoLayer: React.FC<{
  opacity?: number;
  tilt?: number;
  scale?: number;
  color?: string;
}> = ({ opacity = 0.65, tilt = 74, scale = 0.82, color = "#6B7280" }) => (
  <>
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <Topography
        lightMode={false}
        color={color}
        lineCount={20}
        lineWidth={1.3}
        elevation={1.15}
        foreground={0.28}
        tilt={tilt}
        speed={0}
        direction="right"
        morph={0}
        glow={0.14}
        depthOfField={0}
        fog={0.3}
        mouseInteraction={false}
        intro={false}
        scale={scale}
        opacity={0.7}
        markers="plus"
        style={{ width: "100%", height: "100%" }}
      />
    </div>
    <div
      style={{
        position: "absolute",
        inset: 0,
        background:
          "radial-gradient(ellipse 72% 60% at 50% 48%, rgba(10,10,12,0.32) 0%, rgba(10,10,12,0.58) 65%, rgba(8,8,10,0.88) 100%)",
        pointerEvents: "none",
      }}
    />
  </>
);

/** Subtle film-grain-like dot grid overlay for Swiss editorial texture */
const EditorialGridOverlay: React.FC = () => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      backgroundImage:
        "radial-gradient(rgba(255,255,255,0.045) 1px, transparent 1px)",
      backgroundSize: "24px 24px",
      pointerEvents: "none",
      opacity: 0.55,
    }}
  />
);

// =============================================================================
// 01: SWISS HAIRLINE GRID + DIAGONAL LIGHT SWEEP ("WHY MOST CATALOG TEAMS...")
// =============================================================================
export const LaunchPoster01: React.FC = () => {
  const gridX = 378; // 35% vertical hairline
  const gridY = 965; // ~71.5% horizontal hairline

  return (
    <AbsoluteFill
      style={{
        width: W,
        height: H,
        backgroundColor: "#0B0B0D",
        fontFamily: FONT_SANS,
        color: "#FFFFFF",
        overflow: "hidden",
      }}
    >
      <TopoLayer opacity={0.62} tilt={76} />
      <EditorialGridOverlay />

      {/* Soft diagonal blurred organic light sweep (Ref 1 signature) */}
      <div
        style={{
          position: "absolute",
          left: 90,
          top: 250,
          width: 820,
          height: 520,
          borderRadius: "42% 58% 48% 52%",
          background:
            "linear-gradient(135deg, rgba(255,255,255,0.38) 0%, rgba(228,228,231,0.18) 45%, rgba(255,255,255,0.04) 100%)",
          transform: "rotate(-28deg)",
          filter: "blur(68px)",
          opacity: 0.72,
          pointerEvents: "none",
        }}
      />

      {/* Swiss Hairline Crosshair Grid */}
      <div
        style={{
          position: "absolute",
          left: gridX,
          top: 0,
          bottom: 0,
          width: 1,
          backgroundColor: "rgba(255,255,255,0.16)",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: gridY,
          left: 0,
          right: 0,
          height: 1,
          backgroundColor: "rgba(255,255,255,0.16)",
        }}
      />
      {/* Crosshair '+' at intersection */}
      <div
        style={{
          position: "absolute",
          left: gridX - 18,
          top: gridY - 18,
          width: 36,
          height: 36,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 18,
            top: 0,
            bottom: 0,
            width: 1,
            backgroundColor: "rgba(255,255,255,0.45)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 18,
            left: 0,
            right: 0,
            height: 1,
            backgroundColor: "rgba(255,255,255,0.45)",
          }}
        />
      </div>

      {/* Top-left Boxed Dual-Brand Emblem */}
      <div
        style={{
          position: "absolute",
          top: 48,
          left: 48,
          padding: "10px 14px",
          border: "1px solid rgba(255,255,255,0.30)",
          backgroundColor: "rgba(11,11,13,0.82)",
          display: "flex",
          alignItems: "center",
          gap: 10,
        }}
      >
        <Img
          src={staticFile("servex_logo.svg")}
          style={{
            height: 18,
            width: "auto",
            filter: "brightness(0) invert(1)",
          }}
        />
        <span style={{ color: "#71717A", fontSize: 13 }}>×</span>
        <Img
          src={staticFile("alysa_wordmark_white.svg")}
          style={{ height: 18, width: "auto" }}
        />
      </div>

      {/* Rotated vertical metadata along the vertical hairline */}
      <div
        style={{
          position: "absolute",
          left: gridX - 28,
          top: 52,
          writingMode: "vertical-rl",
          transform: "rotate(180deg)",
          fontFamily: FONT_MONO,
          fontSize: 12,
          letterSpacing: "0.14em",
          color: "#A1A1AA",
        }}
      >
        2004 → 2026 · CET &amp; OFDA XML
      </div>

      {/* Top-right Header Metadata */}
      <div
        style={{
          position: "absolute",
          top: 56,
          left: gridX + 36,
          right: 56,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: FONT_MONO,
          fontSize: 12.5,
          letterSpacing: "0.16em",
          color: "#D4D4D8",
        }}
      >
        <span>PHASE I — LAUNCH SERIES</span>
        <span>©2026</span>
      </div>

      {/* Left Micro-credit above horizontal hairline */}
      <div
        style={{
          position: "absolute",
          left: 56,
          top: gridY - 38,
          fontFamily: FONT_MONO,
          fontSize: 12.5,
          letterSpacing: "0.14em",
          color: "#D4D4D8",
        }}
      >
        MEET SERVEXCOPILOT × ALYSA
      </div>

      {/* Hero Swiss Typography */}
      <div
        style={{
          position: "absolute",
          left: gridX + 36,
          right: 52,
          top: 515,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 16,
            marginBottom: 28,
            padding: "12px 22px",
            border: "1px solid rgba(255,255,255,0.20)",
            backgroundColor: "rgba(11,11,13,0.72)",
          }}
        >
          <Img
            src={staticFile("servex_logo.svg")}
            style={{
              height: 28,
              width: "auto",
              filter: "brightness(0) invert(1)",
            }}
          />
          <span style={{ color: "#71717A", fontSize: 18 }}>×</span>
          <Img
            src={staticFile("alysa_wordmark_white.svg")}
            style={{ height: 30, width: "auto" }}
          />
        </div>
        <div
          style={{
            fontSize: 70,
            fontWeight: 600,
            letterSpacing: "-0.035em",
            lineHeight: 1.02,
            textTransform: "uppercase",
            color: "#FFFFFF",
          }}
        >
          WHY MOST
          <br />
          CATALOG TEAMS
          <br />
          STAY
          <br />
          BOTTLENECKED
        </div>
      </div>

      {/* Bottom 3-column Swiss Footer */}
      <div
        style={{
          position: "absolute",
          bottom: 48,
          left: 56,
          right: 56,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: FONT_MONO,
          fontSize: 12,
          letterSpacing: "0.14em",
          color: "#A1A1AA",
        }}
      >
        <span>BY SERVEX × GLYNNE</span>
        <span>PHASE I — LAUNCH-S001</span>
        <span style={{ color: "#FFFFFF", fontWeight: 600 }}>
          SWIPE TO DISCOVER →
        </span>
      </div>
    </AbsoluteFill>
  );
};

// =============================================================================
// 02: SELECTION BOUNDING BOX + ACCENT CORNERS ("Manual .db3 / Replaced.")
// =============================================================================
export const LaunchPoster02: React.FC = () => {
  const ACCENT = "#FF4D00";

  return (
    <AbsoluteFill
      style={{
        width: W,
        height: H,
        backgroundColor: "#09090B",
        fontFamily: FONT_SANS,
        color: "#FFFFFF",
        overflow: "hidden",
      }}
    >
      <TopoLayer opacity={0.78} tilt={64} scale={0.76} color="#71717A" />
      <EditorialGridOverlay />

      {/* Top-left Brand Lockup */}
      <div
        style={{
          position: "absolute",
          top: 52,
          left: 56,
          display: "flex",
          alignItems: "center",
          gap: 18,
          zIndex: 10,
        }}
      >
        <div
          style={{
            position: "relative",
            padding: "14px 18px",
            backgroundColor: "#FFFFFF",
            color: "#09090B",
            fontFamily: FONT_MONO,
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: "0.08em",
            lineHeight: 1.15,
          }}
        >
          SERVEX
          <br />
          COPILOT
          <span
            style={{
              position: "absolute",
              top: -4,
              right: -4,
              width: 8,
              height: 8,
              backgroundColor: ACCENT,
            }}
          />
        </div>
        <div
          style={{
            borderLeft: "1px solid rgba(255,255,255,0.22)",
            paddingLeft: 18,
            fontSize: 15,
            lineHeight: 1.35,
            color: "#A1A1AA",
          }}
        >
          Simplicity Never
          <br />
          Scaled This Fast
        </div>
      </div>

      {/* Top-right Series Tag */}
      <div
        style={{
          position: "absolute",
          top: 58,
          right: 56,
          fontFamily: FONT_MONO,
          fontSize: 12.5,
          letterSpacing: "0.16em",
          color: "#71717A",
        }}
      >
        02 / 06 · ALYSA AI
      </div>

      {/* Upper Editorial Lead-in + Prominent Dual Brand Lockup */}
      <div
        style={{
          position: "absolute",
          top: 205,
          left: 140,
          right: 140,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
        }}
      >
        <div
          style={{
            fontSize: 17,
            lineHeight: 1.45,
            color: "#A1A1AA",
            maxWidth: 340,
          }}
        >
          Meet <span style={{ color: "#FFFFFF", fontWeight: 600 }}>ALYSA</span>.
          <br />
          Where deterministic AI becomes
          <br />
          your strongest catalog skill.
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
            padding: "14px 24px",
            border: "1px solid rgba(255,255,255,0.22)",
            backgroundColor: "rgba(9,9,11,0.78)",
          }}
        >
          <Img
            src={staticFile("servex_logo.svg")}
            style={{
              height: 30,
              width: "auto",
              filter: "brightness(0) invert(1)",
            }}
          />
          <span style={{ color: "#71717A", fontSize: 18 }}>×</span>
          <Img
            src={staticFile("alysa_wordmark_white.svg")}
            style={{ height: 34, width: "auto" }}
          />
        </div>
      </div>

      {/* Centerpiece Selection Bounding Box with 4 Accent Corner Squares */}
      <div
        style={{
          position: "absolute",
          top: 410,
          left: 140,
          right: 140,
          height: 360,
          border: "1px solid rgba(255,255,255,0.24)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "rgba(9,9,11,0.42)",
        }}
      >
        {/* 4 Corner Squares */}
        {[
          { top: -9, left: -9 },
          { top: -9, right: -9 },
          { bottom: -9, left: -9 },
          { bottom: -9, right: -9 },
        ].map((pos, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              width: 18,
              height: 18,
              backgroundColor: ACCENT,
              ...pos,
            }}
          />
        ))}

        {/* Vertical Anchor Stem from Bottom Center */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "100%",
            width: 10,
            height: 290,
            transform: "translateX(-50%)",
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0.04) 100%)",
          }}
        />

        <div
          style={{
            fontSize: 96,
            fontWeight: 700,
            letterSpacing: "-0.045em",
            lineHeight: 0.96,
            textAlign: "center",
          }}
        >
          <div style={{ color: "#3F3F46" }}>Manual .db3</div>
          <div style={{ color: "#FFFFFF" }}>Replaced.</div>
        </div>
      </div>

      {/* Bottom-left Editorial Copy */}
      <div
        style={{
          position: "absolute",
          bottom: 138,
          left: 56,
          maxWidth: 430,
          fontSize: 16.5,
          lineHeight: 1.5,
          color: "#A1A1AA",
        }}
      >
        <p style={{ margin: "0 0 18px 0" }}>
          At SERVEX, we don&apos;t just automate tags — we eliminate manual
          friction. Every OFDA XML tree stays intact, audited, and 100% safe.
        </p>
        <p style={{ margin: 0, color: "#D4D4D8" }}>
          Zero exports. Zero broken cross-references. Built for Configura &amp;
          CET Designer teams.
        </p>
      </div>

      {/* Bottom-right Brand Logos */}
      <div
        style={{
          position: "absolute",
          bottom: 52,
          right: 56,
          display: "flex",
          alignItems: "center",
          gap: 22,
        }}
      >
        <Img
          src={staticFile("alysa_wordmark_white.svg")}
          style={{ height: 30, width: "auto" }}
        />
        <span
          style={{
            width: 1,
            height: 22,
            backgroundColor: "rgba(255,255,255,0.25)",
          }}
        />
        <Img
          src={staticFile("servex_logo.svg")}
          style={{
            height: 28,
            width: "auto",
            filter: "brightness(0) invert(1)",
          }}
        />
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 54,
          left: 56,
          fontFamily: FONT_MONO,
          fontSize: 12,
          letterSpacing: "0.14em",
          color: "#71717A",
        }}
      >
        SERVEXCOPILOT · LAUNCH 2026
      </div>
    </AbsoluteFill>
  );
};

// =============================================================================
// 03: TWO-TONE EDITORIAL + GLASS WAVES + ACID-LIME CTA ("Introducing SERVEXCOPILOT")
// =============================================================================
export const LaunchPoster03: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        width: W,
        height: H,
        backgroundColor: "#0E0E10",
        fontFamily: FONT_SANS,
        color: "#FFFFFF",
        overflow: "hidden",
      }}
    >
      <TopoLayer opacity={0.54} tilt={78} color="#52525B" />

      {/* Layered Translucent Geometric Glass Waves on Right (Ref 3 signature) */}
      {[0, 1, 2].map((idx) => (
        <div
          key={idx}
          style={{
            position: "absolute",
            right: -120 + idx * 140,
            bottom: -140 - idx * 40,
            width: 560,
            height: 760,
            borderRadius: "180px 180px 0 0",
            border: "1px solid rgba(255,255,255,0.11)",
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.065) 0%, rgba(255,255,255,0.01) 60%, rgba(14,14,16,0) 100%)",
            transform: `rotate(${-18 + idx * 4}deg)`,
            pointerEvents: "none",
          }}
        />
      ))}

      {/* Top 4-column Micro Header */}
      <div
        style={{
          position: "absolute",
          top: 56,
          left: 64,
          right: 64,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          fontFamily: FONT_SANS,
          fontSize: 15,
          color: "#A1A1AA",
          zIndex: 10,
        }}
      >
        <span style={{ fontSize: 22, fontWeight: 400, color: "#D4D4D8" }}>
          2026
        </span>
        <div style={{ lineHeight: 1.3 }}>
          SERVEXCOPILOT
          <br />
          Platform ©
        </div>
        <div style={{ lineHeight: 1.3 }}>
          Catalog AI
          <br />
          by ALYSA
        </div>
        <span style={{ fontSize: 24, fontWeight: 400, color: "#D4D4D8" }}>
          03
        </span>
      </div>

      {/* Main Left-Aligned Two-Tone Headline + Prominent Hero Brand Lockup */}
      <div
        style={{
          position: "absolute",
          top: 170,
          left: 64,
          right: 100,
          zIndex: 10,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 20,
            marginBottom: 40,
            padding: "14px 26px",
            borderRadius: 12,
            backgroundColor: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.16)",
          }}
        >
          <Img
            src={staticFile("servex_logo.svg")}
            style={{
              height: 36,
              width: "auto",
              filter: "brightness(0) invert(1)",
            }}
          />
          <span style={{ color: "#71717A", fontSize: 22 }}>×</span>
          <Img
            src={staticFile("alysa_wordmark_white.svg")}
            style={{ height: 38, width: "auto" }}
          />
        </div>

        <div
          style={{
            fontSize: 80,
            fontWeight: 500,
            letterSpacing: "-0.042em",
            lineHeight: 0.98,
          }}
        >
          <span style={{ color: "#71717A" }}>Introducing</span>
          <br />
          <span style={{ color: "#71717A" }}>the AI</span>{" "}
          <span style={{ color: "#FFFFFF" }}>Copilot</span>
          <br />
          <span style={{ color: "#FFFFFF" }}>that scales</span>
          <br />
          <span style={{ color: "#FFFFFF" }}>your CET</span>
          <br />
          <span style={{ color: "#FFFFFF" }}>catalogs.</span>
        </div>

        <p
          style={{
            marginTop: 44,
            fontSize: 25,
            fontWeight: 300,
            lineHeight: 1.42,
            color: "#A1A1AA",
            maxWidth: 460,
          }}
        >
          From 2004 design leadership to autonomous OFDA XML engineering —
          built for teams who refuse to stay manual.
        </p>
      </div>

      {/* Bottom Brand Lockup + Acid-Lime Swipe Button */}
      <div
        style={{
          position: "absolute",
          bottom: 58,
          left: 64,
          right: 64,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          zIndex: 10,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <Img
            src={staticFile("servex_logo.svg")}
            style={{
              height: 32,
              width: "auto",
              filter: "brightness(0) invert(1)",
            }}
          />
          <span style={{ color: "#52525B", fontSize: 20 }}>×</span>
          <Img
            src={staticFile("alysa_wordmark_white.svg")}
            style={{ height: 32, width: "auto" }}
          />
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              padding: "16px 24px",
              borderRadius: 10,
              backgroundColor: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.12)",
              fontSize: 14.5,
              color: "#D4D4D8",
            }}
          >
            Swipe for architecture
          </div>
          <div
            style={{
              width: 68,
              height: 52,
              borderRadius: 10,
              backgroundColor: "#D9FF4B",
              color: "#0E0E10",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 24,
              fontWeight: 600,
            }}
          >
            →
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// =============================================================================
// 04: SWISS GRID + MCP HARNESS ARCHITECTURE ("Frontier AI. Exact Tools.")
// =============================================================================
export const LaunchPoster04: React.FC = () => {
  const steps = [
    { num: "01", title: "INGEST", desc: "OFDA XML Tree" },
    { num: "02", title: "MCP HARNESS", desc: "Deterministic Tools" },
    { num: "03", title: "PRE-AUDIT", desc: "Zero Broken Tags" },
    { num: "04", title: "INJECT XML", desc: "100% Safe Catalog" },
  ];

  return (
    <AbsoluteFill
      style={{
        width: W,
        height: H,
        backgroundColor: "#090A0D",
        fontFamily: FONT_SANS,
        color: "#FFFFFF",
        overflow: "hidden",
      }}
    >
      <TopoLayer opacity={0.72} tilt={70} color="#64748B" />
      <EditorialGridOverlay />

      {/* Vertical Swiss Rule */}
      <div
        style={{
          position: "absolute",
          left: 320,
          top: 0,
          bottom: 0,
          width: 1,
          backgroundColor: "rgba(255,255,255,0.12)",
        }}
      />

      {/* Top Header */}
      <div
        style={{
          position: "absolute",
          top: 52,
          left: 56,
          right: 56,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: FONT_MONO,
          fontSize: 12.5,
          letterSpacing: "0.16em",
          color: "#A1A1AA",
        }}
      >
        <span>SERVEXCOPILOT · ARCHITECTURE</span>
        <span
          style={{
            padding: "6px 14px",
            borderRadius: 999,
            border: "1px solid rgba(16,185,129,0.35)",
            backgroundColor: "rgba(16,185,129,0.10)",
            color: "#34D399",
            fontWeight: 600,
          }}
        >
          ● MCP ACTIVE
        </span>
        <span>04 / 06</span>
      </div>

      {/* Rotated vertical coordinate */}
      <div
        style={{
          position: "absolute",
          left: 292,
          top: 150,
          writingMode: "vertical-rl",
          transform: "rotate(180deg)",
          fontFamily: FONT_MONO,
          fontSize: 11.5,
          letterSpacing: "0.16em",
          color: "#71717A",
        }}
      >
        MODEL CONTEXT PROTOCOL · HARNESS AI
      </div>

      {/* Headline + Prominent Brand Header */}
      <div
        style={{
          position: "absolute",
          top: 135,
          left: 360,
          right: 56,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 18,
            marginBottom: 24,
          }}
        >
          <Img
            src={staticFile("servex_logo.svg")}
            style={{
              height: 32,
              width: "auto",
              filter: "brightness(0) invert(1)",
            }}
          />
          <span style={{ color: "#52525B", fontSize: 20 }}>×</span>
          <Img
            src={staticFile("alysa_wordmark_white.svg")}
            style={{ height: 36, width: "auto" }}
          />
        </div>
        <div
          style={{
            fontSize: 74,
            fontWeight: 600,
            letterSpacing: "-0.04em",
            lineHeight: 0.98,
          }}
        >
          <span style={{ color: "#71717A" }}>Frontier AI.</span>
          <br />
          <span style={{ color: "#FFFFFF" }}>Exact Tools.</span>
        </div>
        <p
          style={{
            marginTop: 22,
            fontSize: 21,
            fontWeight: 300,
            lineHeight: 1.45,
            color: "#D4D4D8",
            maxWidth: 580,
          }}
        >
          ALYSA orchestrates specialized MCP tools to audit, filter, and
          update thousands of XML lines without touching a single manual table.
        </p>
      </div>

      {/* 4 Architectural Spec Rows */}
      <div
        style={{
          position: "absolute",
          top: 525,
          left: 56,
          right: 56,
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        {steps.map((s) => (
          <div
            key={s.num}
            style={{
              display: "grid",
              gridTemplateColumns: "264px 1fr auto",
              alignItems: "center",
              padding: "28px 32px",
              border: "1px solid rgba(255,255,255,0.14)",
              backgroundColor: "rgba(12,13,18,0.82)",
            }}
          >
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 13,
                letterSpacing: "0.18em",
                color: "#71717A",
              }}
            >
              STEP {s.num}
            </span>
            <span
              style={{
                fontSize: 30,
                fontWeight: 600,
                letterSpacing: "-0.02em",
                color: "#FFFFFF",
              }}
            >
              {s.title}
            </span>
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 14,
                letterSpacing: "0.08em",
                color: s.num === "04" ? "#34D399" : "#A1A1AA",
              }}
            >
              {s.desc}
            </span>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div
        style={{
          position: "absolute",
          bottom: 50,
          left: 56,
          right: 56,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <Img
            src={staticFile("configura_logo.svg")}
            style={{
              height: 20,
              width: "auto",
              filter: "brightness(0) invert(1) opacity(0.8)",
            }}
          />
          <Img
            src={staticFile("cet_logo.svg")}
            style={{
              height: 20,
              width: "auto",
              filter: "brightness(0) invert(1) opacity(0.8)",
            }}
          />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <Img
            src={staticFile("alysa_wordmark_white.svg")}
            style={{ height: 28, width: "auto" }}
          />
          <Img
            src={staticFile("servex_logo.svg")}
            style={{
              height: 26,
              width: "auto",
              filter: "brightness(0) invert(1)",
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

// =============================================================================
// 05: SELECTION BOX + 4 CERTIFIED DELIVERABLES ("Four Artifacts. One Run.")
// =============================================================================
export const LaunchPoster05: React.FC = () => {
  const ACCENT = "#10B981";
  const deliverables = [
    { ext: ".XML", label: "Certified CET Catalog", tag: "READY FOR CET" },
    { ext: ".XLSX", label: "Working Price Matrix", tag: "LIVE DATA" },
    { ext: ".CSV", label: "Client Delta Log", tag: "TRACEABLE" },
    { ext: ".PDF", label: "Executive Audit Report", tag: "SIGNED" },
  ];

  return (
    <AbsoluteFill
      style={{
        width: W,
        height: H,
        backgroundColor: "#08090C",
        fontFamily: FONT_SANS,
        color: "#FFFFFF",
        overflow: "hidden",
      }}
    >
      <TopoLayer opacity={0.75} tilt={66} color="#71717A" />
      <EditorialGridOverlay />

      {/* Top Header */}
      <div
        style={{
          position: "absolute",
          top: 52,
          left: 56,
          right: 56,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: FONT_MONO,
          fontSize: 12.5,
          letterSpacing: "0.16em",
          color: "#A1A1AA",
        }}
      >
        <span>SERVEXCOPILOT · DELIVERABLES</span>
        <span>100% CERTIFIED OUTPUT</span>
        <span>05 / 06</span>
      </div>

      {/* Prominent Dual Brand Bar above Bounding Box */}
      <div
        style={{
          position: "absolute",
          top: 112,
          left: 72,
          right: 72,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <Img
            src={staticFile("servex_logo.svg")}
            style={{
              height: 34,
              width: "auto",
              filter: "brightness(0) invert(1)",
            }}
          />
          <span style={{ color: "#52525B", fontSize: 22 }}>×</span>
          <Img
            src={staticFile("alysa_wordmark_white.svg")}
            style={{ height: 38, width: "auto" }}
          />
        </div>
        <span
          style={{
            fontFamily: FONT_MONO,
            fontSize: 12,
            letterSpacing: "0.14em",
            color: ACCENT,
            padding: "8px 14px",
            border: "1px solid rgba(16,185,129,0.35)",
            backgroundColor: "rgba(16,185,129,0.08)",
          }}
        >
          ● CERTIFIED PIPELINE
        </span>
      </div>

      {/* Bounding Box Title */}
      <div
        style={{
          position: "absolute",
          top: 195,
          left: 72,
          right: 72,
          height: 270,
          border: "1px solid rgba(255,255,255,0.22)",
          backgroundColor: "rgba(8,9,12,0.52)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {[
          { top: -8, left: -8 },
          { top: -8, right: -8 },
          { bottom: -8, left: -8 },
          { bottom: -8, right: -8 },
        ].map((pos, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              width: 16,
              height: 16,
              backgroundColor: ACCENT,
              ...pos,
            }}
          />
        ))}
        <div
          style={{
            fontSize: 84,
            fontWeight: 700,
            letterSpacing: "-0.045em",
            lineHeight: 0.96,
            textAlign: "center",
          }}
        >
          <div style={{ color: "#52525B" }}>Four Artifacts.</div>
          <div style={{ color: "#FFFFFF" }}>One Run.</div>
        </div>
      </div>

      {/* 2x2 Brutalist Deliverables Grid */}
      <div
        style={{
          position: "absolute",
          top: 525,
          left: 72,
          right: 72,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 20,
        }}
      >
        {deliverables.map((d) => (
          <div
            key={d.ext}
            style={{
              padding: "36px 34px",
              border: "1px solid rgba(255,255,255,0.16)",
              backgroundColor: "rgba(12,13,18,0.86)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              height: 255,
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
                  letterSpacing: "0.16em",
                  color: ACCENT,
                }}
              >
                {d.tag}
              </span>
              <span
                style={{
                  width: 8,
                  height: 8,
                  backgroundColor: ACCENT,
                }}
              />
            </div>
            <div>
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 48,
                  fontWeight: 700,
                  letterSpacing: "-0.03em",
                  color: "#FFFFFF",
                  marginBottom: 8,
                }}
              >
                {d.ext}
              </div>
              <div style={{ fontSize: 19, color: "#A1A1AA" }}>{d.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div
        style={{
          position: "absolute",
          bottom: 50,
          left: 72,
          right: 72,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: "1px solid rgba(255,255,255,0.12)",
          paddingTop: 22,
        }}
      >
        <span
          style={{
            fontFamily: FONT_MONO,
            fontSize: 12,
            letterSpacing: "0.14em",
            color: "#A1A1AA",
          }}
        >
          RLS VAULT · FULL AUDIT TRAIL
        </span>
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <Img
            src={staticFile("servex_logo.svg")}
            style={{
              height: 28,
              width: "auto",
              filter: "brightness(0) invert(1)",
            }}
          />
          <Img
            src={staticFile("alysa_wordmark_white.svg")}
            style={{ height: 28, width: "auto" }}
          />
          <Img
            src={staticFile("GLYNNE.svg")}
            style={{
              height: 20,
              width: "auto",
              filter: "brightness(0) invert(1)",
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

// =============================================================================
// 06: CLOSING LAUNCH MANIFESTO ("Not a replacement. Your exclusive copilot.")
// =============================================================================
export const LaunchPoster06: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        width: W,
        height: H,
        backgroundColor: "#0B0B0D",
        fontFamily: FONT_SANS,
        color: "#FFFFFF",
        overflow: "hidden",
      }}
    >
      <TopoLayer opacity={0.68} tilt={74} color="#71717A" />
      <EditorialGridOverlay />

      {/* Organic Atmospheric Halo */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "44%",
          width: 720,
          height: 460,
          borderRadius: "50%",
          transform: "translate(-50%, -50%) rotate(-14deg)",
          background:
            "radial-gradient(circle, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.04) 45%, transparent 72%)",
          filter: "blur(56px)",
          pointerEvents: "none",
        }}
      />

      {/* Top 4-column Micro Header */}
      <div
        style={{
          position: "absolute",
          top: 56,
          left: 64,
          right: 64,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: FONT_MONO,
          fontSize: 12.5,
          letterSpacing: "0.16em",
          color: "#A1A1AA",
        }}
      >
        <span>2026</span>
        <span>SERVEX × ALYSA</span>
        <span>LAUNCH MANIFESTO</span>
        <span style={{ color: "#FFFFFF" }}>06 / 06</span>
      </div>

      {/* Center Editorial Statement + Hero Dual-Brand Lockup */}
      <div
        style={{
          position: "absolute",
          top: 200,
          left: 68,
          right: 68,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 24,
            marginBottom: 44,
            padding: "16px 28px",
            borderRadius: 12,
            backgroundColor: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.18)",
          }}
        >
          <Img
            src={staticFile("servex_logo.svg")}
            style={{
              height: 38,
              width: "auto",
              filter: "brightness(0) invert(1)",
            }}
          />
          <span style={{ color: "#71717A", fontSize: 22 }}>×</span>
          <Img
            src={staticFile("alysa_wordmark_white.svg")}
            style={{ height: 42, width: "auto" }}
          />
        </div>

        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 13,
            letterSpacing: "0.2em",
            color: "#A1A1AA",
            marginBottom: 24,
          }}
        >
          BUILT FOR CATALOG ENGINEERS
        </div>

        <div
          style={{
            fontSize: 86,
            fontWeight: 600,
            letterSpacing: "-0.044em",
            lineHeight: 0.98,
          }}
        >
          <span style={{ color: "#6B7280" }}>Not a</span>
          <br />
          <span style={{ color: "#6B7280" }}>replacement.</span>
          <br />
          <span style={{ color: "#FFFFFF" }}>Your exclusive</span>
          <br />
          <span style={{ color: "#FFFFFF" }}>copilot.</span>
        </div>

        <p
          style={{
            marginTop: 48,
            fontSize: 25,
            fontWeight: 300,
            lineHeight: 1.45,
            color: "#D4D4D8",
            maxWidth: 660,
          }}
        >
          The machine absorbs the operational noise. You keep the judgment,
          the calm, and the vision.
        </p>
      </div>

      {/* Bottom Triple Brand Lockup + Acid-Lime Launch CTA */}
      <div
        style={{
          position: "absolute",
          bottom: 58,
          left: 68,
          right: 68,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: "1px solid rgba(255,255,255,0.14)",
          paddingTop: 26,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <Img
            src={staticFile("servex_logo.svg")}
            style={{
              height: 28,
              width: "auto",
              filter: "brightness(0) invert(1)",
            }}
          />
          <span style={{ color: "#52525B" }}>×</span>
          <Img
            src={staticFile("alysa_wordmark_white.svg")}
            style={{ height: 30, width: "auto" }}
          />
          <span style={{ color: "#52525B" }}>×</span>
          <Img
            src={staticFile("GLYNNE.svg")}
            style={{
              height: 20,
              width: "auto",
              filter: "brightness(0) invert(1)",
            }}
          />
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              padding: "16px 24px",
              borderRadius: 10,
              backgroundColor: "rgba(255,255,255,0.07)",
              border: "1px solid rgba(255,255,255,0.14)",
              fontSize: 15,
              fontWeight: 500,
              color: "#FFFFFF",
            }}
          >
            Discover SERVEXCOPILOT
          </div>
          <div
            style={{
              width: 68,
              height: 52,
              borderRadius: 10,
              backgroundColor: "#D9FF4B",
              color: "#0B0B0D",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 24,
              fontWeight: 600,
            }}
          >
            →
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
