import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import Topography from "../effects/Topography";

const FONT_SANS =
  'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
const FONT_MONO =
  '"SFMono-Regular", ui-monospace, Menlo, Monaco, Consolas, monospace';

const FLYER_W = 1080;
const FLYER_H = 1350;

const DarkTopoBg: React.FC<{ opacity?: number }> = ({ opacity = 0.78 }) => (
  <>
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <Topography
        lightMode={false}
        color="#71717A"
        lineCount={20}
        lineWidth={1.35}
        elevation={1.15}
        foreground={0.28}
        tilt={72}
        speed={0}
        direction="right"
        morph={0}
        glow={0.18}
        depthOfField={0}
        fog={0.28}
        mouseInteraction={false}
        intro={false}
        scale={0.78}
        opacity={0.72}
        markers="plus"
        style={{ width: "100%", height: "100%" }}
      />
    </div>
    <div
      style={{
        position: "absolute",
        inset: 0,
        background:
          "radial-gradient(ellipse 64% 52% at 50% 48%, rgba(7,7,9,0.52) 0%, rgba(7,7,9,0.34) 55%, rgba(7,7,9,0.82) 100%)",
        pointerEvents: "none",
      }}
    />
  </>
);

const LightTopoBg: React.FC<{ opacity?: number }> = ({ opacity = 0.72 }) => (
  <>
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <Topography
        lightMode
        color="#64748B"
        lineCount={20}
        lineWidth={1.35}
        elevation={1.15}
        foreground={0.28}
        tilt={72}
        speed={0}
        direction="right"
        morph={0}
        glow={0}
        depthOfField={0}
        fog={0.24}
        mouseInteraction={false}
        intro={false}
        scale={0.78}
        opacity={0.68}
        markers="plus"
        style={{ width: "100%", height: "100%" }}
      />
    </div>
    <div
      style={{
        position: "absolute",
        inset: 0,
        background:
          "radial-gradient(ellipse 68% 58% at 50% 46%, rgba(255,255,255,0.78) 0%, rgba(255,255,255,0.36) 60%, rgba(255,255,255,0.12) 100%)",
        pointerEvents: "none",
      }}
    />
  </>
);

const FlyerFrameHeader: React.FC<{
  left: string;
  right: string;
  dark?: boolean;
  accentDot?: string;
}> = ({ left, right, dark = true, accentDot }) => (
  <div
    style={{
      position: "absolute",
      top: 52,
      left: 60,
      right: 60,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      zIndex: 20,
    }}
  >
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <span
        style={{
          width: 8,
          height: 8,
          borderRadius: "50%",
          backgroundColor: accentDot ?? (dark ? "#10B981" : "#111111"),
          boxShadow: accentDot ? `0 0 12px ${accentDot}` : "0 0 10px rgba(16,185,129,0.65)",
        }}
      />
      <span
        style={{
          fontFamily: FONT_MONO,
          fontSize: 13,
          fontWeight: 600,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: dark ? "#E4E4E7" : "#27272A",
        }}
      >
        {left}
      </span>
    </div>
    <span
      style={{
        fontFamily: FONT_MONO,
        fontSize: 12,
        fontWeight: 600,
        letterSpacing: "0.16em",
        textTransform: "uppercase",
        color: dark ? "#FFFFFF" : "#111111",
        padding: "8px 16px",
        borderRadius: 999,
        border: dark
          ? "1px solid rgba(255,255,255,0.22)"
          : "1px solid rgba(17,17,17,0.18)",
        backgroundColor: dark
          ? "rgba(255,255,255,0.08)"
          : "rgba(255,255,255,0.92)",
        boxShadow: dark
          ? "0 8px 24px rgba(0,0,0,0.35)"
          : "0 8px 20px rgba(17,17,17,0.06)",
      }}
    >
      {right}
    </span>
  </div>
);

const FlyerFooter: React.FC<{
  dark?: boolean;
  caption: string;
  cta?: string;
}> = ({ dark = true, caption, cta = "MEET SERVEXCOPILOT →" }) => (
  <div
    style={{
      position: "absolute",
      bottom: 48,
      left: 60,
      right: 60,
      paddingTop: 22,
      borderTop: dark
        ? "1px solid rgba(255,255,255,0.14)"
        : "1px solid rgba(17,17,17,0.12)",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      zIndex: 20,
    }}
  >
    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
      <span
        style={{
          fontFamily: FONT_MONO,
          fontSize: 12.5,
          fontWeight: 600,
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          color: dark ? "#FFFFFF" : "#111111",
        }}
      >
        {cta}
      </span>
      <span
        style={{
          fontFamily: FONT_MONO,
          fontSize: 11,
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          color: dark ? "#A1A1AA" : "#71717A",
        }}
      >
        {caption}
      </span>
    </div>
    <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
      <Img
        src={staticFile("servex_logo.svg")}
        style={{
          height: 22,
          width: "auto",
          filter: dark ? "brightness(0) invert(1) opacity(0.95)" : "none",
        }}
      />
      <span
        style={{
          width: 1,
          height: 18,
          backgroundColor: dark ? "rgba(255,255,255,0.24)" : "rgba(17,17,17,0.2)",
        }}
      />
      <Img
        src={staticFile("GLYNNE.svg")}
        style={{
          height: 18,
          width: "auto",
          filter: dark ? "brightness(0) invert(1) opacity(0.9)" : "none",
        }}
      />
    </div>
  </div>
);

// =============================================================================
// FLYER 1: MEET SERVEXCOPILOT × ALYSA (DARK LAUNCH HERO)
// =============================================================================
const ACRONYM_TOKENS = [
  { lead: "", rest: "AI", muted: true },
  { lead: "A", rest: "UTONOMOUS", muted: false },
  { lead: "", rest: "&", muted: true },
  { lead: "Y", rest: "IELD", muted: false },
  { lead: "S", rest: "YSTEM", muted: false },
  { lead: "A", rest: "RCHITECT", muted: false },
];

export const FlyerAlysaHeroDark: React.FC = () => {
  const orbitNodes = [
    { tag: "CET", label: "CET Designer", angle: -48 },
    { tag: "XML", label: "OFDA XML", angle: 16 },
    { tag: "MCP", label: "Harness AI", angle: 132 },
    { tag: "100%", label: "Safe Catalog", angle: 204 },
  ];

  return (
    <AbsoluteFill
      style={{
        width: FLYER_W,
        height: FLYER_H,
        backgroundColor: "#070709",
        fontFamily: FONT_SANS,
        color: "#FFFFFF",
        overflow: "hidden",
      }}
    >
      <DarkTopoBg opacity={0.82} />
      <FlyerFrameHeader
        left="SERVEXCOPILOT · OFFICIAL LAUNCH"
        right="NEW RELEASE · 2026"
        dark
        accentDot="#10B981"
      />

      {/* Centerpiece: Brand Lockup + Orbital Ring */}
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          padding: "76px 72px 96px",
          zIndex: 10,
        }}
      >
        {/* Top Product Brand Lockup */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            marginBottom: 24,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 14,
              padding: "10px 22px",
              borderRadius: 999,
              backgroundColor: "rgba(15, 16, 22, 0.88)",
              border: "1px solid rgba(255,255,255,0.16)",
              marginBottom: 14,
            }}
          >
            <Img
              src={staticFile("servex_logo.svg")}
              style={{
                height: 20,
                width: "auto",
                filter: "brightness(0) invert(1)",
              }}
            />
            <span style={{ color: "#52525B", fontSize: 16 }}>×</span>
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 13,
                fontWeight: 600,
                letterSpacing: "0.16em",
                color: "#FFFFFF",
              }}
            >
              SERVEXCOPILOT
            </span>
          </div>
        </div>

        {/* Architectural Orbital Rings */}
        <div
          style={{
            position: "relative",
            width: 610,
            height: 610,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: "50%",
              border: "1px solid rgba(255,255,255,0.14)",
              background:
                "radial-gradient(circle, rgba(255,255,255,0.03) 0%, rgba(7,7,9,0) 70%)",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 64,
              borderRadius: "50%",
              border: "1px dashed rgba(255,255,255,0.16)",
            }}
          />

          {/* Orbital Nodes */}
          {orbitNodes.map((node) => {
            const rad = (node.angle * Math.PI) / 180;
            const r = 305;
            const x = Math.cos(rad) * r;
            const y = Math.sin(rad) * r;
            return (
              <div
                key={node.tag}
                style={{
                  position: "absolute",
                  left: "50%",
                  top: "50%",
                  transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                  padding: "10px 18px",
                  borderRadius: 999,
                  backgroundColor: "rgba(14, 15, 20, 0.94)",
                  border: "1px solid rgba(255,255,255,0.20)",
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  boxShadow: "0 14px 36px rgba(0,0,0,0.65)",
                }}
              >
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 12,
                    fontWeight: 700,
                    color: node.tag === "100%" ? "#34D399" : "#FFFFFF",
                    letterSpacing: "0.08em",
                  }}
                >
                  {node.tag}
                </span>
                <span
                  style={{
                    fontSize: 13,
                    color: "#D4D4D8",
                    letterSpacing: "0.02em",
                  }}
                >
                  {node.label}
                </span>
              </div>
            );
          })}

          {/* Core ALYSA Wordmark */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              zIndex: 5,
            }}
          >
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: 12.5,
                fontWeight: 600,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "#A1A1AA",
                marginBottom: 20,
              }}
            >
              INTRODUCING OUR AI TALENT
            </div>

            <Img
              src={staticFile("alysa_wordmark_white.svg")}
              style={{
                width: 410,
                height: "auto",
                filter: "drop-shadow(0 0 36px rgba(255,255,255,0.18))",
              }}
            />

            <div
              style={{
                width: 220,
                height: 1,
                marginTop: 24,
                marginBottom: 20,
                background:
                  "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.5) 50%, rgba(255,255,255,0) 100%)",
              }}
            />

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                gap: "8px 14px",
                maxWidth: 460,
              }}
            >
              {ACRONYM_TOKENS.map((t, idx) => (
                <span
                  key={idx}
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 13,
                    fontWeight: 500,
                    letterSpacing: "0.18em",
                    color: t.muted ? "#71717A" : "#E4E4E7",
                  }}
                >
                  {t.lead && (
                    <span style={{ color: "#FFFFFF", fontWeight: 700 }}>
                      {t.lead}
                    </span>
                  )}
                  {t.rest}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Marketing Headline + Action Pills */}
        <div
          style={{
            marginTop: 34,
            fontSize: 34,
            fontWeight: 300,
            letterSpacing: "-0.026em",
            lineHeight: 1.25,
            textAlign: "center",
            color: "#F4F4F5",
            maxWidth: 740,
          }}
        >
          The AI Copilot for{" "}
          <span style={{ color: "#FFFFFF", fontWeight: 600 }}>
            CET &amp; OFDA XML
          </span>{" "}
          catalog engineering.
        </div>

        <div
          style={{
            marginTop: 22,
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          {["AUDIT", "EDIT LIVE", "INJECT XML", "CERTIFY"].map((pill) => (
            <span
              key={pill}
              style={{
                fontFamily: FONT_MONO,
                fontSize: 11.5,
                fontWeight: 600,
                letterSpacing: "0.14em",
                color: "#D4D4D8",
                padding: "8px 16px",
                borderRadius: 999,
                backgroundColor: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.14)",
              }}
            >
              {pill}
            </span>
          ))}
        </div>
      </AbsoluteFill>

      <FlyerFooter
        dark
        cta="DISCOVER SERVEXCOPILOT →"
        caption="SERVEX × ALYSA · ENTERPRISE CATALOG AI"
      />
    </AbsoluteFill>
  );
};

// =============================================================================
// FLYER 2: INTRODUCING SERVEXCOPILOT (LIGHT LAUNCH POST)
// =============================================================================
export const FlyerServexCopilotLight: React.FC = () => {
  const pillars = [
    { code: "01", title: "Ingest", sub: "OFDA XML" },
    { code: "02", title: "Orchestrate", sub: "MCP Engine" },
    { code: "03", title: "Edit Live", sub: "Zero-Export" },
    { code: "04", title: "Certify", sub: "100% Safe" },
  ];

  return (
    <AbsoluteFill
      style={{
        width: FLYER_W,
        height: FLYER_H,
        backgroundColor: "#FFFFFF",
        fontFamily: FONT_SANS,
        color: "#111111",
        overflow: "hidden",
      }}
    >
      <LightTopoBg opacity={0.78} />
      <FlyerFrameHeader
        left="SERVEX × CONFIGURA ECOSYSTEM"
        right="NOW LAUNCHING"
        dark={false}
        accentDot="#111111"
      />

      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          padding: "104px 68px 112px",
          zIndex: 10,
        }}
      >
        {/* SERVEX Logo + Copilot Badge */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
            marginBottom: 28,
            padding: "12px 24px",
            borderRadius: 999,
            backgroundColor: "rgba(255,255,255,0.92)",
            border: "1px solid rgba(17,17,17,0.12)",
            boxShadow: "0 10px 28px rgba(17,17,17,0.06)",
          }}
        >
          <Img
            src={staticFile("servex_logo.svg")}
            style={{ width: 148, height: "auto" }}
          />
          <span
            style={{
              width: 1,
              height: 20,
              backgroundColor: "rgba(17,17,17,0.16)",
            }}
          />
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: "0.14em",
              color: "#111111",
            }}
          >
            SERVEXCOPILOT
          </span>
        </div>

        {/* Eyebrow */}
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 13,
            fontWeight: 600,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#52525B",
            marginBottom: 16,
          }}
        >
          NEXT-GEN CATALOG ORCHESTRATION
        </div>

        {/* Display Headline */}
        <h1
          style={{
            margin: 0,
            fontSize: 74,
            fontWeight: 300,
            letterSpacing: "-0.04em",
            lineHeight: 1.04,
            textAlign: "center",
            color: "#111111",
            maxWidth: 880,
          }}
        >
          Goodbye manual .db3.
          <br />
          <span style={{ fontWeight: 600 }}>Hello SERVEXCOPILOT.</span>
        </h1>

        <p
          style={{
            marginTop: 24,
            marginBottom: 0,
            fontSize: 23,
            fontWeight: 400,
            lineHeight: 1.44,
            textAlign: "center",
            color: "#3F3F46",
            maxWidth: 690,
          }}
        >
          Meet ALYSA — the AI copilot built for Configura &amp; CET Designer
          teams to audit, edit, and certify OFDA XML catalogs in minutes.
        </p>

        {/* Glass Command Preview Card */}
        <div
          style={{
            marginTop: 46,
            width: "100%",
            maxWidth: 880,
            borderRadius: 24,
            backgroundColor: "rgba(255,255,255,0.94)",
            border: "1px solid #D4D4D8",
            boxShadow: "0 28px 64px rgba(17,17,17,0.10)",
            padding: "32px 36px",
          }}
        >
          {/* Window Bar */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              paddingBottom: 22,
              borderBottom: "1px solid #E4E4E7",
              marginBottom: 24,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: "50%",
                  backgroundColor: "#10B981",
                }}
              />
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 13,
                  fontWeight: 600,
                  letterSpacing: "0.08em",
                  color: "#111111",
                }}
              >
                SERVEXCOPILOT · POWERED BY ALYSA
              </span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <Img
                src={staticFile("configura_logo.svg")}
                style={{ height: 19, width: "auto", opacity: 0.8 }}
              />
              <Img
                src={staticFile("cet_logo.svg")}
                style={{ height: 19, width: "auto", opacity: 0.8 }}
              />
            </div>
          </div>

          {/* 4 Architectural Pillars */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: 16,
            }}
          >
            {pillars.map((p) => (
              <div
                key={p.code}
                style={{
                  padding: "20px 18px",
                  borderRadius: 14,
                  backgroundColor: "#F8FAFC",
                  border: "1px solid #E4E4E7",
                }}
              >
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 11.5,
                    fontWeight: 600,
                    color: "#71717A",
                    letterSpacing: "0.14em",
                    marginBottom: 10,
                  }}
                >
                  {p.code}
                </div>
                <div
                  style={{
                    fontSize: 21,
                    fontWeight: 600,
                    letterSpacing: "-0.02em",
                    color: "#111111",
                    marginBottom: 4,
                  }}
                >
                  {p.title}
                </div>
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 12,
                    color: "#52525B",
                  }}
                >
                  {p.sub}
                </div>
              </div>
            ))}
          </div>

          {/* Marketing Highlight Strip */}
          <div
            style={{
              marginTop: 22,
              paddingTop: 18,
              borderTop: "1px solid #F4F4F5",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 12,
                letterSpacing: "0.1em",
                color: "#52525B",
              }}
            >
              20+ YEARS OF CATALOG LEADERSHIP · SINCE 2004
            </span>
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: "0.1em",
                color: "#111111",
                padding: "6px 14px",
                borderRadius: 999,
                backgroundColor: "#F4F4F5",
              }}
            >
              EXPLORE THE PLATFORM →
            </span>
          </div>
        </div>
      </AbsoluteFill>

      <FlyerFooter
        dark={false}
        cta="INTRODUCING SERVEXCOPILOT →"
        caption="BUILT FOR CONFIGURA & CET DESIGNER TEAMS"
      />
    </AbsoluteFill>
  );
};

// =============================================================================
// FLYER 3: ALYSA × MCP ARCHITECTURE & DELIVERABLES (DARK)
// =============================================================================
export const FlyerAlysaEcosystemDark: React.FC = () => {
  const deliverables = [
    { ext: ".XML", name: "Certified CET Catalog" },
    { ext: ".XLSX", name: "Working Matrix" },
    { ext: ".CSV", name: "Client Delta Log" },
    { ext: ".PDF", name: "Executive Audit" },
  ];

  return (
    <AbsoluteFill
      style={{
        width: FLYER_W,
        height: FLYER_H,
        backgroundColor: "#070709",
        fontFamily: FONT_SANS,
        color: "#FFFFFF",
        overflow: "hidden",
      }}
    >
      <DarkTopoBg opacity={0.78} />
      <FlyerFrameHeader
        left="SERVEXCOPILOT · ALYSA × MCP"
        right="ARCHITECTURAL HARNESS"
        dark
        accentDot="#38BDF8"
      />

      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          padding: "104px 64px 114px",
          zIndex: 10,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            marginBottom: 26,
          }}
        >
          <Img
            src={staticFile("alysa_wordmark_white.svg")}
            style={{ width: 210, height: "auto" }}
          />
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: "0.16em",
              color: "#38BDF8",
              padding: "6px 14px",
              borderRadius: 999,
              border: "1px solid rgba(56,189,248,0.32)",
              backgroundColor: "rgba(56,189,248,0.08)",
            }}
          >
            MCP ENGINE
          </span>
        </div>

        <h1
          style={{
            margin: 0,
            fontSize: 64,
            fontWeight: 300,
            letterSpacing: "-0.036em",
            lineHeight: 1.08,
            textAlign: "center",
            color: "#FFFFFF",
            maxWidth: 840,
          }}
        >
          Precision tools.{" "}
          <span style={{ color: "#A1A1AA" }}>Zero guesswork.</span>
        </h1>

        <p
          style={{
            marginTop: 22,
            marginBottom: 42,
            fontSize: 22,
            fontWeight: 300,
            lineHeight: 1.45,
            textAlign: "center",
            color: "#D4D4D8",
            maxWidth: 680,
          }}
        >
          SERVEXCOPILOT connects frontier AI directly to deterministic catalog
          engineering — delivering four certified artifacts on every run.
        </p>

        {/* Central Architecture Card */}
        <div
          style={{
            width: "100%",
            maxWidth: 890,
            borderRadius: 24,
            backgroundColor: "rgba(14, 15, 20, 0.90)",
            border: "1px solid rgba(255,255,255,0.16)",
            padding: "34px 36px",
            boxShadow: "0 30px 70px rgba(0,0,0,0.7)",
          }}
        >
          {/* Card Header */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 22,
            }}
          >
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: "0.16em",
                color: "#34D399",
              }}
            >
              ● HARNESS AI PIPELINE · 100% DETERMINISTIC
            </span>
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 11.5,
                letterSpacing: "0.14em",
                color: "#A1A1AA",
              }}
            >
              ZERO-EXPORT WORKFLOW
            </span>
          </div>

          {/* Pipeline Flow */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 14,
              marginBottom: 30,
            }}
          >
            {[
              { tag: "INPUT", title: "OFDA XML" },
              { tag: "CORE", title: "MCP Harness" },
              { tag: "VERIFY", title: "Pre-Audit" },
              { tag: "OUTPUT", title: "100% Safe" },
            ].map((step, i, arr) => (
              <React.Fragment key={step.tag}>
                <div
                  style={{
                    flex: 1,
                    padding: "18px 16px",
                    borderRadius: 14,
                    backgroundColor: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 11,
                      letterSpacing: "0.16em",
                      color: step.tag === "OUTPUT" ? "#34D399" : "#A1A1AA",
                      marginBottom: 6,
                    }}
                  >
                    {step.tag}
                  </div>
                  <div
                    style={{
                      fontSize: 18,
                      fontWeight: 600,
                      color: "#FFFFFF",
                    }}
                  >
                    {step.title}
                  </div>
                </div>
                {i < arr.length - 1 && (
                  <span
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 16,
                      color: "#71717A",
                    }}
                  >
                    →
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* 4 Certified Deliverables */}
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 11.5,
              fontWeight: 600,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "#A1A1AA",
              marginBottom: 14,
            }}
          >
            CERTIFIED DELIVERABLES
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: 14,
            }}
          >
            {deliverables.map((d) => (
              <div
                key={d.ext}
                style={{
                  padding: "18px 16px",
                  borderRadius: 14,
                  backgroundColor: "#090A0D",
                  border: "1px solid rgba(255,255,255,0.12)",
                }}
              >
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 20,
                    fontWeight: 600,
                    color: "#FFFFFF",
                    marginBottom: 6,
                  }}
                >
                  {d.ext}
                </div>
                <div style={{ fontSize: 13.5, color: "#A1A1AA" }}>{d.name}</div>
              </div>
            ))}
          </div>
        </div>
      </AbsoluteFill>

      <FlyerFooter
        dark
        cta="REQUEST EARLY ACCESS →"
        caption="SERVEXCOPILOT · OFDA XML · VECTOR MATRIX"
      />
    </AbsoluteFill>
  );
};

// =============================================================================
// FLYER 4: COPILOT PHILOSOPHY (DARK) — Social Launch Manifesto
// =============================================================================
export const FlyerCopilotPhilosophyDark: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        width: FLYER_W,
        height: FLYER_H,
        backgroundColor: "#070709",
        fontFamily: FONT_SANS,
        color: "#FFFFFF",
        overflow: "hidden",
      }}
    >
      <DarkTopoBg opacity={0.74} />
      <FlyerFrameHeader
        left="SERVEXCOPILOT · LAUNCH MANIFESTO"
        right="HUMAN + AI"
        dark
        accentDot="#FFFFFF"
      />

      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          padding: "0 84px",
          zIndex: 10,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            maxWidth: 880,
          }}
        >
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "#A1A1AA",
              marginBottom: 32,
            }}
          >
            BUILT FOR CATALOG ENGINEERS
          </div>

          <div
            style={{
              fontSize: 78,
              fontWeight: 300,
              letterSpacing: "-0.04em",
              lineHeight: 1.06,
              color: "#FFFFFF",
            }}
          >
            Not a replacement.
            <br />
            <span style={{ color: "#A1A1AA" }}>Your exclusive copilot.</span>
          </div>

          <div
            style={{
              width: 200,
              height: 1,
              marginTop: 42,
              marginBottom: 40,
              background:
                "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.55) 50%, rgba(255,255,255,0) 100%)",
            }}
          />

          <p
            style={{
              margin: 0,
              fontSize: 28,
              fontWeight: 300,
              lineHeight: 1.48,
              color: "#E4E4E7",
              maxWidth: 740,
            }}
          >
            The machine absorbs the operational noise.
            <br />
            You keep the judgment, the calm, and the vision.
          </p>

          <div
            style={{
              marginTop: 52,
              display: "flex",
              alignItems: "center",
              gap: 20,
              padding: "16px 32px",
              borderRadius: 999,
              border: "1px solid rgba(255,255,255,0.20)",
              backgroundColor: "rgba(15, 16, 22, 0.88)",
              boxShadow: "0 18px 42px rgba(0,0,0,0.5)",
            }}
          >
            <Img
              src={staticFile("servex_logo.svg")}
              style={{
                height: 20,
                width: "auto",
                filter: "brightness(0) invert(1)",
              }}
            />
            <span
              style={{
                width: 1,
                height: 18,
                backgroundColor: "rgba(255,255,255,0.22)",
              }}
            />
            <Img
              src={staticFile("alysa_wordmark_white.svg")}
              style={{ height: 22, width: "auto" }}
            />
            <span
              style={{
                width: 1,
                height: 18,
                backgroundColor: "rgba(255,255,255,0.22)",
              }}
            />
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 12.5,
                fontWeight: 600,
                letterSpacing: "0.14em",
                color: "#FFFFFF",
              }}
            >
              SERVEXCOPILOT
            </span>
          </div>
        </div>
      </AbsoluteFill>

      <FlyerFooter
        dark
        cta="FOLLOW THE LAUNCH · SERVEXCOPILOT →"
        caption="SERVEX × ALYSA · GLYNNE AI ENGINEERING"
      />
    </AbsoluteFill>
  );
};
