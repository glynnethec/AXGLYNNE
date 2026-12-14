/**
 * Deterministic TypeScript isometric geometry helpers following the
 * @lucasmarkes/hairline engine (Cam 2:1, rounded solids, silhouette + crease,
 * painter's order). Safe for parallel Remotion frame rendering and SSR.
 */

export type Vec2 = [number, number];
export type Vec3 = [number, number, number];

export interface RingSample {
  u: number;
  v: number;
  nu: number;
  nv: number;
}

export interface HairlineCamera {
  az: number;
  k: number;
  S: number;
  ca: number;
  sa: number;
  sk: number;
  ox: number;
  oy: number;
}

export type Projector = (x: number, y: number, z: number) => Vec2;
export type FrontTester = (sample: RingSample) => boolean;

export const clamp = (v: number, a: number, b: number): number =>
  Math.max(a, Math.min(b, v));

export const lerp = (a: number, b: number, t: number): number =>
  a + (b - a) * t;

export const rad = (deg: number): number => (deg * Math.PI) / 180;

export const r2 = (n: number): number => Math.round(n * 100) / 100;

export function Cam(azDeg = 45, k = 0.5, S = 1.6): HairlineCamera {
  const az = rad(azDeg);
  return {
    az,
    k,
    S,
    ca: Math.cos(az),
    sa: Math.sin(az),
    sk: Math.sqrt(Math.max(0, 1 - k * k)),
    ox: 0,
    oy: 0,
  };
}

function rawProj(C: HairlineCamera, x: number, y: number, z: number): Vec2 {
  const rx = x * C.ca - y * C.sa;
  const ry = x * C.sa + y * C.ca;
  return [rx * C.S, (ry * C.k - z * C.sk) * C.S];
}

export function fit(
  C: HairlineCamera,
  points: Vec3[],
  cx = 200,
  cy = 160
): HairlineCamera {
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  for (const [x, y, z] of points) {
    const [sx, sy] = rawProj(C, x, y, z);
    if (sx < minX) minX = sx;
    if (sx > maxX) maxX = sx;
    if (sy < minY) minY = sy;
    if (sy > maxY) maxY = sy;
  }
  C.ox = cx - (minX + maxX) / 2;
  C.oy = cy - (minY + maxY) / 2;
  return C;
}

export function proj(C: HairlineCamera): Projector {
  return (x: number, y: number, z: number): Vec2 => {
    const [sx, sy] = rawProj(C, x, y, z);
    return [r2(sx + C.ox), r2(sy + C.oy)];
  };
}

export function facing(C: HairlineCamera): FrontTester {
  // Camera view vector in ground plane points toward (+sa, +ca) or (-sa, +ca):
  // In rawProj, screen-down (+y) corresponds to +ry = x*sa + y*ca.
  // Samples whose outward normal has positive dot with (+sa, +ca) face the viewer.
  return (s: RingSample): boolean => s.nu * C.sa + s.nv * C.ca > 0;
}

export function rrect(
  u0: number,
  v0: number,
  u1: number,
  v1: number,
  r: number,
  n = 5
): RingSample[] {
  const w = u1 - u0;
  const h = v1 - v0;
  const cr = Math.max(0, Math.min(r, w / 2 - 0.01, h / 2 - 0.01));
  const pts: RingSample[] = [];
  const corners: [number, number, number, number][] = [
    [u1 - cr, v1 - cr, 0, Math.PI / 2],
    [u0 + cr, v1 - cr, Math.PI / 2, Math.PI],
    [u0 + cr, v0 + cr, Math.PI, (3 * Math.PI) / 2],
    [u1 - cr, v0 + cr, (3 * Math.PI) / 2, 2 * Math.PI],
  ];
  for (const [cx, cy, a0, a1] of corners) {
    for (let k = 0; k <= n; k++) {
      const a = lerp(a0, a1, k / n);
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      pts.push({
        u: cx + cr * ca,
        v: cy + cr * sa,
        nu: ca,
        nv: sa,
      });
    }
  }
  return pts;
}

export function rings(
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  r: number,
  b: number,
  n = 5
): [RingSample[], RingSample[]] {
  const outer = rrect(x0, y0, x1, y1, r, n);
  const w = x1 - x0;
  const h = y1 - y0;
  const inset = Math.min(b, w / 2 - 0.1, h / 2 - 0.1);
  const inner = rrect(
    x0 + inset,
    y0 + inset,
    x1 - inset,
    y1 - inset,
    Math.max(0.2, r - inset),
    n
  );
  return [outer, inner];
}

export function ringAt(P: Projector, ring: RingSample[], z: number): Vec2[] {
  return ring.map((s) => P(s.u, s.v, z));
}

export function poly(points: Vec2[]): string {
  if (points.length === 0) return "";
  return (
    "M" +
    points.map(([x, y]) => `${r2(x)},${r2(y)}`).join("L") +
    "Z"
  );
}

export function open(points: Vec2[]): string {
  if (points.length === 0) return "";
  return "M" + points.map(([x, y]) => `${r2(x)},${r2(y)}`).join("L");
}

export function seg(a: Vec2, b: Vec2): string {
  return `M${r2(a[0])},${r2(a[1])}L${r2(b[0])},${r2(b[1])}`;
}

export function run(
  ring: RingSample[],
  keep: FrontTester
): RingSample[] {
  const n = ring.length;
  if (n === 0) return [];
  const flags = ring.map(keep);
  let start = -1;
  for (let i = 0; i < n; i++) {
    if (flags[i] && !flags[(i - 1 + n) % n]) {
      start = i;
      break;
    }
  }
  if (start === -1) {
    return flags[0] ? ring.slice() : [];
  }
  const out: RingSample[] = [];
  for (let k = 0; k < n; k++) {
    const idx = (start + k) % n;
    if (!flags[idx]) break;
    out.push(ring[idx]);
  }
  return out;
}

export function prism(
  P: Projector,
  front: FrontTester,
  ring: RingSample[],
  inner: RingSample[],
  z0: number,
  z1: number
): { sil: string; crease: string } {
  const fRing = run(ring, front);
  if (fRing.length === 0) {
    return { sil: poly(ringAt(P, ring, z1)), crease: "" };
  }

  // Build silhouette: back-arc of top lid + front-arc dropped to z0
  const n = ring.length;
  const fSet = new Set(fRing);
  const startIdx = ring.indexOf(fRing[0]);
  const bRing: RingSample[] = [];
  for (let k = 0; k < n; k++) {
    const s = ring[(startIdx + fRing.length - 1 + k) % n];
    if (k > 0 && k < n - fRing.length + 1 && fSet.has(s)) break;
    bRing.push(s);
  }

  const silPts: Vec2[] = [
    ...fRing.map((s) => P(s.u, s.v, z0)),
    ...bRing.map((s) => P(s.u, s.v, z1)),
  ];
  const sil = poly(silPts);

  // Crease: front top rim inset + front vertical edge drops if tall enough
  const fInner = run(inner, front);
  const creaseParts: string[] = [];
  if (fInner.length > 1) {
    creaseParts.push(open(ringAt(P, fInner, z1)));
  }
  const crease = creaseParts.join("");

  return { sil, crease };
}

export function dotRadii(C: HairlineCamera, r: number): { rx: number; ry: number } {
  return {
    rx: r2(r * C.S),
    ry: r2(r * C.k * C.S),
  };
}
