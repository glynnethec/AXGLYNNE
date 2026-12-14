import React, { useMemo } from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { AxGlynneBrandScene } from "./AxGlynneBrandScene";

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface Projected {
  x: number;
  y: number;
  z: number;
}

interface TowerSpec {
  id: string;
  x0: number;
  x1: number;
  z0: number;
  z1: number;
  height: number;
  floors: number;
  delay: number;
  mullionsFront: number;
  mullionsSide: number;
  beltFloors?: number[];
  hasCornerFins?: boolean;
  parapetFins?: boolean;
  hasCore?: boolean;
  hasCrown?: boolean;
  denseAtrium?: boolean;
}

const TOWERS: TowerSpec[] = [
  {
    id: "left-wing",
    x0: -52,
    x1: -16,
    z0: -12,
    z1: 24,
    height: 76,
    floors: 10,
    delay: 20,
    mullionsFront: 7,
    mullionsSide: 6,
    beltFloors: [4],
    hasCornerFins: true,
  },
  {
    id: "right-outer-wing",
    x0: 36,
    x1: 60,
    z0: 4,
    z1: 32,
    height: 84,
    floors: 11,
    delay: 32,
    mullionsFront: 5,
    mullionsSide: 5,
    beltFloors: [5],
  },
  {
    id: "right-mid-tower",
    x0: 15,
    x1: 39,
    z0: -18,
    z1: 14,
    height: 114,
    floors: 15,
    delay: 26,
    mullionsFront: 6,
    mullionsSide: 6,
    beltFloors: [6, 12],
    parapetFins: true,
    hasCornerFins: true,
  },
  {
    id: "central-tower",
    x0: -16,
    x1: 16,
    z0: -16,
    z1: 16,
    height: 164,
    floors: 18,
    delay: 14,
    mullionsFront: 7,
    mullionsSide: 7,
    beltFloors: [5, 11, 16],
    hasCore: true,
    hasCrown: true,
    hasCornerFins: true,
  },
  {
    id: "front-atrium",
    x0: -14,
    x1: 14,
    z0: -38,
    z1: -18,
    height: 54,
    floors: 12,
    delay: 38,
    mullionsFront: 12,
    mullionsSide: 7,
    beltFloors: [0, 11],
    denseAtrium: true,
  },
];

const r2 = (n: number) => Math.round(n * 100) / 100;
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

/** Builds a smooth rounded-corner SVG path from 2D projected polygon vertices */
function smoothRoundedPoly(pts: Projected[], radius = 7): string {
  const n = pts.length;
  if (n < 3) return "";
  let d = "";
  for (let i = 0; i < n; i++) {
    const prev = pts[(i - 1 + n) % n];
    const curr = pts[i];
    const next = pts[(i + 1) % n];

    const v1x = prev.x - curr.x;
    const v1y = prev.y - curr.y;
    const len1 = Math.hypot(v1x, v1y) || 1;

    const v2x = next.x - curr.x;
    const v2y = next.y - curr.y;
    const len2 = Math.hypot(v2x, v2y) || 1;

    const r = Math.min(radius, len1 * 0.35, len2 * 0.35);
    const pStartX = r2(curr.x + (v1x / len1) * r);
    const pStartY = r2(curr.y + (v1y / len1) * r);
    const pEndX = r2(curr.x + (v2x / len2) * r);
    const pEndY = r2(curr.y + (v2y / len2) * r);

    if (i === 0) {
      d += `M${pStartX},${pStartY}`;
    } else {
      d += `L${pStartX},${pStartY}`;
    }
    d += `Q${r2(curr.x)},${r2(curr.y)} ${pEndX},${pEndY}`;
  }
  return d + "Z";
}

export const TerrainBuildingScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames, width, height } = useVideoConfig();
  const isVertical = height > width;

  const safeDuration = Math.max(60, durationInFrames);
  const f = (frame / safeDuration) * 340;

  const sceneOpacity = interpolate(f, [0, 12, 326, 340], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const yawDeg = interpolate(f, [0, 340], [-39, -31.5], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pitchDeg = interpolate(f, [0, 340], [16.0, 18.8], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const project = useMemo(() => {
    const yaw = (yawDeg * Math.PI) / 180;
    const pitch = (pitchDeg * Math.PI) / 180;
    const cy = Math.cos(yaw);
    const sy = Math.sin(yaw);
    const cp = Math.cos(pitch);
    const sp = Math.sin(pitch);

    const camY = 10;
    const camZ = -152;
    const fov = isVertical ? 840 : 980;
    const cxScreen = isVertical ? 450 : 960;
    const cyScreen = isVertical ? 1050 : 820;

    return (pt: Vec3): Projected | null => {
      const rx = pt.x * cy - pt.z * sy;
      const rz1 = pt.x * sy + pt.z * cy;

      const dy = pt.y - camY;
      const dz = rz1 - camZ;

      const ry = dy * cp - dz * sp;
      const rz = dy * sp + dz * cp;

      if (rz <= 8) return null;
      const scale = fov / rz;
      return {
        x: r2(cxScreen + rx * scale),
        y: r2(cyScreen - ry * scale),
        z: rz,
      };
    };
  }, [yawDeg, pitchDeg, isVertical]);

  const sp = (delayFrames: number, damping = 20, stiffness = 115) =>
    spring({
      frame: Math.max(0, frame - (delayFrames / 340) * safeDuration),
      fps,
      config: { damping, stiffness, mass: 0.88 },
    });

  const seg = (a: Vec3, b: Vec3): { d: string; avgZ: number } | null => {
    const pa = project(a);
    const pb = project(b);
    if (!pa || !pb) return null;
    return {
      d: `M${pa.x},${pa.y}L${pb.x},${pb.y}`,
      avgZ: (pa.z + pb.z) / 2,
    };
  };

  const quad = (pts: Vec3[], cornerRadius = 6): string | null => {
    const projected = pts.map(project);
    if (projected.some((p) => p === null)) return null;
    return smoothRoundedPoly(projected as Projected[], cornerRadius);
  };

  const depthOpacity = (avgZ: number, base = 1) =>
    clamp(base * interpolate(avgZ, [95, 235], [1, 0.3]), 0.16, 1);

  const sortedTowers = useMemo(() => {
    return [...TOWERS].sort((a, b) => {
      const pa = project({
        x: (a.x0 + a.x1) / 2,
        y: 0,
        z: (a.z0 + a.z1) / 2,
      });
      const pb = project({
        x: (b.x0 + b.x1) / 2,
        y: 0,
        z: (b.z0 + b.z1) / 2,
      });
      return (pb?.z ?? 0) - (pa?.z ?? 0);
    });
  }, [project]);

  const gridProgress = sp(0, 22, 100);
  const gridLines = useMemo(() => {
    const lines: { d: string; major: boolean; avgZ: number }[] = [];
    const extent = 135;
    const step = 15;

    for (let x = -extent; x <= extent; x += step) {
      const s = seg({ x, y: 0, z: -extent }, { x, y: 0, z: extent });
      if (s) lines.push({ ...s, major: x % 30 === 0 });
    }
    for (let z = -extent; z <= extent; z += step) {
      const s = seg({ x: -extent, y: 0, z }, { x: extent, y: 0, z });
      if (s) lines.push({ ...s, major: z % 30 === 0 });
    }
    return lines;
  }, [project]);

  const crownP = sp(124, 18, 115);
  const spireP = sp(140, 18, 115);
  const datumP = sp(88, 22, 110);

  // Phase 5 (f = 220..340, 4s): Shift building to right half (or down in vertical) + operators walk to the door
  const shiftRightSp = sp(220, 20, 90);
  const buildingShiftX = isVertical ? 0 : interpolate(shiftRightSp, [0, 1], [0, 320]);
  const buildingShiftY = isVertical ? interpolate(shiftRightSp, [0, 1], [0, 170]) : 0;
  const buildingScale = interpolate(shiftRightSp, [0, 1], isVertical ? [1, 0.88] : [1, 0.92]);
  const doorOpenP = sp(232, 18, 110);
  const walkPhase = clamp((f - 236) / 96, 0, 1);

  const phaseLabel =
    f < 32
      ? "01 · EMPTY LOT"
      : f < 80
        ? "02 · SOLID FOUNDATION"
        : f < 140
          ? "03 · BUILDING COMPLETE"
          : f < 220
            ? "04 · SPACE READY"
            : "05 · ONLY THEN THE TEAM ENTERS";

  const datumLevels = [
    { y: 0, label: "+0.0m" },
    { y: 54, label: "+54m" },
    { y: 114, label: "+114m" },
    { y: 164, label: "+164m" },
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#FFFFFF",
        overflow: "hidden",
        opacity: sceneOpacity,
      }}
    >
      {/* Escena AXGLYNNE detrás del edificio en la parte inferior (90vw, trazo fino vectorial) */}
      <AbsoluteFill
        style={{
          opacity: interpolate(shiftRightSp, [0, 1], [0.34, 0.14]),
          pointerEvents: "none",
        }}
      >
        <AxGlynneBrandScene outlineOnly position="bottom" />
      </AbsoluteFill>

      <svg
        viewBox={isVertical ? "0 0 900 1600" : "0 0 1920 1080"}
        style={{
          width: "100%",
          height: "100%",
          position: "relative",
          display: "block",
          transform: `translate(${buildingShiftX}px, ${buildingShiftY}px) scale(${buildingScale})`,
          transformOrigin: "center center",
        }}
      >
        {/* Subtle CAD Viewport Registration Crosshairs */}
        <g stroke="#D4D4D8" strokeWidth={1} opacity={0.85}>
          {(isVertical
            ? [
                [48, 56],
                [852, 56],
                [48, 1544],
                [852, 1544],
              ]
            : [
                [64, 56],
                [1856, 56],
                [64, 1024],
                [1856, 1024],
              ]
          ).map(([cx, cy], idx) => (
            <g key={`reg-${idx}`}>
              <line x1={cx - 10} y1={cy} x2={cx + 10} y2={cy} />
              <line x1={cx} y1={cy - 10} x2={cx} y2={cy + 10} />
            </g>
          ))}
        </g>

        {/* Centered Ground Technical Grid (pure neutral lines) */}
        <g opacity={clamp(gridProgress * 1.15, 0, 1)}>
          {gridLines.map((l, idx) => (
            <path
              key={`grid-${idx}`}
              d={l.d}
              fill="none"
              stroke={l.major ? "#D4D4D8" : "#E4E4E7"}
              strokeWidth={l.major ? 0.9 : 0.55}
              strokeLinecap="round"
              opacity={depthOpacity(l.avgZ, 0.7)}
            />
          ))}
        </g>

        {/* Towers in Painter's Order with soft rounded corners */}
        {sortedTowers.map((t) => {
          const colRise = sp(t.delay, 18, 108);
          const currentH = t.height * colRise;
          const corners: [number, number][] = [
            [t.x0, t.z0],
            [t.x1, t.z0],
            [t.x1, t.z1],
            [t.x0, t.z1],
          ];

          const isDense = Boolean(t.denseAtrium);
          const floorInterval = 3.2;

          return (
            <g key={t.id}>
              {/* Internal Structural Core Shaft */}
              {t.hasCore &&
                currentH > 4 &&
                (() => {
                  const inset = 6.2;
                  const coreCorners: [number, number][] = [
                    [t.x0 + inset, t.z0 + inset],
                    [t.x1 - inset, t.z0 + inset],
                    [t.x1 - inset, t.z1 - inset],
                    [t.x0 + inset, t.z1 - inset],
                  ];
                  return (
                    <g opacity={0.42}>
                      {coreCorners.map(([cx, cz], idx) => {
                        const s = seg(
                          { x: cx, y: 0, z: cz },
                          { x: cx, y: currentH * 0.96, z: cz }
                        );
                        return s ? (
                          <path
                            key={`${t.id}-core-${idx}`}
                            d={s.d}
                            fill="none"
                            stroke="#A1A1AA"
                            strokeWidth={0.85}
                            strokeDasharray="4 3"
                            strokeLinecap="round"
                          />
                        ) : null;
                      })}
                    </g>
                  );
                })()}

              {/* Ground Footprint (rounded loop) + Anchor Dots */}
              {gridProgress > 0.2 &&
                (() => {
                  const baseLoop = quad(
                    corners.map(([cx, cz]) => ({ x: cx, y: 0, z: cz })),
                    7
                  );
                  const op = clamp((gridProgress - 0.2) * 1.5, 0, 1);
                  return (
                    <g opacity={op}>
                      {baseLoop && (
                        <path
                          d={baseLoop}
                          fill="none"
                          stroke="#71717A"
                          strokeWidth={1.3}
                          strokeLinejoin="round"
                        />
                      )}
                      {corners.map(([cx, cz], idx) => {
                        const pt = project({ x: cx, y: 0, z: cz });
                        return pt ? (
                          <circle
                            key={`${t.id}-dot-${idx}`}
                            cx={pt.x}
                            cy={pt.y}
                            r={2.1}
                            fill="#71717A"
                            opacity={0.75}
                          />
                        ) : null;
                      })}
                    </g>
                  );
                })()}

              {/* Solid Mechanical / Transfer Belt Spandrel Bands */}
              {t.beltFloors?.map((bf) => {
                const y0 = (bf / t.floors) * t.height;
                const y1 = ((bf + 1) / t.floors) * t.height;
                if (y1 > currentH + 0.5) return null;
                const bp = sp(t.delay + 12 + bf * floorInterval, 20, 125);
                if (bp < 0.1) return null;

                const fQuad = quad(
                  [
                    { x: t.x0, y: y0, z: t.z0 },
                    { x: t.x1, y: y0, z: t.z0 },
                    { x: t.x1, y: y1, z: t.z0 },
                    { x: t.x0, y: y1, z: t.z0 },
                  ],
                  4
                );
                const rQuad = quad(
                  [
                    { x: t.x1, y: y0, z: t.z0 },
                    { x: t.x1, y: y0, z: t.z1 },
                    { x: t.x1, y: y1, z: t.z1 },
                    { x: t.x1, y: y1, z: t.z0 },
                  ],
                  4
                );
                const bx1 = seg(
                  { x: t.x0, y: y0, z: t.z0 },
                  { x: t.x1, y: y1, z: t.z0 }
                );
                const bx2 = seg(
                  { x: t.x1, y: y0, z: t.z0 },
                  { x: t.x0, y: y1, z: t.z0 }
                );
                const rx1 = seg(
                  { x: t.x1, y: y0, z: t.z0 },
                  { x: t.x1, y: y1, z: t.z1 }
                );
                const rx2 = seg(
                  { x: t.x1, y: y0, z: t.z1 },
                  { x: t.x1, y: y1, z: t.z0 }
                );

                return (
                  <g
                    key={`${t.id}-belt-${bf}`}
                    opacity={clamp(bp * 1.2, 0, 1)}
                  >
                    {fQuad && (
                      <path
                        d={fQuad}
                        fill="none"
                        stroke="#52525B"
                        strokeWidth={1.15}
                        strokeLinejoin="round"
                      />
                    )}
                    {rQuad && (
                      <path
                        d={rQuad}
                        fill="none"
                        stroke="#71717A"
                        strokeWidth={1.15}
                        strokeLinejoin="round"
                      />
                    )}
                    {bx1 && (
                      <path
                        d={bx1.d}
                        fill="none"
                        stroke="#A1A1AA"
                        strokeWidth={0.65}
                        strokeLinecap="round"
                      />
                    )}
                    {bx2 && (
                      <path
                        d={bx2.d}
                        fill="none"
                        stroke="#A1A1AA"
                        strokeWidth={0.65}
                        strokeLinecap="round"
                      />
                    )}
                    {rx1 && (
                      <path
                        d={rx1.d}
                        fill="none"
                        stroke="#A1A1AA"
                        strokeWidth={0.65}
                        strokeLinecap="round"
                      />
                    )}
                    {rx2 && (
                      <path
                        d={rx2.d}
                        fill="none"
                        stroke="#A1A1AA"
                        strokeWidth={0.65}
                        strokeLinecap="round"
                      />
                    )}
                  </g>
                );
              })}

              {/* 4 Corner Structural Columns (slightly inset from rounded slab tips) */}
              {currentH > 0.5 &&
                corners.map(([cx, cz], idx) => {
                  const isFrontMost = idx === 1;
                  const isFrontSide = idx === 0 || idx === 2;
                  const s = seg(
                    { x: cx, y: 0, z: cz },
                    { x: cx, y: currentH - 0.8, z: cz }
                  );
                  const sFlange =
                    t.hasCornerFins && (isFrontMost || isFrontSide)
                      ? seg(
                          { x: cx - 0.9, y: 0, z: cz - 0.9 },
                          { x: cx - 0.9, y: currentH - 0.8, z: cz - 0.9 }
                        )
                      : null;
                  return (
                    <g key={`${t.id}-col-${idx}`}>
                      {s && (
                        <path
                          d={s.d}
                          fill="none"
                          stroke={isFrontMost || isFrontSide ? "#52525B" : "#A1A1AA"}
                          strokeWidth={
                            isFrontMost ? 2.1 : isFrontSide ? 1.5 : 0.7
                          }
                          strokeLinecap="round"
                          opacity={depthOpacity(
                            s.avgZ,
                            isFrontMost || isFrontSide ? 0.9 : 0.5
                          )}
                        />
                      )}
                      {sFlange && (
                        <path
                          d={sFlange.d}
                          fill="none"
                          stroke="#A1A1AA"
                          strokeWidth={0.55}
                          strokeLinecap="round"
                          opacity={depthOpacity(sFlange.avgZ, 0.65)}
                        />
                      )}
                    </g>
                  );
                })}

              {/* Horizontal Floor Slabs with smooth rounded corners */}
              {Array.from({ length: t.floors }).map((_, fi) => {
                const floorY = ((fi + 1) / t.floors) * t.height;
                if (floorY > currentH + 0.5) return null;

                const floorDelay = t.delay + 12 + fi * floorInterval;
                const fp = sp(floorDelay, 20, 130);
                if (fp < 0.05) return null;

                const isTop = fi === t.floors - 1;
                const isActiveFloor = fp > 0.1 && fp < 0.92;
                const isBelt = t.beltFloors?.includes(fi);

                const loopD = quad(
                  corners.map(([cx, cz]) => ({ x: cx, y: floorY, z: cz })),
                  isTop ? 9 : 6
                );
                if (!loopD) return null;

                return (
                  <path
                    key={`${t.id}-fl-${fi}`}
                    d={loopD}
                    fill="none"
                    stroke={
                      isActiveFloor || isTop || isBelt
                        ? "#52525B"
                        : isDense
                          ? "#71717A"
                          : "#A1A1AA"
                    }
                    strokeWidth={
                      isActiveFloor
                        ? 1.7
                        : isTop
                          ? 1.85
                          : isBelt
                            ? 1.4
                            : isDense
                              ? 0.95
                              : 0.72
                    }
                    strokeLinejoin="round"
                    opacity={
                      clamp(fp * 1.25, 0, 1) *
                      (isActiveFloor || isTop ? 0.9 : 0.68)
                    }
                  />
                );
              })}

              {/* Fine Curtain-Wall Vertical Mullions */}
              {Array.from({ length: t.mullionsFront }).map((_, mi) => {
                const u = (mi + 1) / (t.mullionsFront + 1);
                const mx = t.x0 + (t.x1 - t.x0) * u;
                const mulP = sp(t.delay + 38 + mi * 1.8, 20, 120);
                if (mulP < 0.04) return null;
                const mh = t.height * mulP;
                const sFront = seg(
                  { x: mx, y: 0, z: t.z0 },
                  { x: mx, y: mh, z: t.z0 }
                );
                const sBack = isDense
                  ? seg({ x: mx, y: 0, z: t.z1 }, { x: mx, y: mh, z: t.z1 })
                  : null;
                return (
                  <g key={`${t.id}-mf-${mi}`}>
                    {sFront && (
                      <path
                        d={sFront.d}
                        fill="none"
                        stroke={isDense ? "#71717A" : "#A1A1AA"}
                        strokeWidth={isDense ? 0.9 : 0.55}
                        strokeLinecap="round"
                        opacity={depthOpacity(
                          sFront.avgZ,
                          isDense ? 0.82 : 0.62
                        )}
                      />
                    )}
                    {sBack && (
                      <path
                        d={sBack.d}
                        fill="none"
                        stroke="#D4D4D8"
                        strokeWidth={0.55}
                        strokeLinecap="round"
                        opacity={depthOpacity(sBack.avgZ, 0.45)}
                      />
                    )}
                  </g>
                );
              })}

              {Array.from({ length: t.mullionsSide }).map((_, mi) => {
                const u = (mi + 1) / (t.mullionsSide + 1);
                const mz = t.z0 + (t.z1 - t.z0) * u;
                const mulP = sp(t.delay + 44 + mi * 1.8, 20, 120);
                if (mulP < 0.04) return null;
                const mh = t.height * mulP;
                const sSide = seg(
                  { x: t.x1, y: 0, z: mz },
                  { x: t.x1, y: mh, z: mz }
                );
                return sSide ? (
                  <path
                    key={`${t.id}-ms-${mi}`}
                    d={sSide.d}
                    fill="none"
                    stroke={isDense ? "#71717A" : "#A1A1AA"}
                    strokeWidth={isDense ? 0.8 : 0.55}
                    strokeLinecap="round"
                    opacity={depthOpacity(sSide.avgZ, 0.58)}
                  />
                ) : null;
              })}

              {/* Rooftop Parapet Fins */}
              {t.parapetFins &&
                colRise > 0.85 &&
                Array.from({ length: 6 }).map((_, pi) => {
                  const u = (pi + 1) / 7;
                  const fx = t.x0 + (t.x1 - t.x0) * u;
                  const finP = sp(t.delay + 62 + pi * 2.5, 20, 120);
                  const s = seg(
                    { x: fx, y: t.height, z: t.z0 },
                    { x: fx, y: t.height + 6.5 * finP, z: t.z0 }
                  );
                  return s ? (
                    <path
                      key={`${t.id}-fin-${pi}`}
                      d={s.d}
                      fill="none"
                      stroke="#71717A"
                      strokeWidth={0.95}
                      strokeLinecap="round"
                      opacity={depthOpacity(s.avgZ, 0.8)}
                    />
                  ) : null;
                })}

              {/* Stepped Mechanical Crown on Central Tower (rounded) */}
              {t.hasCrown &&
                crownP > 0.05 &&
                (() => {
                  const inset = 4.2;
                  const cH = t.height + 12 * crownP;
                  const cCorners: [number, number][] = [
                    [t.x0 + inset, t.z0 + inset],
                    [t.x1 - inset, t.z0 + inset],
                    [t.x1 - inset, t.z1 - inset],
                    [t.x0 + inset, t.z1 - inset],
                  ];
                  const cFront = quad(
                    [
                      { x: cCorners[0][0], y: t.height, z: cCorners[0][1] },
                      { x: cCorners[1][0], y: t.height, z: cCorners[1][1] },
                      { x: cCorners[1][0], y: cH, z: cCorners[1][1] },
                      { x: cCorners[0][0], y: cH, z: cCorners[0][1] },
                    ],
                    6
                  );
                  const cRight = quad(
                    [
                      { x: cCorners[1][0], y: t.height, z: cCorners[1][1] },
                      { x: cCorners[2][0], y: t.height, z: cCorners[2][1] },
                      { x: cCorners[2][0], y: cH, z: cCorners[2][1] },
                      { x: cCorners[1][0], y: cH, z: cCorners[1][1] },
                    ],
                    6
                  );
                  const cTop = quad(
                    cCorners.map(([cx, cz]) => ({ x: cx, y: cH, z: cz })),
                    7
                  );
                  return (
                    <g opacity={clamp(crownP * 1.4, 0, 1)}>
                      {cFront && (
                        <path
                          d={cFront}
                          fill="none"
                          stroke="#52525B"
                          strokeWidth={1.2}
                          strokeLinejoin="round"
                        />
                      )}
                      {cRight && (
                        <path
                          d={cRight}
                          fill="none"
                          stroke="#71717A"
                          strokeWidth={1.2}
                          strokeLinejoin="round"
                        />
                      )}
                      {cTop && (
                        <path
                          d={cTop}
                          fill="none"
                          stroke="#52525B"
                          strokeWidth={1.35}
                          strokeLinejoin="round"
                        />
                      )}
                    </g>
                  );
                })()}
            </g>
          );
        })}

        {/* Tall Centered Twin Spire + Beacon Dot */}
        {spireP > 0.02 &&
          (() => {
            const spireBase = 176;
            const spireTop = spireBase + 34 * spireP;
            const sMain = seg(
              { x: 0, y: spireBase, z: 0 },
              { x: 0, y: spireTop, z: 0 }
            );
            const sSub = seg(
              { x: -1.8, y: spireBase, z: 0 },
              { x: -1.8, y: spireBase + 20 * spireP, z: 0 }
            );
            const tipPt = project({ x: 0, y: spireTop, z: 0 });
            return (
              <g>
                {sMain && (
                  <path
                    d={sMain.d}
                    fill="none"
                    stroke="#52525B"
                    strokeWidth={1.65}
                    strokeLinecap="round"
                  />
                )}
                {sSub && (
                  <path
                    d={sSub.d}
                    fill="none"
                    stroke="#A1A1AA"
                    strokeWidth={0.85}
                    strokeLinecap="round"
                  />
                )}
                {tipPt && spireP > 0.85 && (
                  <circle cx={tipPt.x} cy={tipPt.y} r={2.6} fill="#52525B" />
                )}
              </g>
            );
          })()}

        {/* Subtle Architectural Elevation Datum Line */}
        {datumP > 0.05 &&
          (() => {
            const dx = 66;
            const dz = 14;
            const topY = 164 * datumP;
            const line = seg({ x: dx, y: 0, z: dz }, { x: dx, y: topY, z: dz });
            return (
              <g opacity={clamp(datumP * 1.2, 0, 0.78)}>
                {line && (
                  <path
                    d={line.d}
                    fill="none"
                    stroke="#A1A1AA"
                    strokeWidth={0.85}
                    strokeDasharray="2 3"
                    strokeLinecap="round"
                  />
                )}
                {datumLevels.map((lv) => {
                  if (lv.y > topY + 2) return null;
                  const p0 = project({ x: dx - 2.5, y: lv.y, z: dz });
                  const p1 = project({ x: dx + 2.5, y: lv.y, z: dz });
                  if (!p0 || !p1) return null;
                  return (
                    <g key={`datum-${lv.y}`}>
                      <line
                        x1={p0.x}
                        y1={p0.y}
                        x2={p1.x}
                        y2={p1.y}
                        stroke="#52525B"
                        strokeWidth={1.0}
                        strokeLinecap="round"
                      />
                      <text
                        x={p1.x + 8}
                        y={p1.y + 4}
                        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                        fontSize={12}
                        fill="#52525B"
                        letterSpacing="0.06em"
                      >
                        {lv.label}
                      </text>
                    </g>
                  );
                })}
              </g>
            );
          })()}

        {/* 5. Entrance Door + Operators Walking Toward the Building (f = 220..340, 4s) */}
        {f >= 224 &&
          (() => {
            const doorZ = -38;
            const doorW = 6.5;
            const doorH = 14;
            const slide = doorW * 0.48 * doorOpenP;

            // Door outer frame
            const frameLoop = quad(
              [
                { x: -doorW, y: 0, z: doorZ },
                { x: doorW, y: 0, z: doorZ },
                { x: doorW, y: doorH, z: doorZ },
                { x: -doorW, y: doorH, z: doorZ },
              ],
              2.5
            );
            // Sliding door leaves
            const leftLeaf = seg(
              { x: -slide, y: 0, z: doorZ },
              { x: -slide, y: doorH, z: doorZ }
            );
            const rightLeaf = seg(
              { x: slide, y: 0, z: doorZ },
              { x: slide, y: doorH, z: doorZ }
            );
            // Approach walkway path from left (-95, 0, -52) to door (0, 0, -38)
            const walkLine = seg(
              { x: -95, y: 0, z: -52 },
              { x: 0, y: 0, z: doorZ }
            );

            // 3 staggered walking operators in Technical Line Art
            const walkers = [0, 0.22, 0.44].map((offset, idx) => {
              const t = clamp((walkPhase - offset) / 0.56, 0, 1);
              if (t <= 0.01 || t >= 0.99) return null;

              const wx = interpolate(t, [0, 1], [-92, 0]);
              const wz = interpolate(t, [0, 1], [-52, doorZ]);
              const stride = Math.sin(t * Math.PI * 12 + idx * 1.4);
              const bob = Math.abs(stride) * 0.7;
              const walkerOp =
                clamp(t * 6, 0, 1) * clamp((1 - t) * 5, 0, 1);

              const footL = project({
                x: wx - stride * 2.2,
                y: 0,
                z: wz - stride * 0.6,
              });
              const footR = project({
                x: wx + stride * 2.2,
                y: 0,
                z: wz + stride * 0.6,
              });
              const hip = project({ x: wx, y: 6.2 + bob, z: wz });
              const shoulder = project({ x: wx, y: 11.2 + bob, z: wz });
              const head = project({ x: wx, y: 13.6 + bob, z: wz });
              const handL = project({
                x: wx + stride * 1.8,
                y: 7.4 + bob,
                z: wz + 0.8,
              });
              const handR = project({
                x: wx - stride * 1.8,
                y: 7.4 + bob,
                z: wz - 0.8,
              });

              if (!footL || !footR || !hip || !shoulder || !head || !handL || !handR) {
                return null;
              }

              return (
                <g
                  key={`walker-${idx}`}
                  opacity={walkerOp}
                  stroke="#52525B"
                  strokeWidth={1.65}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                >
                  <circle cx={head.x} cy={head.y} r={3.4} fill="#FFFFFF" />
                  <line x1={hip.x} y1={hip.y} x2={shoulder.x} y2={shoulder.y} />
                  <line x1={hip.x} y1={hip.y} x2={footL.x} y2={footL.y} />
                  <line x1={hip.x} y1={hip.y} x2={footR.x} y2={footR.y} />
                  <line x1={shoulder.x} y1={shoulder.y} x2={handL.x} y2={handL.y} />
                  <line x1={shoulder.x} y1={shoulder.y} x2={handR.x} y2={handR.y} />
                </g>
              );
            });

            return (
              <g opacity={clamp(doorOpenP * 1.5, 0, 1)}>
                {walkLine && (
                  <path
                    d={walkLine.d}
                    fill="none"
                    stroke="#A1A1AA"
                    strokeWidth={1.0}
                    strokeDasharray="4 4"
                  />
                )}
                {frameLoop && (
                  <path
                    d={frameLoop}
                    fill="rgba(255,255,255,0.65)"
                    stroke="#52525B"
                    strokeWidth={1.6}
                    strokeLinejoin="round"
                  />
                )}
                {leftLeaf && (
                  <path
                    d={leftLeaf.d}
                    fill="none"
                    stroke="#71717A"
                    strokeWidth={1.2}
                  />
                )}
                {rightLeaf && (
                  <path
                    d={rightLeaf.d}
                    fill="none"
                    stroke="#71717A"
                    strokeWidth={1.2}
                  />
                )}
                {walkers}
              </g>
            );
          })()}
      </svg>

      {/* Editorial Callout on the Left Half when building shifts right (f >= 232) */}
      {shiftRightSp > 0.15 && (
        <div
          style={{
            position: "absolute",
            left: isVertical ? 48 : 110,
            right: isVertical ? 48 : undefined,
            top: isVertical ? 140 : "50%",
            transform: isVertical
              ? `translateY(${interpolate(shiftRightSp, [0, 1], [24, 0])}px)`
              : `translateY(calc(-50% + ${interpolate(shiftRightSp, [0, 1], [24, 0])}px))`,
            maxWidth: isVertical ? 804 : 520,
            textAlign: isVertical ? "center" : "left",
            opacity: clamp((shiftRightSp - 0.15) * 1.35, 0, 1),
            fontFamily:
              "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
              fontSize: isVertical ? 16 : 12,
              letterSpacing: "0.16em",
              color: "#71717A",
              marginBottom: 8,
            }}
          >
            05 · ONLY THEN THE TEAM ENTERS
          </div>
          <div
            style={{
              fontSize: isVertical ? 46 : 36,
              fontWeight: 700,
              letterSpacing: "-0.025em",
              color: "#18181B",
              lineHeight: 1.12,
            }}
          >
            No plant without specialists, no specialists without a plant.
          </div>
          <div
            style={{
              marginTop: isVertical ? 14 : 12,
              fontSize: isVertical ? 26 : 18,
              color: "#52525B",
              lineHeight: 1.45,
            }}
          >
            Once the facility and equipment are ready, talent steps into every role to run it.
          </div>
        </div>
      )}

      {/* Clean Centered Architectural Phase Pill */}
      <div
        style={{
          position: "absolute",
          bottom: isVertical ? 32 : 36,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: isVertical ? "10px 20px" : "8px 18px",
          borderRadius: 999,
          backgroundColor: "rgba(255, 255, 255, 0.94)",
          border: "1px solid #E4E4E7",
          fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
          fontSize: isVertical ? 15 : 14,
          whiteSpace: "nowrap",
          letterSpacing: "0.16em",
          color: "#27272A",
        }}
      >
        <span
          style={{
            width: 7,
            height: 7,
            borderRadius: "50%",
            backgroundColor: f >= 140 ? "#09090B" : "#A1A1AA",
            display: "inline-block",
          }}
        />
        <span>{phaseLabel}</span>
      </div>
    </AbsoluteFill>
  );
};
