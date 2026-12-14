import React from "react";
import { Audio, interpolate, staticFile, useVideoConfig } from "remotion";

export const BackgroundMusic: React.FC<{
  /** Volumen máximo (0..1). Por defecto 0.65 para buena presencia sin saturar. */
  maxVolume?: number;
}> = ({ maxVolume = 0.65 }) => {
  const { durationInFrames } = useVideoConfig();

  const fadeInEnd = Math.min(45, Math.max(10, Math.floor(durationInFrames * 0.08)));
  const fadeOutStart = Math.max(
    fadeInEnd + 1,
    durationInFrames - Math.min(60, Math.max(15, Math.floor(durationInFrames * 0.08)))
  );

  return (
    <Audio
      src={staticFile("audio/konstantinpazuzustudio-evidence-review-asmr-noir-jazz-520235.mp3")}
      loop
      volume={(f) =>
        interpolate(
          f,
          [0, fadeInEnd, fadeOutStart, Math.max(fadeOutStart + 1, durationInFrames)],
          [0, maxVolume, maxVolume, 0],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }
        )
      }
    />
  );
};
