import React from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import {
  IntroModelWheelScene,
  OutroGlynneBrandScene,
} from "../compositions/elevenlabs/IntroModelWheelScene";
import { ServexEvolutionScene } from "../compositions/elevenlabs/ServexEvolutionScene";
import { ServexAutoPipelineScene } from "../compositions/elevenlabs/ServexAutoPipelineScene";
import {
  ServexPricebookReconcilerScene,
  ServexPricebookUploadScene,
  ServexPricebookAuditScene,
  ServexPricebookExecuteScene,
  ServexPricebookOutputScene,
} from "../compositions/elevenlabs/ServexPricebookReconcilerScene";
import { ServexPricebookBridgeScene } from "../compositions/elevenlabs/ServexPricebookBridgeScene";
import { ConfiguraBridgeScene } from "../compositions/elevenlabs/ConfiguraBridgeScene";
import { CetToolsGapScene } from "../compositions/elevenlabs/CetToolsGapScene";
import { CetLegacyPainScene } from "../compositions/elevenlabs/CetLegacyPainScene";
import { CetScaleWallScene } from "../compositions/elevenlabs/CetScaleWallScene";
import { IndustryScaleRaceScene } from "../compositions/elevenlabs/IndustryScaleRaceScene";
import { HastaHoyScene } from "../compositions/elevenlabs/HastaHoyScene";
import { AlysaRevealScene } from "../compositions/elevenlabs/AlysaRevealScene";
import { AlysaArchitectureScene } from "../compositions/elevenlabs/AlysaArchitectureScene";
import { AlysaWorkflowWheelScene } from "../compositions/elevenlabs/AlysaWorkflowWheelScene";
import { ServexCopilotHeroScene } from "../compositions/elevenlabs/ServexCopilotHeroScene";
import { ServexLoginScene } from "../compositions/elevenlabs/ServexLoginScene";
import { CopilotWhyScene } from "../compositions/elevenlabs/CopilotWhyScene";
import { AlysaChatDemoScene } from "../compositions/elevenlabs/AlysaChatDemoScene";
import { AlysaXmlIngestionScene } from "../compositions/elevenlabs/AlysaXmlIngestionScene";
import {
  AlysaMatrixClickScene,
  AlysaMatrixTableScene,
  AlysaMatrixZoomScene,
} from "../compositions/elevenlabs/AlysaMatrixPreviewScene";
import { AlysaLiveEditorScene } from "../compositions/elevenlabs/AlysaLiveEditorScene";
import { AlysaLiveEditFlowScene } from "../compositions/elevenlabs/AlysaLiveEditFlowScene";
import { AlysaExcelOrChatScene } from "../compositions/elevenlabs/AlysaExcelOrChatScene";
import { AlysaRestHandledScene } from "../compositions/elevenlabs/AlysaRestHandledScene";
import { AlysaPreAuditScene } from "../compositions/elevenlabs/AlysaPreAuditScene";
import { AlysaXmlInjectionFinalScene } from "../compositions/elevenlabs/AlysaXmlInjectionFinalScene";
import { AlysaDeliverablesScene } from "../compositions/elevenlabs/AlysaDeliverablesScene";
import { AlysaMacPdfReviewScene } from "../compositions/elevenlabs/AlysaMacPdfReviewScene";
import { AlysaProcessLibraryScene } from "../compositions/elevenlabs/AlysaProcessLibraryScene";
import { CetXmlInjectedDarkScene } from "../compositions/elevenlabs/CetXmlInjectedDarkScene";
import { CopilotPhilosophyScene } from "../compositions/elevenlabs/CopilotPhilosophyScene";
import { CetXmlTourScene } from "../compositions/elevenlabs/CetXmlTourScene";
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
import { SubtitleOverlay } from "../subtitles/SubtitleOverlay";
import type { SceneConfig } from "../schema";

interface DynamicSceneRendererProps {
  scene: SceneConfig;
  projectAccentColor: string;
}

export const DynamicSceneRenderer: React.FC<DynamicSceneRendererProps> = ({
  scene,
}) => {
  const { width, height } = useVideoConfig();
  const scale = Math.min(width / 1920, height / 1080);

  const renderSceneContent = () => {
    switch (scene.type) {
      case "el-intro":
        return <IntroModelWheelScene />;
      case "el-servex-evolution":
        return <ServexEvolutionScene />;
      case "el-configura-bridge":
        return <ConfiguraBridgeScene />;
      case "el-cet-gap":
        return <CetToolsGapScene />;
      case "el-cet-pain":
        return <CetLegacyPainScene />;
      case "el-scale-wall":
        return <CetScaleWallScene />;
      case "el-industry-race":
        return <IndustryScaleRaceScene />;
      case "el-hasta-hoy":
        return <HastaHoyScene />;
      case "el-alysa-reveal":
        return <AlysaRevealScene />;
      case "el-alysa-arch":
        return <AlysaArchitectureScene />;
      case "el-alysa-workflow":
        return <AlysaWorkflowWheelScene />;
      case "el-copilot-hero":
        return <ServexCopilotHeroScene />;
      case "el-servex-login":
        return <ServexLoginScene />;
      case "el-copilot-why":
        return <CopilotWhyScene />;
      case "el-alysa-chat":
        return <AlysaChatDemoScene />;
      case "el-alysa-ingest":
        return <AlysaXmlIngestionScene />;
      case "el-alysa-matrix-click":
        return <AlysaMatrixClickScene />;
      case "el-alysa-matrix":
        return <AlysaMatrixTableScene />;
      case "el-alysa-matrix-zoom":
        return <AlysaMatrixZoomScene />;
      case "el-alysa-editor":
        return <AlysaLiveEditorScene />;
      case "el-alysa-excel-or-chat":
        return <AlysaExcelOrChatScene />;
      case "el-alysa-live-edit":
        return <AlysaLiveEditFlowScene />;
      case "el-alysa-rest-handled":
        return <AlysaRestHandledScene />;
      case "el-alysa-pre-audit":
        return <AlysaPreAuditScene />;
      case "el-alysa-final-inject":
        return <AlysaXmlInjectionFinalScene />;
      case "el-alysa-deliverables":
        return <AlysaDeliverablesScene />;
      case "el-alysa-pdf-mac":
        return <AlysaMacPdfReviewScene />;
      case "el-alysa-process-library":
        return <AlysaProcessLibraryScene />;
      case "el-xml-injected-dark":
        return <CetXmlInjectedDarkScene />;
      case "el-xml-tour":
        return <CetXmlTourScene />;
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
      case "el-copilot-philosophy":
        return <CopilotPhilosophyScene />;
      case "el-servex-auto-pipeline":
        return <ServexAutoPipelineScene />;
      case "el-servex-pricebook-reconciler":
        return <ServexPricebookReconcilerScene />;
      case "el-servex-pricebook-upload":
        return <ServexPricebookUploadScene />;
      case "el-servex-pricebook-bridge":
        return <ServexPricebookBridgeScene />;
      case "el-servex-pricebook-audit":
        return <ServexPricebookAuditScene />;
      case "el-servex-pricebook-execute":
        return <ServexPricebookExecuteScene />;
      case "el-servex-pricebook-output":
        return <ServexPricebookOutputScene />;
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
          width: 1920,
          height: 1080,
          position: "relative",
          transform: `scale(${scale})`,
          transformOrigin: "center center",
          overflow: "hidden",
        }}
      >
        {renderSceneContent()}
        <SubtitleOverlay sceneType={scene.type} />
      </div>
    </AbsoluteFill>
  );
};
