import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { StreamingTypedText } from "../../animations/typing";
import { SfxCue } from "../../audio/SfxCue";

const PROMPT_TEXT_1 = "¿Quieres modelos nuevos para ti?";
const PROMPT_TEXT_2 = "Descarga tus modelos completos";

export const PromptGenerationScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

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
      <SfxCue type="pop" from={6} baseDuration={140} volume={0.16} />
      <SfxCue type="pop" from={82} baseDuration={140} volume={0.16} />
      <AbsoluteFill style={{ opacity: sceneOpacity }}>
        {/* Minimalist Prompt Bar */}
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            transform: `translateY(${(1 - promptEnterSpring) * 18}px)`,
          }}
        >
            <div style={{ width: 1180 }}>
              <div
                style={{
                  fontSize: 52,
                  fontWeight: 500,
                  letterSpacing: "-0.025em",
                  color: "#111111",
                  paddingBottom: 20,
                  borderBottom: "1.5px solid #C4C4C4",
                  minHeight: 88,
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
                    caretHeight={52}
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
                    caretHeight={52}
                    revealFrames={8}
                  />
                )}
              </div>

              <div
                style={{
                  marginTop: 22,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 28,
                    fontSize: 26,
                    color: "#737373",
                  }}
                >
                  <Img
                    src={staticFile("GLYNNE.svg")}
                    style={{ width: 22, height: 22, objectFit: "contain" }}
                  />
                  <span>AXGLYNNE</span>
                </div>
                <span>Desarrollo</span>
                <span>Biblioteca</span>
                <span>Reentrenamiento</span>
                <span>Soluciones B2B</span>
              </div>
            </div>
        </AbsoluteFill>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
