import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";

const FONT_SANS =
  'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
const FONT_CONDENSED =
  '"Arial Narrow", "Helvetica Neue", Impact, system-ui, sans-serif';
const FONT_MONO =
  '"SFMono-Regular", ui-monospace, Menlo, Monaco, Consolas, monospace';

export const AD_W = 1080;
export const AD_H = 1350;

/** Subtle SVG noise grain overlay for editorial print texture */
const FilmGrain: React.FC<{ opacity?: number }> = ({ opacity = 0.08 }) => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      opacity,
      pointerEvents: "none",
      backgroundImage:
        "radial-gradient(rgba(255,255,255,0.35) 1px, transparent 0), radial-gradient(rgba(0,0,0,0.45) 1px, transparent 0)",
      backgroundSize: "3px 3px, 5px 5px",
      backgroundPosition: "0 0, 1px 2px",
    }}
  />
);

// =============================================================================
// AD FLYER 01 (Ref 1 Style): BOLD CONDENSED + EDITORIAL MANIFESTO + H100 TEXTURE
// =============================================================================
export const AdFlyer01Glynne2027: React.FC = () => (
  <AbsoluteFill
    style={{
      width: AD_W,
      height: AD_H,
      backgroundColor: "#0B0B0D",
      fontFamily: FONT_SANS,
      color: "#FFFFFF",
      overflow: "hidden",
    }}
  >
    {/* High-contrast B&W hardware texture */}
    <Img
      src={staticFile("glynne/nvidia_h100_exploded.jpg")}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        objectFit: "cover",
        filter: "grayscale(100%) contrast(1.35) brightness(0.42)",
        transform: "scale(1.12) rotate(-6deg)",
      }}
    />
    {/* Diagonal dark vignette */}
    <div
      style={{
        position: "absolute",
        inset: 0,
        background:
          "linear-gradient(160deg, rgba(11,11,13,0.92) 0%, rgba(11,11,13,0.58) 46%, rgba(11,11,13,0.94) 100%)",
      }}
    />
    {/* Blended architectural GLYNNE watermark */}
    <Img
      src={staticFile("GLYNNE.svg")}
      style={{
        position: "absolute",
        right: -40,
        top: 520,
        height: 520,
        width: "auto",
        filter: "brightness(0) invert(1)",
        opacity: 0.08,
        mixBlendMode: "screen",
        pointerEvents: "none",
      }}
    />
    <FilmGrain opacity={0.12} />

    {/* Top Brand Lockup */}
    <div
      style={{
        position: "absolute",
        top: 64,
        left: 68,
        right: 68,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <Img
          src={staticFile("GLYNNE.svg")}
          style={{ height: 68, width: "auto", filter: "brightness(0) invert(1)" }}
        />
        <span style={{ fontSize: 18, color: "#71717A" }}>×</span>
        <span
          style={{
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: "-0.03em",
            color: "#FFFFFF",
          }}
        >
          AXGLYNNE
        </span>
      </div>
      <span
        style={{
          fontFamily: FONT_MONO,
          fontSize: 13,
          letterSpacing: "0.2em",
          color: "#A1A1AA",
        }}
      >
        SOVEREIGN AI
      </span>
    </div>

    {/* 3-Column Strip */}
    <div
      style={{
        position: "absolute",
        top: 230,
        left: 68,
        right: 68,
        display: "flex",
        justifyContent: "space-between",
        fontFamily: FONT_MONO,
        fontSize: 16,
        letterSpacing: "0.14em",
        color: "#E4E4E7",
        textTransform: "uppercase",
      }}
    >
      <span>GLYNNE S.A.S.</span>
      <span>OPEN-WEIGHTS</span>
      <span>SERIES 2027</span>
    </div>

    {/* Giant Headline + Sub-bar */}
    <div
      style={{
        position: "absolute",
        top: 320,
        left: 64,
        right: 64,
      }}
    >
      <h1
        style={{
          margin: 0,
          fontFamily: FONT_CONDENSED,
          fontSize: 168,
          fontWeight: 900,
          letterSpacing: "-0.03em",
          lineHeight: 0.88,
          color: "#FFFFFF",
          textTransform: "uppercase",
        }}
      >
        AXGLYNNE
      </h1>
      <div
        style={{
          marginTop: 18,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: FONT_CONDENSED,
          fontSize: 64,
          fontWeight: 800,
          letterSpacing: "-0.02em",
          color: "#D4D4D8",
          textTransform: "uppercase",
        }}
      >
        <span>OWN AI</span>
        <span>2027.01</span>
      </div>
    </div>

    {/* Editorial Manifesto Copy Block */}
    <div
      style={{
        position: "absolute",
        top: 635,
        left: 68,
        width: 560,
        fontSize: 14.5,
        lineHeight: 1.55,
        color: "#D4D4D8",
        letterSpacing: "0.01em",
      }}
    >
      <p style={{ margin: "0 0 14px" }}>
        AI SHOULD NOT BE RENTED BY THE TOKEN. GLYNNE S.A.S. ENGINEERS SOVEREIGN
        INFRASTRUCTURE FOR TEAMS THAT DEMAND FULL OWNERSHIP FROM WEIGHTS TO
        PRODUCTION.
      </p>
      <p style={{ margin: 0, color: "#A1A1AA" }}>
        UNIFIED OPENAI-COMPATIBLE API GATEWAY · 2–8 BIT OPEN-WEIGHTS LIBRARY ·
        QLoRA FINE-TUNING STUDIO · DETERMINISTIC MCP ORCHESTRATION.
      </p>
    </div>

    {/* Bottom Metadata */}
    <div
      style={{
        position: "absolute",
        bottom: 68,
        left: 68,
        right: 68,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-end",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 18,
          fontFamily: FONT_MONO,
          fontSize: 15,
          letterSpacing: "0.08em",
          color: "#FFFFFF",
          textTransform: "uppercase",
        }}
      >
        <div>
          NVIDIA H100
          <br />
          PRIVATE CLUSTERS
          <br />
          ZERO LOCK-IN
        </div>
        <div style={{ color: "#A1A1AA", fontSize: 13.5 }}>
          FOR DEVELOPERS &amp; ENTERPRISE
          <br />
          AXGLYNNE.COM
        </div>
      </div>

      <div
        style={{
          fontFamily: FONT_MONO,
          fontSize: 14,
          letterSpacing: "0.14em",
          color: "#A1A1AA",
          textAlign: "right",
        }}
      >
        01 / 05
        <br />
        GLYNNE S.A.S.
      </div>
    </div>
  </AbsoluteFill>
);

// =============================================================================
// AD FLYER 02 (Ref 2 Style): CENTERED MINIMALIST ANNOUNCEMENT (LIGHT MONOCHROME)
// =============================================================================
export const AdFlyer02Announces: React.FC = () => (
  <AbsoluteFill
    style={{
      width: AD_W,
      height: AD_H,
      backgroundColor: "#E5E5E5",
      fontFamily: FONT_SANS,
      color: "#111111",
      overflow: "hidden",
    }}
  >
    {/* Organic Monochrome Brushed / Wave Texture */}
    <Img
      src={staticFile("glynne/bento_waves_1789090736112.png")}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        objectFit: "cover",
        filter: "grayscale(100%) contrast(1.18) brightness(1.06)",
        opacity: 0.45,
      }}
    />
    <div
      style={{
        position: "absolute",
        inset: 0,
        background:
          "radial-gradient(circle at 50% 48%, rgba(255,255,255,0.72) 0%, rgba(229,229,229,0.52) 60%, rgba(212,212,216,0.72) 100%)",
      }}
    />
    <FilmGrain opacity={0.07} />

    {/* Top Caption */}
    <div
      style={{
        position: "absolute",
        top: 56,
        left: 0,
        right: 0,
        textAlign: "center",
        fontFamily: FONT_MONO,
        fontSize: 16,
        letterSpacing: "0.22em",
        color: "#27272A",
        textTransform: "uppercase",
      }}
    >
      GLYNNE S.A.S.
    </div>

    {/* Centered Typographic Stack */}
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        padding: "0 64px",
      }}
    >
      <Img
        src={staticFile("GLYNNE.svg")}
        style={{ height: 82, width: "auto", marginBottom: 22 }}
      />

      <div
        style={{
          fontFamily: FONT_MONO,
          fontSize: 20,
          fontWeight: 500,
          letterSpacing: "0.22em",
          color: "#3F3F46",
          marginBottom: 24,
          textTransform: "uppercase",
        }}
      >
        ANNOUNCES
      </div>

      <h1
        style={{
          margin: 0,
          fontSize: 120,
          fontWeight: 800,
          letterSpacing: "-0.055em",
          lineHeight: 0.92,
          color: "#111111",
        }}
      >
        AXGLYNNE.
      </h1>

      <div
        style={{
          marginTop: 22,
          fontFamily: FONT_MONO,
          fontSize: 22,
          fontWeight: 500,
          letterSpacing: "0.2em",
          color: "#27272A",
          textTransform: "uppercase",
        }}
      >
        SOVEREIGN AI STACK
      </div>

      <div
        style={{
          marginTop: 44,
          fontSize: 34,
          fontWeight: 600,
          letterSpacing: "-0.025em",
          lineHeight: 1.2,
          color: "#111111",
          maxWidth: 620,
        }}
      >
        Don&apos;t Rent Intelligence.
        <br />
        <span style={{ color: "#52525B", fontWeight: 400 }}>Own It.</span>
      </div>
    </AbsoluteFill>

    {/* Bottom Mark */}
    <div
      style={{
        position: "absolute",
        bottom: 58,
        left: 0,
        right: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 12,
      }}
    >
      <div
        style={{
          fontFamily: FONT_MONO,
          fontSize: 14,
          letterSpacing: "0.18em",
          color: "#27272A",
          textAlign: "center",
          textTransform: "uppercase",
        }}
      >
        ZERO TOKEN TAX
        <br />
        POWERED BY GLYNNE.AI
      </div>
    </div>
  </AbsoluteFill>
);

// =============================================================================
// AD FLYER 03 (Ref 3 Style): MOTION BLUR + STACKED MASSIVE TYPE (DARK B&W)
// =============================================================================
export const AdFlyer03NotRented: React.FC = () => (
  <AbsoluteFill
    style={{
      width: AD_W,
      height: AD_H,
      backgroundColor: "#060608",
      fontFamily: FONT_SANS,
      color: "#FFFFFF",
      overflow: "hidden",
    }}
  >
    {/* High-contrast motion-feel B&W image */}
    <Img
      src={staticFile("glynne/ax_voice_hud.jpg")}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        objectFit: "cover",
        filter: "grayscale(100%) contrast(1.4) brightness(0.48)",
        transform: "scale(1.18)",
      }}
    />
    <div
      style={{
        position: "absolute",
        inset: 0,
        background:
          "linear-gradient(180deg, rgba(6,6,8,0.78) 0%, rgba(6,6,8,0.34) 48%, rgba(6,6,8,0.88) 100%)",
      }}
    />
    {/* GLYNNE blended inside the HUD radar center */}
    <Img
      src={staticFile("GLYNNE.svg")}
      style={{
        position: "absolute",
        left: "50%",
        top: "52%",
        transform: "translate(-50%, -50%)",
        height: 220,
        width: "auto",
        filter: "brightness(0) invert(1)",
        opacity: 0.16,
        mixBlendMode: "screen",
        pointerEvents: "none",
      }}
    />
    <FilmGrain opacity={0.1} />

    {/* Top Strip */}
    <div
      style={{
        position: "absolute",
        top: 130,
        left: 84,
        right: 84,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        fontFamily: FONT_MONO,
        fontSize: 14,
        letterSpacing: "0.2em",
        color: "#E4E4E7",
        textTransform: "uppercase",
      }}
    >
      <span>GLYNNE_SAS</span>
      <span>•</span>
      <span>OPEN-WEIGHTS</span>
      <span>•</span>
      <span>2027</span>
    </div>

    {/* Stacked Massive Typography + Geometric Asterisk */}
    <div
      style={{
        position: "absolute",
        top: 230,
        left: 80,
        right: 80,
      }}
    >
      {/* Row 1: OWN + Asterisk Box */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 12,
        }}
      >
        <span
          style={{
            fontSize: 190,
            fontWeight: 900,
            letterSpacing: "-0.06em",
            lineHeight: 0.84,
            color: "#FFFFFF",
          }}
        >
          OWN
        </span>
        <div
          style={{
            width: 196,
            height: 186,
            border: "2px solid rgba(255,255,255,0.45)",
            backgroundColor: "rgba(255,255,255,0.08)",
            backdropFilter: "blur(8px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Img
            src={staticFile("GLYNNE.svg")}
            style={{
              height: 132,
              width: "auto",
              filter: "brightness(0) invert(1)",
            }}
          />
        </div>
      </div>

      {/* Stacked Gray/White Massive Words */}
      <div
        style={{
          fontSize: 162,
          fontWeight: 900,
          letterSpacing: "-0.06em",
          lineHeight: 0.88,
          color: "#D4D4D8",
        }}
      >
        YOUR
        <br />
        OPEN
        <br />
        <span style={{ color: "#FFFFFF" }}>AI.</span>
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: 44,
            height: 44,
            borderRadius: "50%",
            border: "4px solid #FFFFFF",
            fontSize: 24,
            fontWeight: 800,
            verticalAlign: "middle",
            marginLeft: 18,
          }}
        >
          ©
        </span>
      </div>
    </div>

    {/* Bottom Arrow + Tagline */}
    <div
      style={{
        position: "absolute",
        bottom: 130,
        left: 84,
        right: 84,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <div
        style={{
          fontSize: 42,
          fontWeight: 700,
          letterSpacing: "-0.03em",
          color: "#FFFFFF",
        }}
      >
        <span style={{ color: "#A1A1AA" }}>Zero</span> Token Tax.
      </div>
      <div
        style={{
          fontSize: 64,
          fontWeight: 900,
          color: "#FFFFFF",
          lineHeight: 1,
        }}
      >
        ↗
      </div>
    </div>
  </AbsoluteFill>
);

// =============================================================================
// AD FLYER 04 (Ref 4 Style): ARCHITECTURAL CUTOUT FRAME + B&W PORTRAIT
// =============================================================================
export const AdFlyer04CutoutFrame: React.FC = () => (
  <AbsoluteFill
    style={{
      width: AD_W,
      height: AD_H,
      backgroundColor: "#E4E4E7",
      fontFamily: FONT_SANS,
      color: "#111111",
      overflow: "hidden",
      padding: 44,
    }}
  >
    {/* Inner Framed B&W Image */}
    <div
      style={{
        position: "relative",
        width: "100%",
        height: 920,
        borderRadius: 42,
        overflow: "hidden",
        backgroundColor: "#18181B",
      }}
    >
      <Img
        src={staticFile("glynne/industries_hero_portrait.jpg")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          filter: "grayscale(100%) contrast(1.22)",
        }}
      />
      {/* Architectural GLYNNE stencil blended on concrete wall */}
      <Img
        src={staticFile("GLYNNE.svg")}
        style={{
          position: "absolute",
          right: 46,
          top: 56,
          height: 210,
          width: "auto",
          filter: "brightness(0) invert(1)",
          opacity: 0.24,
          mixBlendMode: "screen",
          pointerEvents: "none",
        }}
      />

      {/* Top-Left Cutout Brand Tab */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          backgroundColor: "#E4E4E7",
          padding: "16px 32px 20px 14px",
          borderBottomRightRadius: 34,
          display: "flex",
          alignItems: "center",
          gap: 14,
        }}
      >
        <Img src={staticFile("GLYNNE.svg")} style={{ height: 54, width: "auto" }} />
        <div>
          <div
            style={{
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: "#111111",
              lineHeight: 1,
            }}
          >
            AXGLYNNE
          </div>
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 10.5,
              letterSpacing: "0.22em",
              color: "#52525B",
              marginTop: 4,
            }}
          >
            SOVEREIGN STACK
          </div>
        </div>
      </div>

      {/* Left Floating Tab */}
      <div
        style={{
          position: "absolute",
          left: 0,
          bottom: 130,
          backgroundColor: "#E4E4E7",
          padding: "24px 36px 24px 16px",
          borderTopRightRadius: 32,
          borderBottomRightRadius: 32,
          fontSize: 32,
          fontWeight: 800,
          letterSpacing: "-0.02em",
          lineHeight: 1.1,
          color: "#111111",
        }}
      >
        FREE DEV API
        <br />
        <span style={{ color: "#52525B", fontWeight: 600 }}>NVIDIA H100</span>
      </div>
    </div>

    {/* Bottom Typography Block */}
    <div
      style={{
        marginTop: 34,
        padding: "0 12px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-end",
      }}
    >
      <div
        style={{
          fontFamily: FONT_CONDENSED,
          fontSize: 106,
          fontWeight: 900,
          letterSpacing: "-0.03em",
          lineHeight: 0.9,
          color: "#111111",
          textTransform: "uppercase",
        }}
      >
        ZERO
        <br />
        LOCK-IN
      </div>

      <div style={{ textAlign: "right" }}>
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 18,
            fontWeight: 600,
            letterSpacing: "0.14em",
            color: "#3F3F46",
            marginBottom: 10,
          }}
        >
          BY GLYNNE S.A.S.
        </div>
        <div
          style={{
            fontFamily: FONT_CONDENSED,
            fontSize: 76,
            fontWeight: 900,
            letterSpacing: "-0.02em",
            lineHeight: 0.9,
            color: "#111111",
            textTransform: "uppercase",
          }}
        >
          OPEN AI
        </div>
      </div>
    </div>
  </AbsoluteFill>
);

// =============================================================================
// AD FLYER 05 (Ref 5 Style): MONOCHROME EXPERIMENT_27 + REGISTERED MARK
// =============================================================================
export const AdFlyer05ConceptPoster: React.FC = () => (
  <AbsoluteFill
    style={{
      width: AD_W,
      height: AD_H,
      backgroundColor: "#141416",
      fontFamily: FONT_SANS,
      color: "#F4F4F5",
      overflow: "hidden",
    }}
  >
    {/* Atmospheric Monochrome Robot Head */}
    <Img
      src={staticFile("glynne/robot_head.jpg")}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        objectFit: "cover",
        filter: "grayscale(100%) contrast(1.3) brightness(0.68)",
      }}
    />
    <div
      style={{
        position: "absolute",
        inset: 0,
        background:
          "linear-gradient(180deg, rgba(20,20,22,0.45) 0%, rgba(20,20,22,0.2) 45%, rgba(15,15,17,0.94) 88%)",
      }}
    />
    {/* GLYNNE logo blended directly into the circular HUD core */}
    <Img
      src={staticFile("GLYNNE.svg")}
      style={{
        position: "absolute",
        left: "50%",
        top: 642,
        transform: "translate(-50%, -50%)",
        height: 138,
        width: "auto",
        filter: "brightness(0) invert(1) drop-shadow(0 0 18px rgba(255,255,255,0.45))",
        opacity: 0.9,
        mixBlendMode: "screen",
        pointerEvents: "none",
      }}
    />
    <FilmGrain opacity={0.14} />

    {/* Top Metadata Row */}
    <div
      style={{
        position: "absolute",
        top: 620,
        left: 72,
        right: 72,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <span
        style={{
          fontSize: 48,
          fontWeight: 900,
          letterSpacing: "-0.04em",
          color: "#F4F4F5",
        }}
      >
        2027
      </span>

      <div
        style={{
          width: 64,
          height: 64,
          border: "2px solid rgba(255,255,255,0.55)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: FONT_MONO,
          fontSize: 22,
          fontWeight: 600,
          color: "#FFFFFF",
        }}
      >
        05
      </div>
    </div>

    {/* Issue Tag */}
    <div
      style={{
        position: "absolute",
        top: 725,
        left: 72,
        fontFamily: FONT_MONO,
        fontSize: 14,
        letterSpacing: "0.14em",
        lineHeight: 1.5,
        color: "#D4D4D8",
        textTransform: "uppercase",
      }}
    >
      ISSUE:
      <br />
      GLYNNE_2027
      <br />
      SOVEREIGN INTELLIGENCE
    </div>

    {/* Giant Title with (R) mark */}
    <div
      style={{
        position: "absolute",
        top: 845,
        left: 68,
        right: 68,
      }}
    >
      <div
        style={{
          fontSize: 122,
          fontWeight: 900,
          letterSpacing: "-0.055em",
          lineHeight: 0.9,
          color: "#F4F4F5",
          textTransform: "uppercase",
        }}
      >
        SOVE<span style={{ fontWeight: 400 }}>®</span>EIGN
        <br />
        ENGINE
      </div>
    </div>

    {/* Bottom Hairline + Grayscale Swatch Bar */}
    <div
      style={{
        position: "absolute",
        bottom: 58,
        left: 72,
        right: 72,
      }}
    >
      <div
        style={{
          paddingTop: 18,
          borderTop: "1px solid rgba(255,255,255,0.28)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: FONT_MONO,
          fontSize: 13,
          letterSpacing: "0.16em",
          color: "#A1A1AA",
          textTransform: "uppercase",
          marginBottom: 22,
        }}
      >
        <span>THEMES: API / QLoRA / MCP</span>
        <span>GLYNNE S.A.S.</span>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        {["#FFFFFF", "#D4D4D8", "#A1A1AA", "#52525B"].map((c) => (
          <div
            key={c}
            style={{ width: 42, height: 22, backgroundColor: c }}
          />
        ))}
        <div
          style={{
            flex: 1,
            height: 22,
            backgroundColor: "#27272A",
            marginLeft: 8,
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
            paddingRight: 12,
            fontFamily: FONT_MONO,
            fontSize: 11,
            letterSpacing: "0.16em",
            color: "#A1A1AA",
          }}
        >
          AXGLYNNE.COM
        </div>
      </div>
    </div>
  </AbsoluteFill>
);
