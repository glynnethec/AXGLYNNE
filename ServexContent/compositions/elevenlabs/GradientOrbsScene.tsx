import React, { useMemo } from "react";
import {
  AbsoluteFill,
  interpolate,
  random,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { LIGHT_BG } from "./shared";

const NUM_LAT = 8;
const NUM_LON = 16;

function projectPoint(
  x: number,
  y: number,
  z: number,
  cx: number,
  cy: number,
  radius: number,
  rotX: number,
  rotY: number,
  rotZ: number
) {
  const cosX = Math.cos(rotX);
  const sinX = Math.sin(rotX);
  const y1 = y * cosX - z * sinX;
  const z1 = y * sinX + z * cosX;

  const cosY = Math.cos(rotY);
  const sinY = Math.sin(rotY);
  const x2 = x * cosY + z1 * sinY;
  const z2 = -x * sinY + z1 * cosY;

  const cosZ = Math.cos(rotZ);
  const sinZ = Math.sin(rotZ);
  const x3 = x2 * cosZ - y1 * sinZ;
  const y3 = x2 * sinZ + y1 * cosZ;

  const perspective = 4.0;
  const scale = perspective / (perspective + z2);

  return {
    x: cx + x3 * radius * scale,
    y: cy + y3 * radius * scale,
    z: z2,
  };
}

export const GradientOrbsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const time = frame / fps;
  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 140 },
  });

  // Subtle breathing scale + rotation matching VoiceOrb.tsx in AX_voice
  const speechPulse =
    1 + 0.018 * Math.sin(time * 5.2) + 0.01 * Math.cos(time * 8.4);
  const orbScale = (0.86 + enterSpring * 0.14) * speechPulse;

  const cx = 360;
  const cy = 360;
  const radius = 260;
  const rotX = (-20 * Math.PI) / 180;
  const rotY = (35 * Math.PI) / 180 + time * 0.45;
  const rotZ = Math.PI / 2;

  // Deterministic geodesic wireframe + active cells
  const { latPaths, lonPaths, activeCells } = useMemo(() => {
    const lats: string[] = [];
    const lons: string[] = [];

    // Latitude lines
    for (let j = 1; j < NUM_LAT; j++) {
      const phi = (j * Math.PI) / NUM_LAT - Math.PI / 2;
      let d = "";
      let penUp = true;
      const steps = 64;
      for (let k = 0; k <= steps; k++) {
        const th = (k * Math.PI * 2) / steps;
        const p = projectPoint(
          Math.cos(phi) * Math.cos(th),
          Math.sin(phi),
          Math.cos(phi) * Math.sin(th),
          cx,
          cy,
          radius,
          rotX,
          rotY,
          rotZ
        );
        if (p.z < -0.05) {
          penUp = true;
          continue;
        }
        d += `${penUp ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)} `;
        penUp = false;
      }
      if (d) lats.push(d);
    }

    // Longitude lines
    for (let i = 0; i < NUM_LON; i++) {
      const th = (i * Math.PI * 2) / NUM_LON;
      let d = "";
      let penUp = true;
      const steps = 48;
      for (let k = 0; k <= steps; k++) {
        const phi = (k * Math.PI) / steps - Math.PI / 2;
        const p = projectPoint(
          Math.cos(phi) * Math.cos(th),
          Math.sin(phi),
          Math.cos(phi) * Math.sin(th),
          cx,
          cy,
          radius,
          rotX,
          rotY,
          rotZ
        );
        if (p.z < -0.05) {
          penUp = true;
          continue;
        }
        d += `${penUp ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)} `;
        penUp = false;
      }
      if (d) lons.push(d);
    }

    // Deterministic active cells fading in and out like VoiceOrb speaking state
    const cells: { d: string; opacity: number }[] = [];
    const windowFrames = 26;
    const bucket = Math.floor(frame / 4);

    for (let b = Math.max(0, bucket - 8); b <= bucket; b++) {
      const age = frame - b * 4;
      if (age < 0 || age >= windowFrames) continue;
      const life = 1 - age / windowFrames;
      const j = 1 + Math.floor(random(`cell-j-${b}`) * (NUM_LAT - 2));
      const i = Math.floor(random(`cell-i-${b}`) * NUM_LON);

      const phiStart = (j * Math.PI) / NUM_LAT - Math.PI / 2;
      const phiEnd = ((j + 1) * Math.PI) / NUM_LAT - Math.PI / 2;
      const thetaStart = (i * Math.PI * 2) / NUM_LON;
      const thetaEnd = ((i + 1) * Math.PI * 2) / NUM_LON;

      const centerP = projectPoint(
        Math.cos((phiStart + phiEnd) / 2) * Math.cos((thetaStart + thetaEnd) / 2),
        Math.sin((phiStart + phiEnd) / 2),
        Math.cos((phiStart + phiEnd) / 2) * Math.sin((thetaStart + thetaEnd) / 2),
        cx,
        cy,
        radius,
        rotX,
        rotY,
        rotZ
      );

      if (centerP.z < -0.05) continue;

      const pts: string[] = [];
      const cellRes = 5;
      let visible = true;

      for (let k = 0; k <= cellRes; k++) {
        const th = thetaStart + (thetaEnd - thetaStart) * (k / cellRes);
        const p = projectPoint(
          Math.cos(phiStart) * Math.cos(th),
          Math.sin(phiStart),
          Math.cos(phiStart) * Math.sin(th),
          cx,
          cy,
          radius,
          rotX,
          rotY,
          rotZ
        );
        if (p.z < -0.1) visible = false;
        pts.push(`${p.x.toFixed(1)},${p.y.toFixed(1)}`);
      }
      for (let k = 0; k <= cellRes; k++) {
        const ph = phiStart + (phiEnd - phiStart) * (k / cellRes);
        const p = projectPoint(
          Math.cos(ph) * Math.cos(thetaEnd),
          Math.sin(ph),
          Math.cos(ph) * Math.sin(thetaEnd),
          cx,
          cy,
          radius,
          rotX,
          rotY,
          rotZ
        );
        pts.push(`${p.x.toFixed(1)},${p.y.toFixed(1)}`);
      }
      for (let k = 0; k <= cellRes; k++) {
        const th = thetaEnd - (thetaEnd - thetaStart) * (k / cellRes);
        const p = projectPoint(
          Math.cos(phiEnd) * Math.cos(th),
          Math.sin(phiEnd),
          Math.cos(phiEnd) * Math.sin(th),
          cx,
          cy,
          radius,
          rotX,
          rotY,
          rotZ
        );
        pts.push(`${p.x.toFixed(1)},${p.y.toFixed(1)}`);
      }
      for (let k = 0; k <= cellRes; k++) {
        const ph = phiEnd - (phiEnd - phiStart) * (k / cellRes);
        const p = projectPoint(
          Math.cos(ph) * Math.cos(thetaStart),
          Math.sin(ph),
          Math.cos(ph) * Math.sin(thetaStart),
          cx,
          cy,
          radius,
          rotX,
          rotY,
          rotZ
        );
        pts.push(`${p.x.toFixed(1)},${p.y.toFixed(1)}`);
      }

      if (visible && pts.length > 0) {
        cells.push({
          d: `M${pts[0]} L${pts.slice(1).join(" L")} Z`,
          opacity: Math.sin(life * Math.PI) * 0.42,
        });
      }
    }

    return { latPaths: lats, lonPaths: lons, activeCells: cells };
  }, [frame, rotX, rotY, rotZ]);

  const opacity = interpolate(frame, [0, 14, 108, 128], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exitProgress = interpolate(frame, [106, 130], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exitScale = 1 - exitProgress * 0.16;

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
          position: "relative",
          width: 720,
          height: 720,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          opacity,
          transform: `scale(${orbScale * exitScale})`,
          filter: exitProgress > 0 ? `blur(${exitProgress * 10}px)` : "none",
        }}
      >
        <svg
          width="720"
          height="720"
          viewBox="0 0 720 720"
          style={{
            filter: "drop-shadow(0 36px 80px rgba(0, 0, 0, 0.25))",
          }}
        >
          {/* Base Black Sphere */}
          <circle
            cx={cx}
            cy={cy}
            r={radius}
            fill="#000000"
            stroke="rgba(255, 255, 255, 0.14)"
            strokeWidth="1.5"
          />

          {/* Glowing Active Geodesic Cells */}
          {activeCells.map((cell, idx) => (
            <path
              key={idx}
              d={cell.d}
              fill={`rgba(240, 240, 255, ${cell.opacity.toFixed(3)})`}
            />
          ))}

          {/* Latitude & Longitude Wireframe Lines */}
          {latPaths.map((d, idx) => (
            <path
              key={`lat-${idx}`}
              d={d}
              fill="none"
              stroke="rgba(255, 255, 255, 0.2)"
              strokeWidth="1.2"
            />
          ))}
          {lonPaths.map((d, idx) => (
            <path
              key={`lon-${idx}`}
              d={d}
              fill="none"
              stroke="rgba(255, 255, 255, 0.2)"
              strokeWidth="1.2"
            />
          ))}
        </svg>
      </div>
    </AbsoluteFill>
  );
};
