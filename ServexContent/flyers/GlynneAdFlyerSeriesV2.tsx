import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import Topography from "../effects/Topography";

const FONT_SANS =
  'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
const FONT_CONDENSED =
  '"Arial Narrow", "Helvetica Neue", Impact, system-ui, sans-serif';
const FONT_MONO =
  '"SFMono-Regular", ui-monospace, Menlo, Monaco, Consolas, monospace';

export const V2_W = 1080;
export const V2_H = 1350;

const GrainOverlay: React.FC<{ opacity?: number }> = ({ opacity = 0.08 }) => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      opacity,
      pointerEvents: "none",
      backgroundImage:
        "radial-gradient(rgba(255,255,255,0.32) 1px, transparent 0), radial-gradient(rgba(0,0,0,0.42) 1px, transparent 0)",
      backgroundSize: "3px 3px, 5px 5px",
      backgroundPosition: "0 0, 1px 2px",
    }}
  />
);

// =============================================================================
// 06: FREE DEV API / H100 — TECHNICAL BLUEPRINT + LEFT EDITORIAL RAIL (LIGHT)
// =============================================================================
export const AdFlyer06ApiZeroPaywalls: React.FC = () => (
  <AbsoluteFill
    style={{
      width: V2_W,
      height: V2_H,
      backgroundColor: "#F4F4F5",
      fontFamily: FONT_SANS,
      color: "#111111",
      overflow: "hidden",
    }}
  >
    <Img
      src={staticFile("glynne/nvidia_h100_schematic.jpg")}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        objectFit: "cover",
        filter: "grayscale(100%) invert(1) contrast(1.15) brightness(1.08)",
        opacity: 0.24,
      }}
    />
    <div
      style={{
        position: "absolute",
        inset: 0,
        background:
          "linear-gradient(90deg, rgba(244,244,245,0.94) 0%, rgba(244,244,245,0.72) 55%, rgba(244,244,245,0.88) 100%)",
      }}
    />
    <GrainOverlay opacity={0.05} />

    {/* Vertical Left Architectural Rail */}
    <div
      style={{
        position: "absolute",
        left: 112,
        top: 0,
        bottom: 0,
        width: 1,
        backgroundColor: "rgba(17,17,17,0.2)",
      }}
    />

    {/* Top Right Mark */}
    <div
      style={{
        position: "absolute",
        top: 60,
        right: 68,
        display: "flex",
        alignItems: "center",
        gap: 16,
      }}
    >
      <span
        style={{
          fontFamily: FONT_MONO,
          fontSize: 13,
          letterSpacing: "0.2em",
          color: "#52525B",
        }}
      >
        GLYNNE S.A.S. · 06
      </span>
      <Img src={staticFile("GLYNNE.svg")} style={{ height: 52, width: "auto" }} />
    </div>

    {/* Rotated Vertical Label on Left Rail */}
    <div
      style={{
        position: "absolute",
        left: 62,
        top: 720,
        transform: "rotate(-90deg)",
        transformOrigin: "left top",
        fontFamily: FONT_MONO,
        fontSize: 13,
        letterSpacing: "0.26em",
        color: "#52525B",
        textTransform: "uppercase",
        whiteSpace: "nowrap",
      }}
    >
      FREE DEV ENVIRONMENT · NVIDIA H100 · ZERO BILLING
    </div>

    {/* Center-Right Philosophical Headline */}
    <div
      style={{
        position: "absolute",
        left: 168,
        right: 68,
        top: 310,
      }}
    >
      <div
        style={{
          fontFamily: FONT_MONO,
          fontSize: 14,
          letterSpacing: "0.2em",
          color: "#52525B",
          marginBottom: 24,
        }}
      >
        AXGLYNNE · UNIFIED API GATEWAY
      </div>

      <h1
        style={{
          margin: 0,
          fontSize: 96,
          fontWeight: 800,
          letterSpacing: "-0.045em",
          lineHeight: 0.94,
          color: "#111111",
        }}
      >
        Code Shouldn&apos;t
        <br />
        Wait for a
        <br />
        <span style={{ color: "#71717A", fontWeight: 500 }}>Credit Card.</span>
      </h1>

      <p
        style={{
          margin: "40px 0 0",
          fontSize: 25,
          fontWeight: 400,
          lineHeight: 1.45,
          color: "#3F3F46",
          maxWidth: 680,
        }}
      >
        Build without paywalls. Drop-in OpenAI SDK compatibility on dedicated
        NVIDIA H100 clusters—built for engineers, not billing cycles.
      </p>
    </div>

    {/* Bottom Spec Row */}
    <div
      style={{
        position: "absolute",
        left: 168,
        right: 68,
        bottom: 68,
        paddingTop: 24,
        borderTop: "1px solid rgba(17,17,17,0.18)",
        display: "flex",
        justifyContent: "space-between",
        fontFamily: FONT_MONO,
        fontSize: 13,
        letterSpacing: "0.14em",
        color: "#27272A",
      }}
    >
      <span>PYTHON · NODE.JS · COLAB</span>
      <span>AXGLYNNE.COM</span>
    </div>
  </AbsoluteFill>
);

// =============================================================================
// 07: OPEN-WEIGHTS — TOP/BOTTOM SPLIT + CENTRAL HORIZON LOGO (DARK)
// =============================================================================
export const AdFlyer07OpenWeightsFreedom: React.FC = () => (
  <AbsoluteFill
    style={{
      width: V2_W,
      height: V2_H,
      backgroundColor: "#09090B",
      fontFamily: FONT_SANS,
      color: "#FFFFFF",
      overflow: "hidden",
    }}
  >
    <Img
      src={staticFile("glynne/bento_pathways_1789090709044.png")}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        objectFit: "cover",
        filter: "grayscale(100%) contrast(1.25) brightness(0.35)",
      }}
    />
    <div
      style={{
        position: "absolute",
        inset: 0,
        background:
          "radial-gradient(ellipse 75% 55% at 50% 50%, rgba(9,9,11,0.4) 0%, rgba(9,9,11,0.92) 100%)",
      }}
    />
    <GrainOverlay opacity={0.1} />

    {/* Top Statement */}
    <div
      style={{
        position: "absolute",
        top: 84,
        left: 72,
        right: 72,
        textAlign: "center",
      }}
    >
      <div
        style={{
          fontFamily: FONT_MONO,
          fontSize: 13,
          letterSpacing: "0.24em",
          color: "#A1A1AA",
          marginBottom: 24,
        }}
      >
        AXGLYNNE · OPEN-WEIGHTS LIBRARY
      </div>
      <h1
        style={{
          margin: 0,
          fontSize: 88,
          fontWeight: 800,
          letterSpacing: "-0.045em",
          lineHeight: 0.96,
        }}
      >
        Intelligence Belongs
        <br />
        <span style={{ color: "#71717A", fontWeight: 500 }}>to Everyone.</span>
      </h1>
    </div>

    {/* Central Infinite Horizon Line + Prominent GLYNNE Logo */}
    <div
      style={{
        position: "absolute",
        top: "50%",
        left: 0,
        right: 0,
        transform: "translateY(-50%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          height: 1,
          backgroundColor: "rgba(255,255,255,0.22)",
        }}
      />
      <div
        style={{
          position: "relative",
          padding: "28px 36px",
          backgroundColor: "#09090B",
          border: "1px solid rgba(255,255,255,0.28)",
        }}
      >
        <Img
          src={staticFile("GLYNNE.svg")}
          style={{
            height: 112,
            width: "auto",
            filter: "brightness(0) invert(1)",
          }}
        />
      </div>
    </div>

    {/* Bottom Manifesto + Models */}
    <div
      style={{
        position: "absolute",
        bottom: 84,
        left: 72,
        right: 72,
        textAlign: "center",
      }}
    >
      <div
        style={{
          fontSize: 28,
          fontWeight: 500,
          letterSpacing: "-0.02em",
          color: "#E4E4E7",
          marginBottom: 28,
        }}
      >
        Zero Gatekeepers. Zero Token Tax.
      </div>
      <div
        style={{
          fontFamily: FONT_MONO,
          fontSize: 14,
          letterSpacing: "0.18em",
          color: "#A1A1AA",
        }}
      >
        LLAMA · QWEN 2.5 · DEEPSEEK · MISTRAL · PHI-4 · GEMMA
      </div>
      <div
        style={{
          marginTop: 26,
          fontFamily: FONT_MONO,
          fontSize: 12,
          letterSpacing: "0.22em",
          color: "#71717A",
        }}
      >
        GLYNNE S.A.S. · AXGLYNNE.COM
      </div>
    </div>
  </AbsoluteFill>
);

// =============================================================================
// 08: QLoRA FINE-TUNING — STONE GRAY MAGAZINE SPREAD (MID-TONE GRAY)
// =============================================================================
export const AdFlyer08QloraOwnMind: React.FC = () => (
  <AbsoluteFill
    style={{
      width: V2_W,
      height: V2_H,
      backgroundColor: "#D4D4D8",
      fontFamily: FONT_SANS,
      color: "#111111",
      overflow: "hidden",
    }}
  >
    <div
      style={{
        position: "absolute",
        inset: 0,
        opacity: 0.45,
      }}
    >
      <Topography
        lightMode
        color="#71717A"
        lineCount={22}
        lineWidth={1.3}
        elevation={1.25}
        foreground={0.3}
        tilt={76}
        speed={0}
        direction="left"
        morph={0}
        glow={0}
        depthOfField={0}
        fog={0.22}
        mouseInteraction={false}
        intro={false}
        scale={0.78}
        opacity={0.75}
        markers="plus"
        style={{ width: "100%", height: "100%" }}
      />
    </div>
    <GrainOverlay opacity={0.07} />

    {/* Top Right Editorial Block */}
    <div
      style={{
        position: "absolute",
        top: 76,
        left: 72,
        right: 72,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
      }}
    >
      <Img src={staticFile("GLYNNE.svg")} style={{ height: 92, width: "auto" }} />
      <div
        style={{
          textAlign: "right",
          fontFamily: FONT_MONO,
          fontSize: 13,
          letterSpacing: "0.18em",
          color: "#27272A",
          lineHeight: 1.6,
        }}
      >
        AXGLYNNE STUDIO
        <br />
        QLoRA · 4-BIT NF4
        <br />
        UNSLOTH + GROQ
      </div>
    </div>

    {/* Middle Asymmetric Headline */}
    <div
      style={{
        position: "absolute",
        top: 390,
        left: 72,
        right: 72,
      }}
    >
      <div
        style={{
          fontSize: 44,
          fontWeight: 500,
          letterSpacing: "-0.03em",
          color: "#52525B",
          marginBottom: 14,
        }}
      >
        Generic models give generic answers.
      </div>
      <h1
        style={{
          margin: 0,
          fontFamily: FONT_CONDENSED,
          fontSize: 148,
          fontWeight: 900,
          letterSpacing: "-0.03em",
          lineHeight: 0.88,
          color: "#111111",
          textTransform: "uppercase",
        }}
      >
        TRAIN YOUR
        <br />
        OWN MIND.
      </h1>
    </div>

    {/* Bottom Left Manifesto */}
    <div
      style={{
        position: "absolute",
        bottom: 76,
        left: 72,
        right: 72,
        paddingTop: 24,
        borderTop: "2px solid #111111",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-end",
      }}
    >
      <div
        style={{
          fontSize: 20,
          fontWeight: 500,
          lineHeight: 1.4,
          color: "#18181B",
          maxWidth: 580,
        }}
      >
        Turn raw domain documents into custom QLoRA adapters—tuned on your
        data, exported to your infrastructure.
      </div>
      <div
        style={{
          fontFamily: FONT_MONO,
          fontSize: 13,
          letterSpacing: "0.18em",
          color: "#27272A",
          textAlign: "right",
        }}
      >
        GLYNNE S.A.S.
        <br />
        08 / 2027
      </div>
    </div>
  </AbsoluteFill>
);

// =============================================================================
// 09: GLYNNE STUDIO — SWISS 3-BAND WHITE TOPOGRAPHY POSTER (PURE WHITE)
// =============================================================================
export const AdFlyer09StudioAutonomy: React.FC = () => (
  <AbsoluteFill
    style={{
      width: V2_W,
      height: V2_H,
      backgroundColor: "#FFFFFF",
      fontFamily: FONT_SANS,
      color: "#111111",
      overflow: "hidden",
      padding: 56,
    }}
  >
    <div style={{ position: "absolute", inset: 0, opacity: 0.55 }}>
      <Topography
        lightMode
        color="#94A3B8"
        lineCount={18}
        lineWidth={1.2}
        elevation={1.1}
        foreground={0.25}
        tilt={72}
        speed={0}
        direction="right"
        morph={0}
        glow={0}
        depthOfField={0}
        fog={0.25}
        mouseInteraction={false}
        intro={false}
        scale={0.85}
        opacity={0.7}
        markers="plus"
        style={{ width: "100%", height: "100%" }}
      />
    </div>

    {/* Double Inner Swiss Frame */}
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        border: "1px solid rgba(17,17,17,0.22)",
        padding: 48,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      {/* Band 1: Brand Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          paddingBottom: 28,
          borderBottom: "1px solid rgba(17,17,17,0.16)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <Img src={staticFile("GLYNNE.svg")} style={{ height: 64, width: "auto" }} />
          <div>
            <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: "-0.03em" }}>
              GLYNNE STUDIO
            </div>
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: 12,
                letterSpacing: "0.18em",
                color: "#71717A",
              }}
            >
              BY GLYNNE S.A.S.
            </div>
          </div>
        </div>
        <span
          style={{
            fontFamily: FONT_MONO,
            fontSize: 13,
            letterSpacing: "0.16em",
            color: "#52525B",
          }}
        >
          AXGLYNNE / 09
        </span>
      </div>

      {/* Band 2: Massive Philosophical Statement */}
      <div>
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 13,
            letterSpacing: "0.22em",
            color: "#71717A",
            marginBottom: 20,
          }}
        >
          ARCHITECTURAL SOVEREIGNTY
        </div>
        <h1
          style={{
            margin: 0,
            fontSize: 102,
            fontWeight: 800,
            letterSpacing: "-0.045em",
            lineHeight: 0.94,
          }}
        >
          Autonomy
          <br />
          Starts on
          <br />
          <span style={{ color: "#71717A", fontWeight: 500 }}>Day One.</span>
        </h1>
        <p
          style={{
            margin: "28px 0 0",
            fontSize: 23,
            lineHeight: 1.45,
            color: "#3F3F46",
            maxWidth: 720,
          }}
        >
          Infrastructure built for private clusters and local servers—where
          every line of code stays under your command.
        </p>
      </div>

      {/* Band 3: 3-Column Spec Footer */}
      <div
        style={{
          paddingTop: 28,
          borderTop: "1px solid rgba(17,17,17,0.16)",
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: 20,
          fontFamily: FONT_MONO,
          fontSize: 12.5,
          letterSpacing: "0.14em",
          color: "#27272A",
        }}
      >
        <div>SELF-HOSTED</div>
        <div style={{ textAlign: "center" }}>MCP SYNTHESIS</div>
        <div style={{ textAlign: "right" }}>AXGLYNNE.COM</div>
      </div>
    </div>
  </AbsoluteFill>
);

// =============================================================================
// 10: HARNESS AI — CENTRAL MONOLITH COLUMN (CHARCOAL / DRAMATIC B&W)
// =============================================================================
export const AdFlyer10HarnessMonolith: React.FC = () => (
  <AbsoluteFill
    style={{
      width: V2_W,
      height: V2_H,
      backgroundColor: "#141416",
      fontFamily: FONT_SANS,
      color: "#FFFFFF",
      overflow: "hidden",
      justifyContent: "center",
      alignItems: "center",
    }}
  >
    <Img
      src={staticFile("glynne/nvidia_h100_exploded.jpg")}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        objectFit: "cover",
        filter: "grayscale(100%) contrast(1.35) brightness(0.45)",
      }}
    />
    <GrainOverlay opacity={0.11} />

    {/* Central Translucent Monolith */}
    <div
      style={{
        position: "relative",
        width: 740,
        height: 1080,
        backgroundColor: "rgba(12,12,14,0.84)",
        border: "1px solid rgba(255,255,255,0.24)",
        backdropFilter: "blur(12px)",
        padding: "64px 60px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        alignItems: "center",
        textAlign: "center",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 18,
        }}
      >
        <Img
          src={staticFile("GLYNNE.svg")}
          style={{
            height: 86,
            width: "auto",
            filter: "brightness(0) invert(1)",
          }}
        />
        <span
          style={{
            fontFamily: FONT_MONO,
            fontSize: 13,
            letterSpacing: "0.24em",
            color: "#A1A1AA",
          }}
        >
          HARNESS AI ARCHITECTURE
        </span>
      </div>

      <div>
        <h1
          style={{
            margin: 0,
            fontSize: 78,
            fontWeight: 800,
            letterSpacing: "-0.045em",
            lineHeight: 0.96,
          }}
        >
          Speed Without
          <br />
          Structure
          <br />
          <span style={{ color: "#71717A", fontWeight: 500 }}>Is Noise.</span>
        </h1>
        <p
          style={{
            margin: "30px auto 0",
            fontSize: 21,
            lineHeight: 1.5,
            color: "#D4D4D8",
            maxWidth: 520,
          }}
        >
          Before choosing any AI model, build the deterministic foundation that
          makes intelligence reliable at enterprise scale.
        </p>
      </div>

      <div
        style={{
          width: "100%",
          paddingTop: 24,
          borderTop: "1px solid rgba(255,255,255,0.16)",
          fontFamily: FONT_MONO,
          fontSize: 12.5,
          letterSpacing: "0.18em",
          color: "#A1A1AA",
        }}
      >
        GLYNNE S.A.S. · AXGLYNNE.COM · 10
      </div>
    </div>
  </AbsoluteFill>
);

// =============================================================================
// 11: ALYSA × MCP — 50/50 VERTICAL SPLIT LIGHT & DARK DUALITY
// =============================================================================
export const AdFlyer11AlysaDuality: React.FC = () => (
  <AbsoluteFill
    style={{
      width: V2_W,
      height: V2_H,
      backgroundColor: "#FFFFFF",
      fontFamily: FONT_SANS,
      overflow: "hidden",
    }}
  >
    {/* Left Half: Pure White */}
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        bottom: 0,
        width: "50%",
        backgroundColor: "#FFFFFF",
      }}
    />
    {/* Right Half: Obsidian Black */}
    <div
      style={{
        position: "absolute",
        right: 0,
        top: 0,
        bottom: 0,
        width: "50%",
        backgroundColor: "#0A0A0C",
      }}
    />
    <GrainOverlay opacity={0.05} />

    {/* Top Metadata */}
    <div
      style={{
        position: "absolute",
        top: 56,
        left: 56,
        fontFamily: FONT_MONO,
        fontSize: 13,
        letterSpacing: "0.2em",
        color: "#52525B",
      }}
    >
      GLYNNE S.A.S.
    </div>
    <div
      style={{
        position: "absolute",
        top: 56,
        right: 56,
        fontFamily: FONT_MONO,
        fontSize: 13,
        letterSpacing: "0.2em",
        color: "#A1A1AA",
      }}
    >
      ALYSA × MCP · 11
    </div>

    {/* Central Split GLYNNE Badge */}
    <div
      style={{
        position: "absolute",
        left: "50%",
        top: 170,
        transform: "translateX(-50%)",
        padding: "20px 24px",
        backgroundColor: "#FFFFFF",
        border: "2px solid #111111",
        boxShadow: "0 20px 50px rgba(0,0,0,0.28)",
      }}
    >
      <Img src={staticFile("GLYNNE.svg")} style={{ height: 84, width: "auto" }} />
    </div>

    {/* Split Headline */}
    <div
      style={{
        position: "absolute",
        top: 430,
        left: 52,
        right: 52,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
      }}
    >
      {/* Left White Side */}
      <div style={{ width: "46%", color: "#111111" }}>
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 12.5,
            letterSpacing: "0.2em",
            color: "#71717A",
            marginBottom: 16,
          }}
        >
          HUMAN JUDGMENT
        </div>
        <h2
          style={{
            margin: 0,
            fontSize: 68,
            fontWeight: 800,
            letterSpacing: "-0.045em",
            lineHeight: 0.96,
          }}
        >
          Not a
          <br />
          Replace-
          <br />
          ment.
        </h2>
        <p
          style={{
            margin: "28px 0 0",
            fontSize: 20,
            lineHeight: 1.45,
            color: "#3F3F46",
          }}
        >
          You keep the vision, the calm, and the final engineering decision.
        </p>
      </div>

      {/* Right Black Side */}
      <div style={{ width: "46%", color: "#FFFFFF", textAlign: "right" }}>
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 12.5,
            letterSpacing: "0.2em",
            color: "#A1A1AA",
            marginBottom: 16,
          }}
        >
          DETERMINISTIC MCP
        </div>
        <h2
          style={{
            margin: 0,
            fontSize: 68,
            fontWeight: 800,
            letterSpacing: "-0.045em",
            lineHeight: 0.96,
          }}
        >
          Your
          <br />
          Exclusive
          <br />
          Copilot.
        </h2>
        <p
          style={{
            margin: "28px 0 0",
            fontSize: 20,
            lineHeight: 1.45,
            color: "#D4D4D8",
          }}
        >
          The machine absorbs the operational noise—verified in production at
          Servex US.
        </p>
      </div>
    </div>

    {/* Bottom Split Footer */}
    <div
      style={{
        position: "absolute",
        bottom: 60,
        left: 56,
        fontFamily: FONT_MONO,
        fontSize: 13,
        letterSpacing: "0.18em",
        color: "#27272A",
      }}
    >
      ENTERPRISE AI
    </div>
    <div
      style={{
        position: "absolute",
        bottom: 60,
        right: 56,
        fontFamily: FONT_MONO,
        fontSize: 13,
        letterSpacing: "0.18em",
        color: "#E4E4E7",
      }}
    >
      AXGLYNNE.COM
    </div>
  </AbsoluteFill>
);
