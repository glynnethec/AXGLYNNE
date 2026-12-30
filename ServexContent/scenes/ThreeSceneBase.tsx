import React from "react";
import { ThreeCanvas } from "@remotion/three";
import { useCurrentFrame, useVideoConfig } from "remotion";

export interface ThreeSceneBaseProps {
  accentColor?: string;
}

/**
 * Escena base 3D preparada con @remotion/three y @react-three/fiber
 * para futuras composiciones tridimensionales controladas por frame.
 */
export const ThreeSceneBase: React.FC<ThreeSceneBaseProps> = ({
  accentColor = "#38bdf8",
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const rotationY = frame * 0.03;

  return (
    <ThreeCanvas width={width} height={height}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[4, 6, 4]} intensity={1.2} />
      <mesh rotation={[0.4, rotationY, 0]}>
        <boxGeometry args={[1.6, 1.6, 1.6]} />
        <meshStandardMaterial color={accentColor} metalness={0.3} roughness={0.4} />
      </mesh>
    </ThreeCanvas>
  );
};

