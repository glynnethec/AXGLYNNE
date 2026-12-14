import React from "react";
import { Audio, Sequence, staticFile } from "remotion";
import type { SceneType } from "../schema";

const SCENES_WITH_V2_AUDIO = new Set<SceneType>([
  "el-intro",
  "el-platform-showcase",
  "el-model-power-limits",
  "el-benchmark-bars",
  "el-imagine-premise",
  "el-hairline-map-1",
  "el-terrain-building",
  "el-hairline-map-2",
  "el-prompt",
  "el-doks-part-1",
  "el-hairline-industry-revolution",
  "el-doks-part-3",
  "el-outro",
]);

/**
 * Reproduce una sola pista continua de narración ElevenLabs por escena
 * (`v2-${sceneType}.mp3`) sin recortes ni cambios de tono entre frases.
 */
export const SceneVoiceoverAudio: React.FC<{
  sceneType: SceneType;
  volume?: number;
}> = ({ sceneType, volume = 0.96 }) => {
  if (!SCENES_WITH_V2_AUDIO.has(sceneType)) return null;

  return (
    <Sequence from={6}>
      <Audio
        src={staticFile(`voiceover/v2-en-${sceneType}.mp3`)}
        volume={volume}
      />
    </Sequence>
  );
};
