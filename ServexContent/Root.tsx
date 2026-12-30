import React from "react";
import { Composition, type CalculateMetadataFunction } from "remotion";
import {
  DYNAMIC_DEFAULT_PROPS,
  DynamicVideoComposition,
  type DynamicVideoProps,
} from "./compositions/DynamicVideoComposition";
import {
  ELEVENLABS_DURATION_IN_FRAMES,
  ElevenLabsReplicationComposition,
} from "./compositions/elevenlabs/ElevenLabsReplicationComposition";
import {
  DEFAULT_FPS,
  DEFAULT_RESOLUTION,
  resolveVideoDimensions,
} from "./config";
import {
  INITIAL_VIDEO_PROJECT,
  calculateProjectDurationInFrames,
} from "./schema";

const calculateDynamicMetadata: CalculateMetadataFunction<DynamicVideoProps> = ({
  props,
}) => {
  const project = props.project ?? INITIAL_VIDEO_PROJECT;
  const { width, height } = resolveVideoDimensions(
    project.resolution ?? DEFAULT_RESOLUTION
  );

  return {
    width,
    height,
    fps: project.fps ?? DEFAULT_FPS,
    durationInFrames: calculateProjectDurationInFrames(project),
  };
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="DynamicVideo"
        component={DynamicVideoComposition}
        durationInFrames={calculateProjectDurationInFrames(
          INITIAL_VIDEO_PROJECT
        )}
        fps={INITIAL_VIDEO_PROJECT.fps}
        width={1920}
        height={1080}
        defaultProps={DYNAMIC_DEFAULT_PROPS}
        calculateMetadata={calculateDynamicMetadata}
      />
      <Composition
        id="ElevenLabsReplication"
        component={ElevenLabsReplicationComposition}
        durationInFrames={ELEVENLABS_DURATION_IN_FRAMES}
        fps={DEFAULT_FPS}
        width={1920}
        height={1080}
      />
    </>
  );
};
