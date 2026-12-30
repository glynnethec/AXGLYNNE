import React from "react";
import { AbsoluteFill } from "remotion";
import {
  TransitionSeries,
  fade,
  linearTiming,
  slide,
  springTiming,
} from "../transitions";
import { AmbientBackground } from "../effects/AmbientBackground";
import { IntroScene } from "../scenes/IntroScene";
import { ShowcaseScene } from "../scenes/ShowcaseScene";
import { OutroScene } from "../scenes/OutroScene";

import type { ResolutionPresetId, SupportedFps } from "../config";

export type DemoCompositionProps = {
  title: string;
  subtitle: string;
  accentColor: string;
  resolution?: ResolutionPresetId;
  fps?: SupportedFps;
  durationInFrames?: number;
};

export const DEMO_DEFAULT_PROPS: DemoCompositionProps = {
  title: "EditoVideo Gemini",
  subtitle: "Motor audiovisual programático controlado por frames en React & TypeScript",
  accentColor: "#38bdf8",
};

/**
 * Duración total:
 * Escena 1 (90f) + Escena 2 (105f) + Escena 3 (75f) - Transición 1 (15f) - Transición 2 (15f) = 240 frames (8s @ 30fps)
 */
export const DEMO_DURATION_IN_FRAMES = 240;

export const DemoComposition: React.FC<DemoCompositionProps> = ({
  title,
  subtitle,
  accentColor,
}) => {
  return (
    <AbsoluteFill>
      <AmbientBackground accentColor={accentColor} />
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={90}>
          <IntroScene
            title={title}
            subtitle={subtitle}
            accentColor={accentColor}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={springTiming({ config: { damping: 200 }, durationInFrames: 15 })}
        />

        <TransitionSeries.Sequence durationInFrames={105}>
          <ShowcaseScene accentColor={accentColor} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 15 })}
        />

        <TransitionSeries.Sequence durationInFrames={75}>
          <OutroScene accentColor={accentColor} />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
