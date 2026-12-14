import React from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { TransitionSeries } from "@remotion/transitions";
import {
  IntroModelWheelScene,
  OutroGlynneBrandScene,
} from "./IntroModelWheelScene";
import { BenchmarkBarsScene } from "./BenchmarkBarsScene";
import {
  HairlineAiMcpScene,
  HairlineMapScene1,
  HairlineMapScene2,
} from "./HairlineMapScenes";
import { TerrainBuildingScene } from "./TerrainBuildingScene";
import { PromptGenerationScene } from "./PromptGenerationScene";
import { AxPlatformShowcaseScene } from "./AxPlatformShowcaseScene";
import { ModelPowerLimitsScene } from "./ModelPowerLimitsScene";
import { ImaginePremiseScene } from "./ImaginePremiseScene";
import {
  DOKS_AI_SHOWCASE_DURATION,
  DoksAiShowcaseScene,
} from "./DoksAiShowcaseScene";

export const ELEVENLABS_DURATION_IN_FRAMES = 3450; // 115.00s @ 30fps

export const ElevenLabsReplicationComposition: React.FC = () => {
  const { width, height } = useVideoConfig();
  const scale = Math.min(width / 1920, height / 1080);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#FFFFFF",
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          width: 1920,
          height: 1080,
          position: "relative",
          transform: `scale(${scale})`,
          transformOrigin: "center center",
          overflow: "hidden",
        }}
      >
        <TransitionSeries>
          <TransitionSeries.Sequence durationInFrames={260}>
            <IntroModelWheelScene />
          </TransitionSeries.Sequence>

          <TransitionSeries.Sequence durationInFrames={300}>
            <AxPlatformShowcaseScene />
          </TransitionSeries.Sequence>

          <TransitionSeries.Sequence durationInFrames={360}>
            <ModelPowerLimitsScene />
          </TransitionSeries.Sequence>

          <TransitionSeries.Sequence durationInFrames={240}>
            <BenchmarkBarsScene />
          </TransitionSeries.Sequence>

          <TransitionSeries.Sequence durationInFrames={130}>
            <ImaginePremiseScene />
          </TransitionSeries.Sequence>

          <TransitionSeries.Sequence durationInFrames={440}>
            <HairlineMapScene1 />
          </TransitionSeries.Sequence>

          <TransitionSeries.Sequence durationInFrames={340}>
            <TerrainBuildingScene />
          </TransitionSeries.Sequence>

          <TransitionSeries.Sequence durationInFrames={260}>
            <HairlineMapScene2 />
          </TransitionSeries.Sequence>

          <TransitionSeries.Sequence durationInFrames={165}>
            <PromptGenerationScene />
          </TransitionSeries.Sequence>

          <TransitionSeries.Sequence durationInFrames={300}>
            <HairlineAiMcpScene />
          </TransitionSeries.Sequence>

          <TransitionSeries.Sequence durationInFrames={DOKS_AI_SHOWCASE_DURATION}>
            <DoksAiShowcaseScene />
          </TransitionSeries.Sequence>

          <TransitionSeries.Sequence durationInFrames={115}>
            <OutroGlynneBrandScene />
          </TransitionSeries.Sequence>
        </TransitionSeries>
      </div>
    </AbsoluteFill>
  );
};

