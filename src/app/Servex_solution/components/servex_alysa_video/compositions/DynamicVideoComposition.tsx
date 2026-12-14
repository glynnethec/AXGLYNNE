import React from "react";
import { AbsoluteFill } from "remotion";
import {
  TransitionSeries,
  fade,
  linearTiming,
  slide,
  springTiming,
  wipe,
} from "../transitions";
import { DynamicSceneRenderer } from "../scenes/DynamicSceneRenderer";
import { BackgroundMusic } from "../audio/BackgroundMusic";
import { INITIAL_VIDEO_PROJECT, type VideoProject } from "../schema";

export type DynamicVideoProps = {
  project: VideoProject;
};

export const DYNAMIC_DEFAULT_PROPS: DynamicVideoProps = {
  project: INITIAL_VIDEO_PROJECT,
};

export const DynamicVideoComposition: React.FC<DynamicVideoProps> = ({
  project,
}) => {
  const scenes = project?.scenes ?? INITIAL_VIDEO_PROJECT.scenes;
  const accentColor = project?.accentColor ?? "#38bdf8";
  const secondaryColor = project?.secondaryColor ?? "#818cf8";

  return (
    <AbsoluteFill style={{ backgroundColor: "#FFFFFF" }}>
      <BackgroundMusic
        src="audio/leberch-nature-625666.mp3"
        maxVolume={0.55}
        fadeInFrames={45}
        fadeOutFrames={60}
      />
      <TransitionSeries>
        {scenes.map((scene, index) => {
          const duration = Math.max(15, scene.durationInFrames);
          const transitionDuration = Math.min(
            Math.max(5, scene.transitionDurationInFrames || 15),
            Math.floor(duration / 2)
          );

          return (
            <React.Fragment key={scene.id}>
              {index > 0 && scene.transition === "slide" && (
                <TransitionSeries.Transition
                  presentation={slide({ direction: "from-right" })}
                  timing={springTiming({
                    config: { damping: 200 },
                    durationInFrames: transitionDuration,
                  })}
                />
              )}
              {index > 0 && scene.transition === "wipe" && (
                <TransitionSeries.Transition
                  presentation={wipe({ direction: "from-left" })}
                  timing={linearTiming({ durationInFrames: transitionDuration })}
                />
              )}
              {index > 0 && scene.transition === "fade" && (
                <TransitionSeries.Transition
                  presentation={fade()}
                  timing={linearTiming({ durationInFrames: transitionDuration })}
                />
              )}
              <TransitionSeries.Sequence durationInFrames={duration}>
                <DynamicSceneRenderer
                  scene={scene}
                  projectAccentColor={accentColor}
                />
              </TransitionSeries.Sequence>
            </React.Fragment>
          );
        })}
      </TransitionSeries>
    </AbsoluteFill>
  );
};
