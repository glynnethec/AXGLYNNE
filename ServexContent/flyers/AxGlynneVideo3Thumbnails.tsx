import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import Topography from "../effects/Topography";

const FONT_SANS =
  'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
const FONT_MONO =
  '"SFMono-Regular", ui-monospace, Menlo, Monaco, Consolas, monospace';

export const THUMB_W = 1280;
export const THUMB_H = 720;

const LightTopoLayer: React.FC<{ opacity?: number; tilt?: number }> = ({
  opacity = 0.62,
  tilt = 74,
}) => (
  <>
    <div
      style={{
        position: "absolute",
        inset: 0,
        opacity,
        pointerEvents: "none",
      }}
    >
      <Topography
        lightMode
        color="#94A3B8"
        lineCount={20}
        lineWidth={1.25}
        elevation={1.15}
        foreground={0.28}
        tilt={tilt}
        speed={0}
        direction="right"
        morph={0}
        glow={0}
        depthOfField={0}
        fog={0.28}
        mouseInteraction={false}
        intro={false}
        scale={0.82}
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
          "radial-gradient(ellipse 76% 68% at 52% 48%, rgba(250,250,250,0.72) 0%, rgba(248,250,252,0.44) 60%, rgba(241,245,249,0.22) 100%)",
        pointerEvents: "none",
      }}
    />
  </>
);

const EditorialDotGrid: React.FC = () => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      backgroundImage:
        "radial-gradient(rgba(17,17,17,0.065) 1px, transparent 1px)",
      backgroundSize: "24px 24px",
      pointerEvents: "none",
      opacity: 0.65,
    }}
  />
);

const GlynneAxLockup: React.FC<{
  logoHeight?: number;
  fontSize?: number;
  bordered?: boolean;
}> = ({ logoHeight = 42, fontSize = 22, bordered = true }) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 16,
      padding: bordered ? "10px 20px" : "0px",
      border: bordered ? "1px solid rgba(17,17,17,0.18)" : "none",
      backgroundColor: bordered ? "rgba(255,255,255,0.82)" : "transparent",
    }}
  >
    <Img
      src={staticFile("GLYNNE.svg")}
      style={{ height: logoHeight, width: "auto" }}
    />
    <span
      style={{
        fontFamily: FONT_MONO,
        fontSize: Math.max(13, fontSize * 0.72),
        color: "#A1A1AA",
        fontWeight: 400,
      }}
    >
      ×
    </span>
    <span
      style={{
        fontFamily: FONT_SANS,
        fontSize,
        fontWeight: 600,
        letterSpacing: "-0.03em",
        color: "#111111",
      }}
    >
      axglynne
    </span>
  </div>
);

// =============================================================================
// OPTION 1: SWISS HAIRLINE CROSSHAIR GRID (LaunchPoster01 Style — Light)
// =============================================================================
export const ThumbVideo3HeroLight: React.FC = () => {
  const gridX = 430;
  const gridY = 588;

  return (
    <AbsoluteFill
      style={{
        width: THUMB_W,
        height: THUMB_H,
        backgroundColor: "#FAFAFA",
        fontFamily: FONT_SANS,
        color: "#111111",
        overflow: "hidden",
      }}
    >
      <LightTopoLayer opacity={0.65} tilt={76} />
      <EditorialDotGrid />

      {/* Soft diagonal light sweep */}
      <div
        style={{
          position: "absolute",
          left: 80,
          top: 110,
          width: 720,
          height: 440,
          borderRadius: "42% 58% 48% 52%",
          background:
            "linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(228,228,231,0.45) 48%, rgba(255,255,255,0.05) 100%)",
          transform: "rotate(-24deg)",
          filter: "blur(56px)",
          opacity: 0.85,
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
          backgroundColor: "rgba(17,17,17,0.16)",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: gridY,
          left: 0,
          right: 0,
          height: 1,
          backgroundColor: "rgba(17,17,17,0.16)",
        }}
      />
      {/* Crosshair '+' */}
      <div
        style={{
          position: "absolute",
          left: gridX - 16,
          top: gridY - 16,
          width: 32,
          height: 32,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 16,
            top: 0,
            bottom: 0,
            width: 1,
            backgroundColor: "rgba(17,17,17,0.5)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 16,
            left: 0,
            right: 0,
            height: 1,
            backgroundColor: "rgba(17,17,17,0.5)",
          }}
        />
      </div>

      {/* Top Metadata Bar */}
      <div
        style={{
          position: "absolute",
          top: 34,
          left: 48,
          right: 48,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          zIndex: 10,
        }}
      >
        <GlynneAxLockup logoHeight={40} fontSize={21} bordered />
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 12,
            letterSpacing: "0.2em",
            color: "#52525B",
            textTransform: "uppercase",
          }}
        >
          PLATFORM OVERVIEW · 4K
        </div>
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 12,
            letterSpacing: "0.18em",
            color: "#71717A",
          }}
        >
          ©2026
        </div>
      </div>

      {/* Vertical rotated metadata along hairline */}
      <div
        style={{
          position: "absolute",
          left: gridX - 24,
          top: 470,
          transform: "rotate(-90deg)",
          transformOrigin: "left top",
          fontFamily: FONT_MONO,
          fontSize: 11,
          letterSpacing: "0.22em",
          color: "#71717A",
          textTransform: "uppercase",
          whiteSpace: "nowrap",
        }}
      >
        UNIFIED API · QLoRA · OPEN-WEIGHTS · MCP
      </div>

      {/* Left-of-grid caption */}
      <div
        style={{
          position: "absolute",
          left: 48,
          top: 240,
          width: gridX - 88,
          display: "flex",
          flexDirection: "column",
          gap: 18,
          zIndex: 10,
        }}
      >
        <Img
          src={staticFile("GLYNNE.svg")}
          style={{ height: 84, width: 84, objectFit: "contain" }}
        />
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 12,
            fontWeight: 600,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#111111",
          }}
        >
          AI ENGINEERING
          <br />
          FOR DEVELOPERS
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 48,
          top: gridY - 34,
          fontFamily: FONT_MONO,
          fontSize: 11.5,
          letterSpacing: "0.2em",
          color: "#52525B",
          textTransform: "uppercase",
        }}
      >
        MEET GLYNNE × AXGLYNNE
      </div>

      {/* Right-of-grid Hero Headline */}
      <div
        style={{
          position: "absolute",
          left: gridX + 48,
          right: 48,
          top: 162,
          zIndex: 10,
        }}
      >
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 12,
            fontWeight: 600,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#71717A",
            marginBottom: 16,
          }}
        >
          01 / FULL PLATFORM ARCHITECTURE
        </div>

        <h1
          style={{
            margin: 0,
            fontSize: 72,
            fontWeight: 700,
            letterSpacing: "-0.045em",
            lineHeight: 0.98,
            color: "#111111",
          }}
        >
          <span style={{ color: "#71717A", fontWeight: 500 }}>
            DESIGN, TRAIN
          </span>
          <br />
          &amp; DEPLOY
          <br />
          REAL AI.
        </h1>

        <p
          style={{
            margin: "24px 0 0",
            fontSize: 20,
            fontWeight: 400,
            lineHeight: 1.45,
            color: "#52525B",
            maxWidth: 640,
          }}
        >
          Unified OpenAI-compatible API, 2–8 bit open-weights library, QLoRA
          Studio &amp; Claude MCP deployment.
        </p>
      </div>

      {/* Bottom Footer */}
      <div
        style={{
          position: "absolute",
          left: 48,
          right: 48,
          bottom: 34,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          zIndex: 10,
        }}
      >
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 12,
            letterSpacing: "0.2em",
            color: "#52525B",
            textTransform: "uppercase",
          }}
        >
          BY GLYNNE AI
        </div>
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 12,
            letterSpacing: "0.2em",
            color: "#71717A",
            textTransform: "uppercase",
          }}
        >
          SERIES 01 — OVERVIEW
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: "0.18em",
              color: "#111111",
              textTransform: "uppercase",
            }}
          >
            WATCH OVERVIEW
          </span>
          <span
            style={{
              width: 34,
              height: 34,
              borderRadius: 6,
              backgroundColor: "#D4FF00",
              border: "1px solid rgba(17,17,17,0.18)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 16,
              fontWeight: 700,
              color: "#111111",
            }}
          >
            →
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// =============================================================================
// OPTION 2: ARCHITECTURAL ARCHES + TWO-TONE HEADLINE (LaunchPoster03 Style — Light)
// =============================================================================
export const ThumbVideo3EcosystemLight: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        width: THUMB_W,
        height: THUMB_H,
        backgroundColor: "#FAFAFA",
        fontFamily: FONT_SANS,
        color: "#111111",
        overflow: "hidden",
      }}
    >
      <LightTopoLayer opacity={0.58} tilt={72} />
      <EditorialDotGrid />

      {/* Layered translucent Swiss architectural arches (bottom-right) */}
      {[0, 1, 2].map((idx) => (
        <div
          key={idx}
          style={{
            position: "absolute",
            right: -60 + idx * 115,
            bottom: -140 + idx * 36,
            width: 340,
            height: 460,
            borderRadius: "170px 170px 0 0",
            border: "1px solid rgba(17,17,17,0.11)",
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.75) 0%, rgba(228,228,231,0.18) 100%)",
            transform: "rotate(-18deg)",
            pointerEvents: "none",
          }}
        />
      ))}

      {/* 4-Column Top Swiss Metadata */}
      <div
        style={{
          position: "absolute",
          top: 34,
          left: 56,
          right: 56,
          display: "grid",
          gridTemplateColumns: "1fr 1.4fr 1.4fr 0.6fr",
          alignItems: "start",
          fontFamily: FONT_MONO,
          fontSize: 12,
          letterSpacing: "0.08em",
          color: "#52525B",
          zIndex: 10,
        }}
      >
        <div>2026</div>
        <div>
          AXGLYNNE
          <br />
          Platform ©
        </div>
        <div>
          Open-Weights · QLoRA
          <br />
          by GLYNNE
        </div>
        <div style={{ textAlign: "right" }}>01</div>
      </div>

      {/* Main Content */}
      <div
        style={{
          position: "absolute",
          left: 56,
          right: 56,
          top: 118,
          zIndex: 10,
        }}
      >
        <div style={{ marginBottom: 28 }}>
          <GlynneAxLockup logoHeight={46} fontSize={24} bordered />
        </div>

        <h1
          style={{
            margin: 0,
            fontSize: 78,
            fontWeight: 700,
            letterSpacing: "-0.045em",
            lineHeight: 0.96,
            maxWidth: 820,
          }}
        >
          <span style={{ color: "#71717A", fontWeight: 500 }}>
            Introducing
            <br />
            the AI Stack
          </span>
          <br />
          <span style={{ color: "#111111" }}>
            built for full
            <br />
            control.
          </span>
        </h1>

        <p
          style={{
            margin: "24px 0 0",
            fontSize: 20,
            lineHeight: 1.45,
            color: "#52525B",
            maxWidth: 600,
          }}
        >
          From Unified OpenAI-compatible API to 4-bit QLoRA training and
          local deployment via MCP, Ollama &amp; LM Studio.
        </p>
      </div>

      {/* Bottom Footer with Acid-Lime CTA */}
      <div
        style={{
          position: "absolute",
          left: 56,
          right: 56,
          bottom: 34,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          zIndex: 10,
        }}
      >
        <GlynneAxLockup logoHeight={38} fontSize={20} bordered={false} />

        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              padding: "10px 18px",
              borderRadius: 8,
              border: "1px solid rgba(17,17,17,0.16)",
              backgroundColor: "rgba(255,255,255,0.88)",
              fontFamily: FONT_MONO,
              fontSize: 12.5,
              fontWeight: 500,
              color: "#111111",
            }}
          >
            Watch Platform Overview
          </div>
          <div
            style={{
              width: 42,
              height: 42,
              borderRadius: 8,
              backgroundColor: "#D4FF00",
              border: "1px solid rgba(17,17,17,0.18)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 18,
              fontWeight: 700,
              color: "#111111",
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
// OPTION 3: MANIFESTO + PRECISION MODULE INDEX (LaunchPoster06 Style — Light)
// =============================================================================
export const ThumbVideo3DevStackLight: React.FC = () => {
  const modules = [
    { num: "01", name: "Unified API Gateway", spec: "OpenAI SDK" },
    { num: "02", name: "Open-Weights Library", spec: "2–8 bit GGUF" },
    { num: "03", name: "QLoRA Studio", spec: "4-bit NF4 · Unsloth" },
    { num: "04", name: "Governance & MCP", spec: "Claude · Ollama" },
  ];

  return (
    <AbsoluteFill
      style={{
        width: THUMB_W,
        height: THUMB_H,
        backgroundColor: "#FAFAFA",
        fontFamily: FONT_SANS,
        color: "#111111",
        overflow: "hidden",
      }}
    >
      <LightTopoLayer opacity={0.58} tilt={74} />
      <EditorialDotGrid />

      {/* Top 4-column Metadata */}
      <div
        style={{
          position: "absolute",
          top: 34,
          left: 56,
          right: 56,
          display: "grid",
          gridTemplateColumns: "1fr 1.4fr 1.4fr 0.6fr",
          fontFamily: FONT_MONO,
          fontSize: 12,
          letterSpacing: "0.14em",
          color: "#71717A",
          textTransform: "uppercase",
          zIndex: 10,
        }}
      >
        <div>2026</div>
        <div>GLYNNE × AXGLYNNE</div>
        <div>PLATFORM OVERVIEW</div>
        <div style={{ textAlign: "right" }}>4K</div>
      </div>

      {/* Main Split Grid */}
      <div
        style={{
          position: "absolute",
          left: 56,
          right: 56,
          top: 104,
          bottom: 98,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 48,
          zIndex: 10,
        }}
      >
        {/* Left: Brand + Manifesto Headline */}
        <div style={{ flex: 1.15 }}>
          <div style={{ marginBottom: 24 }}>
            <GlynneAxLockup logoHeight={48} fontSize={24} bordered />
          </div>

          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 11.5,
              letterSpacing: "0.22em",
              color: "#71717A",
              textTransform: "uppercase",
              marginBottom: 14,
            }}
          >
            BUILT FOR AI ENGINEERS
          </div>

          <h1
            style={{
              margin: 0,
              fontSize: 74,
              fontWeight: 700,
              letterSpacing: "-0.045em",
              lineHeight: 0.96,
            }}
          >
            <span style={{ color: "#71717A", fontWeight: 500 }}>
              Not locked in.
            </span>
            <br />
            <span style={{ color: "#111111" }}>
              Your own
              <br />
              open AI.
            </span>
          </h1>

          <p
            style={{
              margin: "22px 0 0",
              fontSize: 19,
              lineHeight: 1.45,
              color: "#52525B",
              maxWidth: 540,
            }}
          >
            Zero token tax. Own your weights, train with QLoRA, and deploy
            across any local or cloud runtime.
          </p>
        </div>

        {/* Right: Swiss Hairline Module Index */}
        <div
          style={{
            width: 440,
            borderTop: "1px solid rgba(17,17,17,0.2)",
            backgroundColor: "rgba(255,255,255,0.72)",
            backdropFilter: "blur(8px)",
          }}
        >
          {modules.map((m) => (
            <div
              key={m.num}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "20px 16px",
                borderBottom: "1px solid rgba(17,17,17,0.14)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 12,
                    fontWeight: 600,
                    color: "#71717A",
                  }}
                >
                  {m.num}
                </span>
                <span
                  style={{
                    fontSize: 19,
                    fontWeight: 600,
                    letterSpacing: "-0.02em",
                    color: "#111111",
                  }}
                >
                  {m.name}
                </span>
              </div>
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 11.5,
                  color: "#52525B",
                }}
              >
                {m.spec}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Hairline Footer */}
      <div
        style={{
          position: "absolute",
          left: 56,
          right: 56,
          bottom: 28,
          paddingTop: 18,
          borderTop: "1px solid rgba(17,17,17,0.14)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          zIndex: 10,
        }}
      >
        <GlynneAxLockup logoHeight={36} fontSize={19} bordered={false} />

        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              padding: "9px 18px",
              borderRadius: 8,
              border: "1px solid rgba(17,17,17,0.16)",
              backgroundColor: "rgba(255,255,255,0.88)",
              fontFamily: FONT_MONO,
              fontSize: 12,
              fontWeight: 500,
              color: "#111111",
            }}
          >
            Discover AXGLYNNE
          </div>
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 8,
              backgroundColor: "#D4FF00",
              border: "1px solid rgba(17,17,17,0.18)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 18,
              fontWeight: 700,
              color: "#111111",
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
// VIDEO 10: API & NVIDIA H100 — DARK SWISS EDITORIAL + VIDEO UI COMPONENTS
// =============================================================================
export const ThumbVideo10ApiH100Dark: React.FC = () => {
  const models = ["Llama 3.3", "DeepSeek R1", "Qwen", "Nemotron"];

  return (
    <AbsoluteFill
      style={{
        width: THUMB_W,
        height: THUMB_H,
        backgroundColor: "#0B0B0D",
        fontFamily: FONT_SANS,
        color: "#FFFFFF",
        overflow: "hidden",
      }}
    >
      {/* Dark Topography */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.62,
          pointerEvents: "none",
        }}
      >
        <Topography
          lightMode={false}
          color="#6B7280"
          lineCount={20}
          lineWidth={1.3}
          elevation={1.15}
          foreground={0.28}
          tilt={74}
          speed={0}
          direction="right"
          morph={0}
          glow={0.14}
          depthOfField={0}
          fog={0.3}
          mouseInteraction={false}
          intro={false}
          scale={0.82}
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
      {/* Subtle Dot Grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
          pointerEvents: "none",
          opacity: 0.6,
        }}
      />
      {/* Diagonal Soft Light Sweep */}
      <div
        style={{
          position: "absolute",
          left: 40,
          top: 90,
          width: 640,
          height: 380,
          borderRadius: "42% 58% 48% 52%",
          background:
            "linear-gradient(135deg, rgba(255,255,255,0.22) 0%, rgba(228,228,231,0.08) 48%, rgba(255,255,255,0.01) 100%)",
          transform: "rotate(-24deg)",
          filter: "blur(64px)",
          opacity: 0.75,
          pointerEvents: "none",
        }}
      />

      {/* Top 4-Column Swiss Metadata */}
      <div
        style={{
          position: "absolute",
          top: 32,
          left: 52,
          right: 52,
          display: "grid",
          gridTemplateColumns: "1fr 1.4fr 1.4fr 0.6fr",
          fontFamily: FONT_MONO,
          fontSize: 12,
          letterSpacing: "0.14em",
          color: "#A1A1AA",
          textTransform: "uppercase",
          zIndex: 10,
        }}
      >
        <div>2026</div>
        <div>AXGLYNNE · API GATEWAY</div>
        <div>NVIDIA H100 · HBM3</div>
        <div style={{ textAlign: "right" }}>02 / 4K</div>
      </div>

      {/* Main Split Content */}
      <div
        style={{
          position: "absolute",
          left: 52,
          right: 52,
          top: 92,
          bottom: 92,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 38,
          zIndex: 10,
        }}
      >
        {/* Left: Brand + Headline */}
        <div style={{ flex: 1.02 }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 16,
              padding: "10px 20px",
              border: "1px solid rgba(255,255,255,0.2)",
              backgroundColor: "rgba(255,255,255,0.04)",
              marginBottom: 22,
            }}
          >
            <Img
              src={staticFile("GLYNNE.svg")}
              style={{
                height: 44,
                width: "auto",
                filter: "brightness(0) invert(1)",
              }}
            />
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 16,
                color: "#71717A",
              }}
            >
              ×
            </span>
            <span
              style={{
                fontFamily: FONT_SANS,
                fontSize: 22,
                fontWeight: 600,
                letterSpacing: "-0.03em",
                color: "#FFFFFF",
              }}
            >
              axglynne
            </span>
          </div>

          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 11.5,
              letterSpacing: "0.2em",
              color: "#A1A1AA",
              textTransform: "uppercase",
              marginBottom: 12,
            }}
          >
            DEV ENVIRONMENT · NO BILLING · NO CARD
          </div>

          <h1
            style={{
              margin: 0,
              fontSize: 64,
              fontWeight: 700,
              letterSpacing: "-0.045em",
              lineHeight: 0.96,
            }}
          >
            <span style={{ color: "#A1A1AA", fontWeight: 500 }}>
              Free Dev API.
            </span>
            <br />
            <span style={{ color: "#FFFFFF" }}>
              Zero Payments.
              <br />
              OpenAI SDK.
            </span>
          </h1>

          <p
            style={{
              margin: "20px 0 0",
              fontSize: 18,
              lineHeight: 1.45,
              color: "#A1A1AA",
              maxWidth: 500,
            }}
          >
            Built for development—not paywalls. Compatible with Python,
            Node.js, cURL, live Playground &amp; Google Colab on H100.
          </p>
        </div>

        {/* Right: Video UI Components Stack */}
        <div
          style={{
            width: 530,
            display: "flex",
            flexDirection: "column",
            gap: 14,
          }}
        >
          {/* Component 1: API Gateway Key + Models Card */}
          <div
            style={{
              padding: "18px 20px",
              borderRadius: 12,
              border: "1px solid rgba(255,255,255,0.16)",
              backgroundColor: "rgba(18,18,22,0.88)",
              boxShadow: "0 18px 40px rgba(0,0,0,0.45)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 12,
              }}
            >
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 11,
                  letterSpacing: "0.16em",
                  color: "#A1A1AA",
                }}
              >
                API GATEWAY · ax_live_••••••••
              </span>
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 10.5,
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  color: "#0B0B0D",
                  backgroundColor: "#FFFFFF",
                  padding: "3px 9px",
                  borderRadius: 4,
                }}
              >
                ACTIVE
              </span>
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {models.map((m) => (
                <span
                  key={m}
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 12,
                    fontWeight: 500,
                    color: "#F4F4F5",
                    padding: "6px 11px",
                    borderRadius: 6,
                    border: "1px solid rgba(255,255,255,0.14)",
                    backgroundColor: "rgba(255,255,255,0.05)",
                  }}
                >
                  {m}
                </span>
              ))}
            </div>
          </div>

          {/* Component 2: OpenAI-Compatible Python SDK */}
          <div
            style={{
              padding: "16px 20px",
              borderRadius: 12,
              border: "1px solid rgba(255,255,255,0.16)",
              backgroundColor: "rgba(18,18,22,0.88)",
              fontFamily: FONT_MONO,
              fontSize: 13,
              lineHeight: 1.6,
              color: "#E4E4E7",
            }}
          >
            <div style={{ color: "#71717A", fontSize: 11, marginBottom: 4 }}>
              # Drop-in OpenAI SDK (Python / Colab / Node.js)
            </div>
            <div>
              <span style={{ color: "#FFFFFF", fontWeight: 700 }}>client</span> = OpenAI(
            </div>
            <div style={{ paddingLeft: 16 }}>
              base_url=
              <span style={{ color: "#93C5FD" }}>
                &quot;https://api.axglynne.com/v1&quot;
              </span>
              ,
            </div>
            <div style={{ paddingLeft: 16 }}>
              api_key=<span style={{ color: "#93C5FD" }}>&quot;ax_live_...&quot;</span>
            </div>
            <div>)</div>
          </div>

          {/* Component 3: H100 + Playground + Colab Strip */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 12,
            }}
          >
            <div
              style={{
                padding: "13px 16px",
                borderRadius: 10,
                border: "1px solid rgba(255,255,255,0.14)",
                backgroundColor: "rgba(255,255,255,0.03)",
              }}
            >
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 10.5,
                  letterSpacing: "0.14em",
                  color: "#71717A",
                }}
              >
                DEDICATED CLUSTER
              </div>
              <div
                style={{
                  fontSize: 15.5,
                  fontWeight: 600,
                  color: "#FFFFFF",
                  marginTop: 4,
                }}
              >
                NVIDIA H100 · NVLink
              </div>
            </div>
            <div
              style={{
                padding: "13px 16px",
                borderRadius: 10,
                border: "1px solid rgba(255,255,255,0.14)",
                backgroundColor: "rgba(255,255,255,0.03)",
              }}
            >
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 10.5,
                  letterSpacing: "0.14em",
                  color: "#71717A",
                }}
              >
                ZERO SETUP
              </div>
              <div
                style={{
                  fontSize: 15.5,
                  fontWeight: 600,
                  color: "#FFFFFF",
                  marginTop: 4,
                }}
              >
                Playground &amp; Colab
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Hairline Footer */}
      <div
        style={{
          position: "absolute",
          left: 52,
          right: 52,
          bottom: 26,
          paddingTop: 16,
          borderTop: "1px solid rgba(255,255,255,0.14)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          zIndex: 10,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <Img
            src={staticFile("GLYNNE.svg")}
            style={{
              height: 34,
              width: "auto",
              filter: "brightness(0) invert(1)",
            }}
          />
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 12,
              letterSpacing: "0.16em",
              color: "#A1A1AA",
              textTransform: "uppercase",
            }}
          >
            BY GLYNNE AI · AXGLYNNE.COM
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                padding: "8px 16px",
                borderRadius: 8,
                border: "1px solid rgba(255,255,255,0.18)",
                backgroundColor: "rgba(255,255,255,0.05)",
                fontFamily: FONT_MONO,
                fontSize: 12,
                fontWeight: 500,
                color: "#FFFFFF",
              }}
            >
              Free Dev API Walkthrough
            </div>
          <div
            style={{
              width: 38,
              height: 38,
              borderRadius: 8,
              backgroundColor: "#FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 18,
              fontWeight: 700,
              color: "#0B0B0D",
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
// VIDEO 18: OPEN-SOURCE LLM LIBRARY — LIGHT SWISS EDITORIAL + VIDEO COMPONENTS
// =============================================================================
export const ThumbVideo18OpenSourceLight: React.FC = () => {
  const models = [
    { name: "Llama", tag: "Assistants" },
    { name: "Qwen 2.5", tag: "Code & ES" },
    { name: "DeepSeek", tag: "Reasoning" },
    { name: "Mistral", tag: "Fast" },
    { name: "Phi-4", tag: "Edge" },
    { name: "Gemma", tag: "Compact" },
  ];

  return (
    <AbsoluteFill
      style={{
        width: THUMB_W,
        height: THUMB_H,
        backgroundColor: "#FAFAFA",
        fontFamily: FONT_SANS,
        color: "#111111",
        overflow: "hidden",
      }}
    >
      <LightTopoLayer opacity={0.58} tilt={74} />
      <EditorialDotGrid />

      {/* Top 4-Column Swiss Metadata */}
      <div
        style={{
          position: "absolute",
          top: 32,
          left: 52,
          right: 52,
          display: "grid",
          gridTemplateColumns: "1fr 1.4fr 1.4fr 0.6fr",
          fontFamily: FONT_MONO,
          fontSize: 12,
          letterSpacing: "0.14em",
          color: "#71717A",
          textTransform: "uppercase",
          zIndex: 10,
        }}
      >
        <div>2026</div>
        <div>AXGLYNNE · OPEN-WEIGHTS</div>
        <div>ZERO TOKEN TAX</div>
        <div style={{ textAlign: "right" }}>03 / 4K</div>
      </div>

      {/* Main Split Grid */}
      <div
        style={{
          position: "absolute",
          left: 52,
          right: 52,
          top: 92,
          bottom: 92,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 38,
          zIndex: 10,
        }}
      >
        {/* Left: Brand + Headline */}
        <div style={{ flex: 1.02 }}>
          <div style={{ marginBottom: 22 }}>
            <GlynneAxLockup logoHeight={44} fontSize={22} bordered />
          </div>

          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 11.5,
              letterSpacing: "0.2em",
              color: "#52525B",
              textTransform: "uppercase",
              marginBottom: 12,
            }}
          >
            OPEN-SOURCE HUB · LOCAL &amp; COMMERCIAL
          </div>

          <h1
            style={{
              margin: 0,
              fontSize: 64,
              fontWeight: 700,
              letterSpacing: "-0.045em",
              lineHeight: 0.96,
            }}
          >
            <span style={{ color: "#71717A", fontWeight: 500 }}>
              Open-Weights.
            </span>
            <br />
            <span style={{ color: "#111111" }}>
              Zero Token
              <br />
              Tax.
            </span>
          </h1>

          <p
            style={{
              margin: "20px 0 0",
              fontSize: 18,
              lineHeight: 1.45,
              color: "#52525B",
              maxWidth: 500,
            }}
          >
            Inspect VRAM &amp; commercial licenses, download 2–8 bit weights,
            and run privately on your own hardware.
          </p>
        </div>

        {/* Right: Video UI Components */}
        <div
          style={{
            width: 530,
            display: "flex",
            flexDirection: "column",
            gap: 14,
          }}
        >
          {/* Component 1: 6-Model Open-Source Hub */}
          <div
            style={{
              padding: "18px 20px",
              borderRadius: 12,
              border: "1px solid rgba(17,17,17,0.14)",
              backgroundColor: "rgba(255,255,255,0.9)",
              boxShadow: "0 14px 34px rgba(17,17,17,0.06)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 12,
              }}
            >
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 11,
                  letterSpacing: "0.16em",
                  color: "#71717A",
                }}
              >
                UNIFIED OPEN-SOURCE HUB
              </span>
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 10.5,
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  color: "#FFFFFF",
                  backgroundColor: "#111111",
                  padding: "3px 9px",
                  borderRadius: 4,
                }}
              >
                6 LEADERS
              </span>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr",
                gap: 10,
              }}
            >
              {models.map((m) => (
                <div
                  key={m.name}
                  style={{
                    padding: "10px 12px",
                    borderRadius: 8,
                    border: "1px solid rgba(17,17,17,0.1)",
                    backgroundColor: "#FAFAFA",
                  }}
                >
                  <div
                    style={{
                      fontSize: 15,
                      fontWeight: 700,
                      color: "#111111",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {m.name}
                  </div>
                  <div
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 10.5,
                      color: "#71717A",
                      marginTop: 2,
                    }}
                  >
                    {m.tag}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Component 2: Weights & VRAM Inspector */}
          <div
            style={{
              padding: "16px 20px",
              borderRadius: 12,
              border: "1px solid rgba(17,17,17,0.14)",
              backgroundColor: "rgba(255,255,255,0.9)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 10.5,
                  letterSpacing: "0.14em",
                  color: "#71717A",
                }}
              >
                WEIGHTS INSPECTOR
              </div>
              <div
                style={{
                  fontSize: 17,
                  fontWeight: 700,
                  color: "#111111",
                  marginTop: 3,
                }}
              >
                VRAM · Commercial License · 2–8 bit
              </div>
            </div>
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 11,
                fontWeight: 600,
                padding: "5px 10px",
                borderRadius: 6,
                border: "1px solid rgba(17,17,17,0.14)",
                backgroundColor: "#FFFFFF",
                color: "#111111",
              }}
            >
              PRIVATE CLUSTER
            </span>
          </div>

          {/* Component 3: Local & Agentic Runtime */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 12,
            }}
          >
            <div
              style={{
                padding: "13px 16px",
                borderRadius: 10,
                border: "1px solid rgba(17,17,17,0.12)",
                backgroundColor: "rgba(255,255,255,0.84)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 10,
                    letterSpacing: "0.14em",
                    color: "#71717A",
                  }}
                >
                  AGENTIC PROTOCOL
                </div>
                <div style={{ fontSize: 15, fontWeight: 600, marginTop: 3 }}>
                  Claude MCP
                </div>
              </div>
              <Img
                src={staticFile("claude-logo.svg")}
                style={{ height: 22, width: "auto" }}
              />
            </div>

            <div
              style={{
                padding: "13px 16px",
                borderRadius: 10,
                border: "1px solid rgba(17,17,17,0.12)",
                backgroundColor: "rgba(255,255,255,0.84)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 10,
                    letterSpacing: "0.14em",
                    color: "#71717A",
                  }}
                >
                  LOCAL RUNTIME
                </div>
                <div style={{ fontSize: 15, fontWeight: 600, marginTop: 3 }}>
                  Ollama · 100% Local
                </div>
              </div>
              <Img
                src={staticFile("ollama-local-ai.svg")}
                style={{ height: 22, width: "auto" }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Hairline Footer */}
      <div
        style={{
          position: "absolute",
          left: 52,
          right: 52,
          bottom: 26,
          paddingTop: 16,
          borderTop: "1px solid rgba(17,17,17,0.14)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          zIndex: 10,
        }}
      >
        <GlynneAxLockup logoHeight={34} fontSize={18} bordered={false} />

        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              padding: "8px 16px",
              borderRadius: 8,
              border: "1px solid rgba(17,17,17,0.16)",
              backgroundColor: "rgba(255,255,255,0.9)",
              fontFamily: FONT_MONO,
              fontSize: 12,
              fontWeight: 500,
              color: "#111111",
            }}
          >
            Open-Weights Walkthrough
          </div>
          <div
            style={{
              width: 38,
              height: 38,
              borderRadius: 8,
              backgroundColor: "#111111",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 18,
              fontWeight: 700,
              color: "#FFFFFF",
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
// VIDEO 22: OPEN-SOURCE DARK — MINIMALIST EDITORIAL ADVERTISING POSTER
// =============================================================================
export const ThumbVideo22OpenSourceAdDark: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        width: THUMB_W,
        height: THUMB_H,
        backgroundColor: "#08080A",
        fontFamily: FONT_SANS,
        color: "#FFFFFF",
        overflow: "hidden",
      }}
    >
      {/* Subtle Dark Topography */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.42,
          pointerEvents: "none",
        }}
      >
        <Topography
          lightMode={false}
          color="#52525B"
          lineCount={16}
          lineWidth={1.15}
          elevation={1.1}
          foreground={0.25}
          tilt={74}
          speed={0}
          direction="right"
          morph={0}
          glow={0.1}
          depthOfField={0}
          fog={0.35}
          mouseInteraction={false}
          intro={false}
          scale={0.85}
          opacity={0.65}
          markers="plus"
          style={{ width: "100%", height: "100%" }}
        />
      </div>

      {/* Vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 70% 62% at 38% 50%, rgba(8,8,10,0.22) 0%, rgba(8,8,10,0.68) 68%, rgba(6,6,8,0.94) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Minimalist Architectural Halo Rings (Right) */}
      <div
        style={{
          position: "absolute",
          right: -110,
          top: 90,
          width: 540,
          height: 540,
          borderRadius: "50%",
          border: "1px solid rgba(255,255,255,0.09)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          right: -30,
          top: 170,
          width: 380,
          height: 380,
          borderRadius: "50%",
          border: "1px solid rgba(255,255,255,0.14)",
          background:
            "radial-gradient(circle at center, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0) 70%)",
          pointerEvents: "none",
        }}
      />

      {/* Diagonal Editorial Light Sweep */}
      <div
        style={{
          position: "absolute",
          left: 160,
          top: 60,
          width: 680,
          height: 360,
          borderRadius: "45% 55% 50% 50%",
          background:
            "linear-gradient(135deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.03) 55%, rgba(255,255,255,0) 100%)",
          transform: "rotate(-22deg)",
          filter: "blur(76px)",
          pointerEvents: "none",
        }}
      />

      {/* Top Minimal Strip */}
      <div
        style={{
          position: "absolute",
          top: 38,
          left: 60,
          right: 60,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontFamily: FONT_MONO,
          fontSize: 12,
          letterSpacing: "0.22em",
          color: "#71717A",
          textTransform: "uppercase",
          zIndex: 10,
        }}
      >
        <span>GLYNNE · SOVEREIGN AI</span>
        <span>OPEN-WEIGHTS EDITION</span>
        <span>©2026</span>
      </div>

      {/* Main Advertising Hero */}
      <div
        style={{
          position: "absolute",
          left: 60,
          right: 60,
          top: 138,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          zIndex: 10,
        }}
      >
        {/* Prominent Brand Mark */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
            marginBottom: 34,
          }}
        >
          <Img
            src={staticFile("GLYNNE.svg")}
            style={{
              height: 58,
              width: "auto",
              filter: "brightness(0) invert(1)",
            }}
          />
          <span
            style={{
              width: 1,
              height: 32,
              backgroundColor: "rgba(255,255,255,0.2)",
            }}
          />
          <span
            style={{
              fontFamily: FONT_SANS,
              fontSize: 24,
              fontWeight: 600,
              letterSpacing: "-0.03em",
              color: "#E4E4E7",
            }}
          >
            axglynne
          </span>
        </div>

        {/* Minimalist Ad Headline */}
        <h1
          style={{
            margin: 0,
            fontSize: 94,
            fontWeight: 700,
            letterSpacing: "-0.05em",
            lineHeight: 0.94,
            maxWidth: 940,
          }}
        >
          <span style={{ color: "#71717A", fontWeight: 500 }}>
            AI Shouldn&apos;t
          </span>
          <br />
          <span style={{ color: "#FFFFFF" }}>Be Rented.</span>
        </h1>

        {/* Single-line luxury-tech subcopy */}
        <p
          style={{
            margin: "30px 0 0",
            fontFamily: FONT_MONO,
            fontSize: 16,
            letterSpacing: "0.08em",
            color: "#A1A1AA",
            textTransform: "uppercase",
          }}
        >
          Own the weights. Zero token tax. 100% open-source.
        </p>
      </div>

      {/* Bottom Minimalist Hairline Footer */}
      <div
        style={{
          position: "absolute",
          left: 60,
          right: 60,
          bottom: 36,
          paddingTop: 18,
          borderTop: "1px solid rgba(255,255,255,0.12)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          zIndex: 10,
        }}
      >
        <span
          style={{
            fontFamily: FONT_MONO,
            fontSize: 12.5,
            letterSpacing: "0.2em",
            color: "#A1A1AA",
            textTransform: "uppercase",
          }}
        >
          AXGLYNNE.COM
        </span>

        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 12,
              letterSpacing: "0.18em",
              color: "#E4E4E7",
              textTransform: "uppercase",
            }}
          >
            LLAMA · QWEN · DEEPSEEK · MISTRAL
          </span>
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 6,
              backgroundColor: "#FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 18,
              fontWeight: 700,
              color: "#08080A",
            }}
          >
            →
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
