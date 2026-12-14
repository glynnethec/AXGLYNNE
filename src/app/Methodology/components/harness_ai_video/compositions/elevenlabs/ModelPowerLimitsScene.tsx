import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import Topography from "../../effects/Topography";

const EASE = Easing.bezier(0.22, 1, 0.36, 1);

interface ModelSlideItem {
  id: string;
  name: string;
  tag: string;
  headline: string;
  description: string;
  logo?: string;
  logoScale?: number;
  from: number;
  to: number;
  isPivot?: boolean;
}

const SLIDES: ModelSlideItem[] = [
  {
    id: "openai",
    name: "OpenAI",
    tag: "THE BENCHMARK OBSESSION",
    headline: "Chasing the most sophisticated model.",
    description:
      "The industry races to see which model scores higher, assuming that alone will solve the business.",
    logo: "logosAlfa/openai.svg",
    from: 0,
    to: 72,
  },
  {
    id: "anthropic",
    name: "Anthropic",
    tag: "THE COST OF REASONING",
    headline: "Burning capital on raw compute.",
    description:
      "Companies spend fortunes waiting for a model's reasoning to accomplish something on its own.",
    logo: "logosAlfa/anthropic.svg",
    from: 72,
    to: 144,
  },
  {
    id: "google",
    name: "Google",
    tag: "THE KEY QUESTION",
    headline: "Do you really need the most expensive model?",
    description:
      "Paying for frontier intelligence is pointless if the model has no dedicated software to act upon.",
    logo: "logosAlfa/google.svg",
    from: 144,
    to: 216,
  },
  {
    id: "x",
    name: "xAI · X",
    tag: "THE REAL POWER",
    headline: "Exclusive tools for AI to operate.",
    description:
      "Giving AI well-crafted, exclusive software to execute is far more powerful.",
    logo: "logosAlfa/x.svg",
    logoScale: 0.55,
    from: 216,
    to: 288,
  },
  {
    id: "pivot",
    name: "PERO...",
    tag: "THE SHIFT IN FOCUS",
    headline: "Tools outperform model size.",
    description:
      "An average AI with precise tools always beats the strongest model working in a vacuum.",
    from: 288,
    to: 360,
    isPivot: true,
  },
];

const TOTAL_BASE_FRAMES = 360;

export const ModelPowerLimitsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames, width, height } = useVideoConfig();
  const isVertical = height > width;

  const safeDuration = Math.max(60, durationInFrames);
  const f = (frame / safeDuration) * TOTAL_BASE_FRAMES;

  const foundIdx = SLIDES.findIndex((m) => f >= m.from && f < m.to);
  const activeIdx = foundIdx >= 0 ? foundIdx : SLIDES.length - 1;
  const item = SLIDES[activeIdx];
  const slideDur = Math.max(30, item.to - item.from);
  const localF = f - item.from;

  const sceneOpacity = interpolate(
    f,
    [0, 10, TOTAL_BASE_FRAMES - 12, TOTAL_BASE_FRAMES],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const slideOpacity = interpolate(
    localF,
    [0, 10, slideDur - 10, slideDur],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const enterY = interpolate(localF, [0, 14], [18, 0], {
    easing: EASE,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const logoScale = interpolate(localF, [0, 16], [0.88, 1], {
    easing: EASE,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#FFFFFF",
        opacity: sceneOpacity,
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
        overflow: "hidden",
      }}
    >
      {/* Static Topography Background matching Video_20 */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "#FFFFFF",
          overflow: "hidden",
          pointerEvents: "none",
        }}
      >
        <div style={{ width: "100%", height: "100%", opacity: 0.36 }}>
          <Topography
            lightMode
            color="#B8B8C2"
            lineCount={16}
            lineWidth={0.85}
            elevation={1}
            foreground={0.2}
            tilt={90}
            speed={0}
            direction="right"
            morph={0}
            glow={0}
            depthOfField={0}
            fog={0.35}
            mouseInteraction={false}
            intro={false}
          />
        </div>
      </div>

      {/* Main Content: One logo per slide (no cards), then Pivot slide */}
      {item.isPivot ? (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            padding: isVertical ? "0 56px" : "0 180px",
            opacity: slideOpacity,
            transform: `translateY(${enterY}px) scale(${logoScale})`,
          }}
        >
          <div style={{ textAlign: "center", maxWidth: isVertical ? 800 : 980 }}>
            <span
              style={{
                fontSize: isVertical ? 18 : 14,
                fontWeight: 700,
                fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                letterSpacing: "0.18em",
                color: "#4B5563",
                backgroundColor: "#F3F4F6",
                padding: isVertical ? "9px 18px" : "7px 16px",
                borderRadius: 6,
              }}
            >
              {item.tag}
            </span>
            <div
              style={{
                marginTop: 28,
                fontSize: isVertical ? 72 : 82,
                fontWeight: 800,
                color: "#111111",
                letterSpacing: "-0.035em",
                lineHeight: 1.05,
              }}
            >
              Tools outperform model size.
            </div>
            <div
              style={{
                marginTop: 24,
                fontSize: isVertical ? 32 : 28,
                color: "#4B5563",
                lineHeight: 1.4,
              }}
            >
              {item.description}
            </div>
          </div>
        </AbsoluteFill>
      ) : (
        <AbsoluteFill
          style={{
            flexDirection: isVertical ? "column" : "row",
            alignItems: "center",
            justifyContent: "center",
            padding: isVertical ? "0 60px" : "0 140px",
            gap: isVertical ? 38 : 96,
            opacity: slideOpacity,
          }}
        >
          {/* Left Section: Pure Logo + Name + Tag (zero card) */}
          <div
            style={{
              width: isVertical ? "100%" : 520,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: isVertical ? 20 : 28,
              transform: `translateY(${enterY}px) scale(${logoScale})`,
            }}
          >
            {item.logo && (
              <div
                style={{
                  width: isVertical ? 340 : 320,
                  height: isVertical ? 210 : 220,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <img
                  src={staticFile(item.logo)}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                    filter: "brightness(0)",
                    transform: item.logoScale ? `scale(${item.logoScale})` : undefined,
                  }}
                />
              </div>
            )}

            <span
              style={{
                fontSize: isVertical ? 17 : 13,
                fontWeight: 700,
                fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                letterSpacing: "0.1em",
                color: "#4B5563",
                backgroundColor: "#F3F4F6",
                padding: isVertical ? "8px 18px" : "6px 14px",
                borderRadius: 6,
              }}
            >
              {item.tag}
            </span>
          </div>

          {/* Vertical Hairline Divider */}
          <div
            style={{
              width: isVertical ? 280 : 1,
              height: isVertical ? 1 : 280,
              backgroundColor: "#E5E7EB",
            }}
          />

          {/* Right Section: Explanation */}
          <div
            style={{
              width: isVertical ? "100%" : 660,
              display: "flex",
              flexDirection: "column",
              alignItems: isVertical ? "center" : "flex-start",
              textAlign: isVertical ? "center" : "left",
              gap: 20,
              transform: `translateY(${enterY}px)`,
            }}
          >
            <div
              style={{
                fontSize: isVertical ? 54 : 52,
                fontWeight: 700,
                color: "#111111",
                letterSpacing: "-0.03em",
                lineHeight: 1.12,
              }}
            >
              {item.headline}
            </div>
            <div
              style={{
                fontSize: isVertical ? 30 : 25,
                fontWeight: 400,
                color: "#4B5563",
                lineHeight: 1.45,
              }}
            >
              {item.description}
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* Subtle Bottom Progress Dots */}
      <div
        style={{
          position: "absolute",
          bottom: 44,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          gap: 10,
        }}
      >
        {SLIDES.map((s, idx) => (
          <div
            key={s.id}
            style={{
              width: idx === activeIdx ? 28 : 8,
              height: 8,
              borderRadius: 99,
              backgroundColor: idx === activeIdx ? "#111111" : "#D1D5DB",
            }}
          />
        ))}
      </div>
    </AbsoluteFill>
  );
};
