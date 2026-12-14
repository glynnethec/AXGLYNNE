import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { StreamingTypedText } from "../../animations/typing";

const PROMPT_TEXT_1 = "Only then do we wire AI into your daily workflow";
const PROMPT_TEXT_2 = "Tailored to your internal rules and core systems";

export const PromptGenerationScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames, width, height } = useVideoConfig();
  const isVertical = height > width;

  // Normalizamos al timeline base de 140 frames para que nunca falle interpolate
  const safeDuration = Math.max(30, durationInFrames);
  const f = (frame / safeDuration) * 140;

  // Fase 1: escribe texto 1 (6..54), pausa (54..66), selecciona Cmd+A (66..76), limpia (76..82)
  // Fase 2: escribe texto 2 (82..116)
  const isPhase1 = f < 76;
  const isSelected = f >= 66 && f < 76;

  const promptEnterSpring = spring({
    frame,
    fps,
    config: { damping: 20, stiffness: 160 },
  });

  const sceneOpacity = interpolate(
    f,
    [0, 12, 126, 140],
    [0, 1, 1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#FFFFFF",
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
        overflow: "hidden",
      }}
    >
      <AbsoluteFill style={{ opacity: sceneOpacity }}>
        {/* Minimalist Prompt Bar */}
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            transform: `translateY(${(1 - promptEnterSpring) * 18}px)`,
          }}
        >
            <div style={{ width: isVertical ? 800 : 1180 }}>
              <div
                style={{
                  fontSize: isVertical ? 54 : 52,
                  fontWeight: 500,
                  letterSpacing: "-0.025em",
                  color: "#111111",
                  paddingBottom: isVertical ? 28 : 20,
                  borderBottom: "1.5px solid #C4C4C4",
                  minHeight: isVertical ? 140 : 88,
                  lineHeight: 1.2,
                }}
              >
                {isPhase1 ? (
                  <StreamingTypedText
                    key="phase-1"
                    text={PROMPT_TEXT_1}
                    frame={f}
                    startFrame={6}
                    endFrame={54}
                    selected={isSelected}
                    showCaret
                    caretWidth={3}
                    caretHeight={isVertical ? 54 : 52}
                    revealFrames={8}
                  />
                ) : (
                  <StreamingTypedText
                    key="phase-2"
                    text={PROMPT_TEXT_2}
                    frame={f}
                    startFrame={82}
                    endFrame={116}
                    showCaret
                    caretWidth={3}
                    caretHeight={isVertical ? 54 : 52}
                    revealFrames={8}
                  />
                )}
              </div>

              <div
                style={{
                  marginTop: isVertical ? 28 : 22,
                  display: "flex",
                  flexWrap: isVertical ? "wrap" : "nowrap",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: isVertical ? "14px 22px" : 0,
                  fontSize: isVertical ? 23 : undefined,
                  color: isVertical ? "#52525B" : undefined,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: isVertical ? 16 : 28,
                    fontSize: isVertical ? 28 : 26,
                    color: "#737373",
                  }}
                >
                  <img
                    src={staticFile("GLYNNE.svg")}
                    style={{
                      width: isVertical ? 30 : 22,
                      height: isVertical ? 30 : 22,
                      objectFit: "contain",
                    }}
                  />
                  <span>AXGLYNNE</span>
                </div>
                <span>Engineering</span>
                <span>Repository</span>
                <span>Fine-tuning</span>
                <span>B2B Systems</span>
              </div>
            </div>
        </AbsoluteFill>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
