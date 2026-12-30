import React from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { TransitionSeries } from "@remotion/transitions";
import {
  IntroModelWheelScene,
  OutroGlynneBrandScene,
} from "./IntroModelWheelScene";
import { AxGlynneBrandScene } from "./AxGlynneBrandScene";
import { PillarsWheelScene } from "./PillarsWheelScene";
import { ImageGeneratorGalleryScene } from "./ImageGeneratorGalleryScene";
import { PromptGenerationScene } from "./PromptGenerationScene";
import { ApiGatewayScene } from "./ApiGatewayScene";
import { DevModelsStatementScene } from "./DevModelsStatementScene";
import { StudioBootScene } from "./StudioBootScene";
import {
  ServexPricebookUploadScene,
  ServexPricebookExecuteScene,
} from "./ServexPricebookReconcilerScene";
import { ServexPricebookBridgeScene } from "./ServexPricebookBridgeScene";
import {
  AxGovernanceFlowScene,
  AxPlatformChatScene,
  QLoRABuilderScene,
} from "./ConversationalAIScene";
import { BackgroundMusic } from "../../audio/BackgroundMusic";
import { MasterVoiceover } from "../../audio/MasterVoiceover";
import { SubtitleOverlay } from "../../subtitles/SubtitleOverlay";

export const ELEVENLABS_DURATION_IN_FRAMES = 5543; // ~184.77s @ 30fps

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
      <BackgroundMusic maxVolume={0.14} />
      <MasterVoiceover volume={0.94} />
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
            <SubtitleOverlay sceneType="el-intro" />
          </TransitionSeries.Sequence>

          <TransitionSeries.Sequence durationInFrames={150}>
            <AxGlynneBrandScene />
            <SubtitleOverlay sceneType="el-ax-brand" />
          </TransitionSeries.Sequence>

          <TransitionSeries.Sequence durationInFrames={360}>
            <PillarsWheelScene />
            <SubtitleOverlay sceneType="el-pillars" />
          </TransitionSeries.Sequence>

          <TransitionSeries.Sequence durationInFrames={556}>
            <AxPlatformChatScene />
            <SubtitleOverlay sceneType="el-ax-chat" />
          </TransitionSeries.Sequence>

          <TransitionSeries.Sequence durationInFrames={490}>
            <ApiGatewayScene />
            <SubtitleOverlay sceneType="el-api-gateway" />
          </TransitionSeries.Sequence>

          <TransitionSeries.Sequence durationInFrames={165}>
            <PromptGenerationScene />
            <SubtitleOverlay sceneType="el-prompt" />
          </TransitionSeries.Sequence>

          <TransitionSeries.Sequence durationInFrames={510}>
            <ImageGeneratorGalleryScene />
            <SubtitleOverlay sceneType="el-gallery" />
          </TransitionSeries.Sequence>

          <TransitionSeries.Sequence durationInFrames={120}>
            <DevModelsStatementScene />
            <SubtitleOverlay sceneType="el-dev-models" />
          </TransitionSeries.Sequence>

          <TransitionSeries.Sequence durationInFrames={165}>
            <StudioBootScene />
            <SubtitleOverlay sceneType="el-studio-boot" />
          </TransitionSeries.Sequence>

          <TransitionSeries.Sequence durationInFrames={235}>
            <QLoRABuilderScene />
            <SubtitleOverlay sceneType="el-qlora-builder" />
          </TransitionSeries.Sequence>

          <TransitionSeries.Sequence durationInFrames={316}>
            <AxGovernanceFlowScene />
            <SubtitleOverlay sceneType="el-governance-flow" />
          </TransitionSeries.Sequence>

          <TransitionSeries.Sequence durationInFrames={115}>
            <OutroGlynneBrandScene />
            <SubtitleOverlay sceneType="el-outro" />
          </TransitionSeries.Sequence>

          <TransitionSeries.Sequence durationInFrames={987}>
            <ServexPricebookBridgeScene />
            <SubtitleOverlay sceneType="el-servex-pricebook-bridge" />
          </TransitionSeries.Sequence>

          <TransitionSeries.Sequence durationInFrames={546}>
            <ServexPricebookUploadScene />
            <SubtitleOverlay sceneType="el-servex-pricebook-upload" />
          </TransitionSeries.Sequence>

          <TransitionSeries.Sequence durationInFrames={568}>
            <ServexPricebookExecuteScene />
            <SubtitleOverlay sceneType="el-servex-pricebook-execute" />
          </TransitionSeries.Sequence>
        </TransitionSeries>
      </div>
    </AbsoluteFill>
  );
};

