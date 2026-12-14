import React from "react";
import { Audio, interpolate, staticFile, useVideoConfig } from "remotion";

export const BackgroundMusic: React.FC<{
  /** Volumen máximo suave (0..1). Por defecto 0.14 para acompañar sin opacar los SFX. */
  maxVolume?: number;
  /** Ruta relativa dentro de public/ para el audio de fondo. */
  src?: string;
  /** Frames de fade-in al inicio del segmento. */
  fadeInFrames?: number;
  /** Frames de fade-out al final del segmento. */
  fadeOutFrames?: number;
}> = ({
  maxVolume = 0.14,
  src = "audio/leberch-nature-625666.mp3",
  fadeInFrames,
  fadeOutFrames,
}) => {
  const { durationInFrames } = useVideoConfig();

  const fadeInEnd =
    fadeInFrames ?? Math.min(45, Math.max(10, Math.floor(durationInFrames * 0.08)));
  const fadeOutDuration =
    fadeOutFrames ?? Math.min(60, Math.max(15, Math.floor(durationInFrames * 0.08)));
  const fadeOutStart = Math.max(fadeInEnd + 1, durationInFrames - fadeOutDuration);

  return (
    <Audio
      src={staticFile(src)}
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
