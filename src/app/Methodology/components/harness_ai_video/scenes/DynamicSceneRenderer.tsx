import React from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import {
  IntroModelWheelScene,
  OutroGlynneBrandScene,
} from "../compositions/elevenlabs/IntroModelWheelScene";
import { TerrainBuildingScene } from "../compositions/elevenlabs/TerrainBuildingScene";
import { BenchmarkBarsScene } from "../compositions/elevenlabs/BenchmarkBarsScene";
import { AxPlatformShowcaseScene } from "../compositions/elevenlabs/AxPlatformShowcaseScene";
import { ModelPowerLimitsScene } from "../compositions/elevenlabs/ModelPowerLimitsScene";
import { ImaginePremiseScene } from "../compositions/elevenlabs/ImaginePremiseScene";
import {
  HairlineAiMcpScene,
  HairlineIndustryRevolutionScene,
  HairlineMapScene1,
  HairlineMapScene2,
} from "../compositions/elevenlabs/HairlineMapScenes";
import { AxGlynneBrandScene } from "../compositions/elevenlabs/AxGlynneBrandScene";
import { PillarsWheelScene } from "../compositions/elevenlabs/PillarsWheelScene";
import { GradientOrbsScene } from "../compositions/elevenlabs/GradientOrbsScene";
import { ImageGeneratorGalleryScene } from "../compositions/elevenlabs/ImageGeneratorGalleryScene";
import { PromptGenerationScene } from "../compositions/elevenlabs/PromptGenerationScene";
import { ApiGatewayScene } from "../compositions/elevenlabs/ApiGatewayScene";
import { DevModelsStatementScene } from "../compositions/elevenlabs/DevModelsStatementScene";
import { StudioBootScene } from "../compositions/elevenlabs/StudioBootScene";
import {
  AxGovernanceFlowScene,
  AxPlatformChatScene,
  ConversationalAIScene,
  QLoRABuilderScene,
} from "../compositions/elevenlabs/ConversationalAIScene";
import { LIGHT_BG } from "../compositions/elevenlabs/shared";
import { SceneVoiceoverAudio } from "../audio/SceneVoiceoverAudio";
import {
  DoksAiShowcaseScene,
  DoksPart1HeroSearchScene,
  DoksPart2ChatScene,
  DoksPart3FinaleScene,
} from "../compositions/elevenlabs/DoksAiShowcaseScene";
import type { SceneConfig } from "../schema";

interface DynamicSceneRendererProps {
  scene: SceneConfig;
  projectAccentColor: string;
}

export const DynamicSceneRenderer: React.FC<DynamicSceneRendererProps> = ({
  scene,
}) => {
  const { width, height } = useVideoConfig();
  const isVertical = height > width;
  const baseWidth = isVertical ? 900 : 1920;
  const baseHeight = isVertical ? 1600 : 1080;
  const scale = Math.min(width / baseWidth, height / baseHeight);

  const renderSceneContent = () => {
    switch (scene.type) {
      case "el-intro":
        return <IntroModelWheelScene />;
      case "el-benchmark-bars":
        return <BenchmarkBarsScene />;
      case "el-hairline-map-1":
        return <HairlineMapScene1 />;
      case "el-hairline-map-2":
        return <HairlineMapScene2 />;
      case "el-terrain-building":
        return <TerrainBuildingScene />;
      case "el-hairline-ai-mcp":
        return <HairlineAiMcpScene />;
      case "el-hairline-industry-revolution":
        return <HairlineIndustryRevolutionScene />;
      case "el-platform-showcase":
        return <AxPlatformShowcaseScene />;
      case "el-model-power-limits":
        return <ModelPowerLimitsScene />;
      case "el-imagine-premise":
        return <ImaginePremiseScene />;
      case "el-ax-brand":
        return <AxGlynneBrandScene />;
      case "el-pillars":
        return <PillarsWheelScene />;
      case "el-orbs":
        return <GradientOrbsScene />;
      case "el-gallery":
        return <ImageGeneratorGalleryScene />;
      case "el-prompt":
        return <PromptGenerationScene />;
      case "el-api-gateway":
        return <ApiGatewayScene />;
      case "el-dev-models":
        return <DevModelsStatementScene />;
      case "el-studio-boot":
        return <StudioBootScene />;
      case "el-qlora-builder":
        return <QLoRABuilderScene />;
      case "el-ax-chat":
        return <AxPlatformChatScene />;
      case "el-governance-flow":
        return <AxGovernanceFlowScene />;
      case "el-conversational":
        return <ConversationalAIScene />;
      case "el-doks-showcase":
        return <DoksAiShowcaseScene />;
      case "el-doks-part-1":
        return <DoksPart1HeroSearchScene />;
      case "el-doks-part-2":
        return <DoksPart2ChatScene />;
      case "el-doks-part-3":
        return <DoksPart3FinaleScene />;
      case "el-outro":
        return <OutroGlynneBrandScene />;
    }
  };

  return (
    <AbsoluteFill
      style={{
        backgroundColor: scene.backgroundColor || LIGHT_BG,
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          width: baseWidth,
          height: baseHeight,
          position: "relative",
          transform: `scale(${scale})`,
          transformOrigin: "center center",
          overflow: "hidden",
        }}
      >
        {renderSceneContent()}
        <SceneVoiceoverAudio sceneType={scene.type} />
      </div>
    </AbsoluteFill>
  );
};
