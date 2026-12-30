import React from "react";
import { Audio, staticFile } from "remotion";

/**
 * Pista continua maestra de narración (ElevenLabs con prosodia contextual
 * `previous_text` + `next_text`, sin cortes entre escenas).
 */
export const MasterVoiceover: React.FC<{
  volume?: number;
}> = ({ volume = 0.94 }) => {
  return <Audio src={staticFile("audio/master-voiceover.mp3")} volume={volume} />;
};
