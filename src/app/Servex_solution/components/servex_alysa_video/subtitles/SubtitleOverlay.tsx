import React from "react";
import { Audio, Sequence, staticFile } from "remotion";
import type { SceneType } from "../schema";
import { GLYNNE_SUBTITLE_TRACKS } from "./glynneScript";

export const SubtitleOverlay: React.FC<{
  sceneType: SceneType;
  voiceoverVolume?: number;
}> = ({ sceneType, voiceoverVolume = 0.78 }) => {
  const track = GLYNNE_SUBTITLE_TRACKS[sceneType];
  if (!track || track.cues.length === 0) {
    return null;
  }

  return (
    <Sequence from={10}>
      <Audio
        src={staticFile(`voiceover/alysa-${sceneType}.mp3`)}
        volume={voiceoverVolume}
      />
    </Sequence>
  );
};
