import React from "react";
import { Audio, Sequence, staticFile, useVideoConfig } from "remotion";

export type SfxType = "click" | "whoosh" | "pop" | "success";

const SFX_MAP: Record<
  SfxType,
  { file: string; defaultVolume: number; durationInFrames: number }
> = {
  click: {
    file: "sfx/click-soft.wav",
    defaultVolume: 0.24,
    durationInFrames: 12,
  },
  whoosh: {
    file: "sfx/whoosh-soft.wav",
    defaultVolume: 0.22,
    durationInFrames: 18,
  },
  pop: {
    file: "sfx/pop-reveal.wav",
    defaultVolume: 0.2,
    durationInFrames: 14,
  },
  success: {
    file: "sfx/success-chime.wav",
    defaultVolume: 0.24,
    durationInFrames: 24,
  },
};

export interface SfxCueProps {
  type: SfxType;
  /** Frame exacto de inicio dentro de la escena (en frames reales o normalizados si se pasa baseDuration). */
  from: number;
  /** Si la escena normaliza su timeline (ej. 490 o 510), pásalo aquí para mapear `from` al `durationInFrames` real. */
  baseDuration?: number;
  /** Volumen sutil (0..1). Por defecto 0.20 - 0.24. */
  volume?: number;
}

export const SfxCue: React.FC<SfxCueProps> = ({
  type,
  from,
  baseDuration,
  volume,
}) => {
  const { durationInFrames } = useVideoConfig();
  const spec = SFX_MAP[type];

  const mappedFrom = baseDuration
    ? Math.round((from / baseDuration) * durationInFrames)
    : Math.round(from);

  if (mappedFrom < 0 || mappedFrom >= durationInFrames - 1) {
    return null;
  }

  const maxLen = Math.max(1, durationInFrames - mappedFrom);
  const clipDuration = Math.min(spec.durationInFrames, maxLen);

  return (
    <Sequence from={mappedFrom} durationInFrames={clipDuration}>
      <Audio src={staticFile(spec.file)} volume={volume ?? spec.defaultVolume} />
    </Sequence>
  );
};
