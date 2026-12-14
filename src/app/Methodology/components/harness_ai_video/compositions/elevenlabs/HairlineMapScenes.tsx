import React, { useLayoutEffect } from "react";
import {
  AbsoluteFill,
  getRemotionEnvironment,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  Branches,
  Cabinet,
  Elevator,
  Exploded,
  Format,
  Laptop,
  Loupe,
  Padlock,
  Phosphor,
  Relay,
  Riffle,
  Slow,
  Terminal,
  Terrain,
  Turntable,
} from "@lucasmarkes/hairline/react";

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

/**
 * Synchronizes @lucasmarkes/hairline SVG animations deterministically to Remotion's
 * frame clock during headless rendering so parallel render workers never lag or freeze.
 */
const HairlineFrameSync: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (typeof window !== "undefined" && getRemotionEnvironment().isRendering) {
    const w = window as unknown as Record<string, unknown>;
    w.__HAIRLINE_REMOTION_MODE__ = true;
    if (w.__HAIRLINE_SIM_MS__ === undefined) {
      w.__HAIRLINE_SIM_MS__ = 0;
    }
  }

  useLayoutEffect(() => {
    if (!getRemotionEnvironment().isRendering) return;
    const step = (window as unknown as { __hairlineStepAll?: (ms: number) => void })
      .__hairlineStepAll;
    if (step) {
      step((frame / Math.max(1, fps)) * 1000);
    }
  }, [frame, fps]);

  return null;
};

interface FloatingFigureProps {
  x: number;
  y: number;
  width?: number;
  height?: number;
  enterFrame: number;
  dockFrame: number;
  /** Frame ranges [start, end] when another node is hero in center, so docked nodes dim subtly */
  dimWindows?: [number, number][];
  baseDuration: number;
  step: string;
  headline: string;
  caption: string;
  children: React.ReactNode;
}

const FloatingFigure: React.FC<FloatingFigureProps> = ({
  x,
  y,
  width = 500,
  height = 370,
  enterFrame,
  dockFrame,
  dimWindows = [],
  baseDuration,
  step,
  headline,
  caption,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames, width: vW, height: vH } = useVideoConfig();
  const isVertical = vH > vW;
  const safeDuration = Math.max(30, durationInFrames);
  const f = (frame / safeDuration) * baseDuration;

  const enterSp = spring({
    frame: Math.max(0, frame - (enterFrame / baseDuration) * safeDuration),
    fps,
    config: { damping: 17, stiffness: 115, mass: 0.9 },
  });

  const dockSp = spring({
    frame: Math.max(0, frame - (dockFrame / baseDuration) * safeDuration),
    fps,
    config: { damping: 20, stiffness: 95, mass: 1.0 },
  });

  if (f < enterFrame - 1) return null;

  // Center hero coordinates -> final map coordinates
  const heroX = isVertical ? 450 : 960;
  const heroY = isVertical ? 760 : 435;
  const curX = interpolate(dockSp, [0, 1], [heroX, x]);
  const curY = interpolate(dockSp, [0, 1], [heroY, y]);

  // Hero is extra-large (1.72x), then settles to 1.0x on the map
  const enterScale = interpolate(
    enterSp,
    [0, 1],
    isVertical ? [0.85, 1.62] : [0.85, 1.72]
  );
  const curScale = interpolate(dockSp, [0, 1], [enterScale, isVertical ? 0.96 : 1]);
  const riseY = interpolate(enterSp, [0, 1], [32, 0]);

  // Completely hide docked background nodes (0) while a subsequent figure is hero in center,
  // then reveal them smoothly right as that hero docks into the map
  let dimFactor = 1;
  for (const [dStart, dEnd] of dimWindows) {
    if (f >= dStart && f <= dEnd) {
      const fadeOut = interpolate(f, [dStart, dStart + 8], [1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      const fadeIn = interpolate(f, [dEnd - 14, dEnd], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      dimFactor = Math.min(dimFactor, f < (dStart + dEnd) / 2 ? fadeOut : fadeIn);
    }
  }

  const opacity = clamp(enterSp * 1.45, 0, 1) * dimFactor;
  const zIndex = dockSp < 0.85 ? 20 : 5;

  return (
    <div
      style={{
        position: "absolute",
        left: curX - width / 2,
        top: curY - height / 2,
        width,
        zIndex,
        opacity,
        transform: `translateY(${riseY}px) scale(${curScale})`,
        transformOrigin: "center center",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        pointerEvents: "none",
      }}
    >
      {/* Pure floating Hairline 3D figure — zero container/border */}
      <div
        style={{
          width,
          height,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {children}
      </div>

      {/* Explanatory typography */}
      <div
        style={{
          marginTop: -12,
          textAlign: "center",
          maxWidth: isVertical ? width - 20 : width + 40,
          fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
        }}
      >
        <div
          style={{
            fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
            fontSize: isVertical ? 15 : 12,
            letterSpacing: "0.16em",
            color: "#71717A",
            marginBottom: 4,
          }}
        >
          {step}
        </div>
        <div
          style={{
            fontSize: isVertical ? 28 : 23,
            fontWeight: 700,
            letterSpacing: "-0.02em",
            color: "#09090B",
            lineHeight: 1.15,
          }}
        >
          {headline}
        </div>
        <div
          style={{
            marginTop: isVertical ? 5 : 4,
            fontSize: isVertical ? 19 : 15,
            fontWeight: 400,
            color: "#52525B",
            lineHeight: 1.35,
          }}
        >
          {caption}
        </div>
      </div>
    </div>
  );
};

interface ConnectorProps {
  d: string;
  length: number;
  startFrame: number;
  endFrame: number;
  baseDuration: number;
  dashed?: boolean;
}

const MapConnector: React.FC<ConnectorProps> = ({
  d,
  length,
  startFrame,
  endFrame,
  baseDuration,
  dashed = false,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const safeDuration = Math.max(30, durationInFrames);
  const f = (frame / safeDuration) * baseDuration;

  const p = interpolate(f, [startFrame, endFrame], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  if (p <= 0.01) return null;

  return (
    <path
      d={d}
      fill="none"
      stroke="#18181B"
      strokeWidth={1.6}
      strokeDasharray={dashed ? "5 6" : `${length}`}
      strokeDashoffset={(1 - p) * length}
      strokeLinecap="round"
      opacity={0.45}
    />
  );
};

/** Helper to hide map connector lines during hero focus windows and reveal on dock */
function connectorsVisibility(f: number, windows: [number, number][]): number {
  let vis = 1;
  for (const [dStart, dEnd] of windows) {
    if (f >= dStart && f <= dEnd) {
      const fadeOut = interpolate(f, [dStart, dStart + 8], [1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      const fadeIn = interpolate(f, [dEnd - 14, dEnd], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      vis = Math.min(vis, f < (dStart + dEnd) / 2 ? fadeOut : fadeIn);
    }
  }
  return vis;
}

/** Subtle 3D perspective floor grid to ground the floating Hairline objects */
const PerspectiveStageGrid: React.FC<{ opacity?: number }> = ({
  opacity = 0.55,
}) => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      overflow: "hidden",
      pointerEvents: "none",
      opacity,
    }}
  >
    <div
      style={{
        position: "absolute",
        left: "-20%",
        right: "-20%",
        bottom: "-18%",
        height: "75%",
        transform: "perspective(1000px) rotateX(64deg)",
        transformOrigin: "center bottom",
        backgroundImage:
          "linear-gradient(to right, rgba(24,24,27,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(24,24,27,0.06) 1px, transparent 1px)",
        backgroundSize: "72px 72px",
        maskImage:
          "radial-gradient(ellipse 75% 75% at 50% 60%, black 20%, transparent 80%)",
        WebkitMaskImage:
          "radial-gradient(ellipse 75% 75% at 50% 60%, black 20%, transparent 80%)",
      }}
    />
  </div>
);

const figureStyle: React.CSSProperties = {
  width: "100%",
  height: "100%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

/**
 * Escena 2: Mapa 1 — Loupe → Relay → Terrain → Phosphor
 * Cada objeto entra centrado en gran formato y luego se acopla al mapa.
 */
export const HairlineMapScene1: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames, width, height } = useVideoConfig();
  const isVertical = height > width;
  const baseDuration = 440;
  const f = (frame / Math.max(30, durationInFrames)) * baseDuration;

  const sceneOpacity = interpolate(f, [0, 12, 424, 440], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const connVis = connectorsVisibility(f, [
    [110, 198],
    [218, 306],
    [326, 398],
  ]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#FFFFFF",
        overflow: "hidden",
        opacity: sceneOpacity,
      }}
    >
      <PerspectiveStageGrid />
      <HairlineFrameSync />

      <svg
        viewBox={isVertical ? "0 0 900 1600" : "0 0 1920 1080"}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          opacity: connVis,
        }}
      >
        <MapConnector
          d={isVertical ? "M 415 410 L 485 410" : "M 730 255 L 1190 255"}
          length={isVertical ? 70 : 460}
          startFrame={204}
          endFrame={224}
          baseDuration={baseDuration}
        />
        <MapConnector
          d={
            isVertical
              ? "M 245 610 L 245 890"
              : "M 480 440 L 480 510 L 610 510 L 610 560"
          }
          length={isVertical ? 280 : 320}
          startFrame={312}
          endFrame={332}
          baseDuration={baseDuration}
        />
        <MapConnector
          d={
            isVertical
              ? "M 655 610 L 655 750 L 245 750 L 245 890"
              : "M 1440 440 L 1440 510 L 610 510 L 610 560"
          }
          length={isVertical ? 690 : 1020}
          startFrame={316}
          endFrame={338}
          baseDuration={baseDuration}
          dashed
        />
        <MapConnector
          d={isVertical ? "M 415 1090 L 485 1090" : "M 860 715 L 1090 715"}
          length={isVertical ? 70 : 230}
          startFrame={402}
          endFrame={422}
          baseDuration={baseDuration}
        />
      </svg>

      <FloatingFigure
        x={isVertical ? 245 : 480}
        y={isVertical ? 410 : 255}
        width={470}
        height={340}
        enterFrame={2}
        dockFrame={92}
        dimWindows={[
          [110, 198],
          [218, 306],
          [326, 398],
        ]}
        baseDuration={baseDuration}
        step="01 · DESIGN"
        headline="First you draft the full blueprint"
        caption="You define your business rules before launching operations."
      >
        <Loupe play={false} theme="light" intensity={0.85} style={figureStyle} />
      </FloatingFigure>

      <FloatingFigure
        x={isVertical ? 655 : 1440}
        y={isVertical ? 410 : 255}
        width={470}
        height={340}
        enterFrame={110}
        dockFrame={200}
        dimWindows={[
          [218, 306],
          [326, 398],
        ]}
        baseDuration={baseDuration}
        step="02 · CONNECT"
        headline="You align every operational gear"
        caption="You link departments, workflows, and systems into one path."
      >
        <Relay play={false} theme="light" intensity={0.85} style={figureStyle} />
      </FloatingFigure>

      <FloatingFigure
        x={isVertical ? 245 : 610}
        y={isVertical ? 1090 : 715}
        width={490}
        height={350}
        enterFrame={218}
        dockFrame={308}
        dimWindows={[[326, 398]]}
        baseDuration={baseDuration}
        step="03 · BUILD"
        headline="You raise a solid, lasting foundation"
        caption="You build the physical headquarters where everything comes alive."
      >
        <Terrain play={false} theme="light" intensity={0.85} style={figureStyle} />
      </FloatingFigure>

      <FloatingFigure
        x={isVertical ? 655 : 1350}
        y={isVertical ? 1090 : 715}
        width={490}
        height={350}
        enterFrame={326}
        dockFrame={400}
        baseDuration={baseDuration}
        step="04 · EQUIP"
        headline="You bring in your core assets"
        caption="You ready every area to install high-grade resources."
      >
        <Phosphor play={false} theme="light" intensity={0.85} style={figureStyle} />
      </FloatingFigure>
    </AbsoluteFill>
  );
};

/**
 * Escena 4: Equipamiento e IA — Logo GLYNNE en el centro con Turntable, Slow y Elevator orbitando
 */
export const HairlineMapScene2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames, width, height } = useVideoConfig();
  const isVertical = height > width;
  const baseDuration = 260;
  const safeDuration = Math.max(30, durationInFrames);
  const f = (frame / safeDuration) * baseDuration;

  const sceneOpacity = interpolate(f, [0, 14, 244, 260], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const orbitEnterSp = spring({
    frame: Math.max(0, frame - (18 / baseDuration) * safeDuration),
    fps,
    config: { damping: 20, stiffness: 90 },
  });

  // Fixed triangular/orbital positioning (no rotation)
  const baseAngle = -Math.PI / 2;

  const cx = isVertical ? 450 : 960;
  const cy = isVertical ? 780 : 505;
  const rx = (isVertical ? 235 : 560) * orbitEnterSp;
  const ry = (isVertical ? 420 : 255) * orbitEnterSp;

  const orbitItems = [
    {
      key: "turntable",
      offset: 0,
      step: "01 · RESOURCES",
      headline: "You add ready-to-run capabilities",
      caption: "Equipment, platforms, and solutions ready to produce.",
      node: <Turntable play={false} theme="light" intensity={0.8} style={figureStyle} />,
    },
    {
      key: "slow",
      offset: (2 * Math.PI) / 3,
      step: "02 · UNIFIED FLOW",
      headline: "You establish the operating framework",
      caption: "Every process connected under your own business logic.",
      node: <Slow play={false} theme="light" intensity={0.8} style={figureStyle} />,
    },
    {
      key: "elevator",
      offset: (4 * Math.PI) / 3,
      step: "03 · REAL OUTPUT",
      headline: "You boost output and cut overhead",
      caption: "Only then does AI truly transform your business.",
      node: <Elevator play={false} theme="light" intensity={0.8} style={figureStyle} />,
    },
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#FFFFFF",
        overflow: "hidden",
        opacity: sceneOpacity,
      }}
    >
      <PerspectiveStageGrid opacity={0.45} />
      <HairlineFrameSync />

      {/* Concentric Orbital Rings + Radial Tethers */}
      <svg
        viewBox={isVertical ? "0 0 900 1600" : "0 0 1920 1080"}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
        }}
      >
        <ellipse
          cx={cx}
          cy={cy}
          rx={Math.max(1, rx)}
          ry={Math.max(1, ry)}
          fill="none"
          stroke="#D4D4D8"
          strokeWidth={1.3}
          strokeDasharray="6 7"
          opacity={clamp(orbitEnterSp * 1.2, 0, 0.85)}
        />
        <ellipse
          cx={cx}
          cy={cy}
          rx={Math.max(1, rx * 0.52)}
          ry={Math.max(1, ry * 0.52)}
          fill="none"
          stroke="#E4E4E7"
          strokeWidth={1.0}
          opacity={clamp(orbitEnterSp * 1.2, 0, 0.75)}
        />

        {orbitItems.map((item) => {
          const angle = baseAngle + item.offset;
          const ix = cx + Math.cos(angle) * rx;
          const iy = cy + Math.sin(angle) * ry;
          return (
            <line
              key={`tether-${item.key}`}
              x1={cx}
              y1={cy}
              x2={ix}
              y2={iy}
              stroke="#A1A1AA"
              strokeWidth={1.1}
              strokeDasharray="4 6"
              opacity={clamp(orbitEnterSp * 0.8, 0, 0.55)}
            />
          );
        })}
      </svg>

      {/* 3 Orbiting Hairline Components */}
      {orbitItems.map((item) => {
        const angle = baseAngle + item.offset;
        const ix = cx + Math.cos(angle) * rx;
        const iy = cy + Math.sin(angle) * ry;
        const depth = Math.sin(angle); // -1 (back) .. +1 (front)
        const depthScale = interpolate(depth, [-1, 1], [0.9, 1.15]);
        const depthOp = interpolate(depth, [-1, 1], [0.82, 1]);
        const zIndex = depth > 0 ? 15 : 5;
        const figW = isVertical ? 390 : 540;
        const figH = isVertical ? 290 : 385;

        return (
          <div
            key={item.key}
            style={{
              position: "absolute",
              left: ix - figW / 2,
              top: iy - figH / 2,
              width: figW,
              zIndex,
              opacity: clamp(orbitEnterSp * 1.3, 0, 1) * depthOp,
              transform: `scale(${depthScale})`,
              transformOrigin: "center center",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              pointerEvents: "none",
            }}
          >
            <div
              style={{
                width: figW,
                height: figH,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {item.node}
            </div>
            <div
              style={{
                marginTop: -14,
                textAlign: "center",
                maxWidth: isVertical ? 370 : undefined,
                padding: isVertical ? "0 8px" : 0,
                fontFamily:
                  "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
              }}
            >
              <div
                style={{
                  fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                  fontSize: isVertical ? 14 : 11,
                  letterSpacing: "0.15em",
                  color: "#71717A",
                  marginBottom: 2,
                }}
              >
                {item.step}
              </div>
              <div
                style={{
                  fontSize: isVertical ? 23 : 20,
                  fontWeight: 700,
                  letterSpacing: "-0.02em",
                  color: "#09090B",
                  lineHeight: 1.15,
                }}
              >
                {item.headline}
              </div>
              <div
                style={{
                  marginTop: isVertical ? 4 : 3,
                  fontSize: isVertical ? 16 : 14,
                  color: "#52525B",
                  lineHeight: 1.3,
                }}
              >
                {item.caption}
              </div>
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/**
 * Escena 5: IA, Capa MCP & Privacidad Empresarial — Cabinet → Branches → Padlock
 * Cada objeto entra centrado en gran formato y luego se acopla al mapa.
 */
export const HairlineAiMcpScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const baseDuration = 300;
  const f = (frame / Math.max(30, durationInFrames)) * baseDuration;

  const sceneOpacity = interpolate(f, [0, 12, 286, 300], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const connVis = connectorsVisibility(f, [
    [86, 160],
    [168, 242],
  ]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#FFFFFF",
        overflow: "hidden",
        opacity: sceneOpacity,
      }}
    >
      <PerspectiveStageGrid />
      <HairlineFrameSync />

      <svg
        viewBox="0 0 1920 1080"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          opacity: connVis,
        }}
      >
        <MapConnector
          d="M 595 470 L 715 470"
          length={120}
          startFrame={164}
          endFrame={186}
          baseDuration={baseDuration}
        />
        <MapConnector
          d="M 1205 470 L 1325 470"
          length={120}
          startFrame={246}
          endFrame={268}
          baseDuration={baseDuration}
        />
      </svg>

      <FloatingFigure
        x={350}
        y={475}
        width={520}
        height={410}
        enterFrame={4}
        dockFrame={64}
        dimWindows={[
          [86, 158],
          [168, 240],
        ]}
        baseDuration={baseDuration}
        step="01 · IA INTEGRADA"
        headline="Ahora sí: integras la IA"
        caption="Operando con tu lógica de negocio y tus propios datos."
      >
        <Cabinet play={false} theme="light" intensity={0.8} style={figureStyle} />
      </FloatingFigure>

      <FloatingFigure
        x={960}
        y={475}
        width={520}
        height={410}
        enterFrame={86}
        dockFrame={146}
        dimWindows={[[168, 240]]}
        baseDuration={baseDuration}
        step="02 · HERRAMIENTAS COMPETENTES"
        headline="Revolucionas la operación"
        caption="Capa MCP orquestando herramientas para máxima eficiencia."
      >
        <Branches play={false} theme="light" intensity={0.8} style={figureStyle} />
      </FloatingFigure>

      <FloatingFigure
        x={1570}
        y={475}
        width={520}
        height={410}
        enterFrame={168}
        dockFrame={228}
        baseDuration={baseDuration}
        step="03 · MENOR COSTO Y CONTROL"
        headline="Minimizas costos bajo tus normas"
        caption="Infraestructura independiente, segura y 100 % autónoma."
      >
        <Padlock play={false} theme="light" intensity={0.8} style={figureStyle} />
      </FloatingFigure>
    </AbsoluteFill>
  );
};

/**
 * Escena 6 (Penúltima): Desarrollo de Harness — Exploded → Laptop → Terminal → Format → Riffle
 * Explica cómo GLYNNE desarrolla los harness para que la IA opere en la empresa
 * con reglas exactas, salidas estructuradas y control total.
 */
export const HairlineIndustryRevolutionScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames, width, height } = useVideoConfig();
  const isVertical = height > width;
  const baseDuration = 450;
  const f = (frame / Math.max(30, durationInFrames)) * baseDuration;

  const sceneOpacity = interpolate(f, [0, 12, 434, 450], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const connVis = connectorsVisibility(f, [
    [84, 154],
    [166, 236],
    [248, 318],
    [330, 400],
  ]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#FFFFFF",
        overflow: "hidden",
        opacity: sceneOpacity,
      }}
    >
      <PerspectiveStageGrid />
      <HairlineFrameSync />

      <svg
        viewBox={isVertical ? "0 0 900 1600" : "0 0 1920 1080"}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          opacity: connVis,
        }}
      >
        <MapConnector
          d={isVertical ? "M 410 310 L 490 310" : "M 555 255 L 745 255"}
          length={isVertical ? 80 : 190}
          startFrame={148}
          endFrame={166}
          baseDuration={baseDuration}
        />
        <MapConnector
          d={
            isVertical
              ? "M 655 480 L 655 545 L 245 545 L 245 610"
              : "M 1175 255 L 1365 255"
          }
          length={isVertical ? 540 : 190}
          startFrame={230}
          endFrame={248}
          baseDuration={baseDuration}
        />
        <MapConnector
          d={
            isVertical
              ? "M 410 790 L 490 790"
              : "M 1580 435 L 1580 510 L 640 510 L 640 560"
          }
          length={isVertical ? 80 : 1140}
          startFrame={312}
          endFrame={330}
          baseDuration={baseDuration}
          dashed={!isVertical}
        />
        <MapConnector
          d={
            isVertical
              ? "M 655 960 L 655 1030 L 450 1030 L 450 1090"
              : "M 865 720 L 1055 720"
          }
          length={isVertical ? 335 : 190}
          startFrame={394}
          endFrame={414}
          baseDuration={baseDuration}
        />
      </svg>

      <FloatingFigure
        x={isVertical ? 245 : 340}
        y={isVertical ? 310 : 255}
        width={430}
        height={310}
        enterFrame={4}
        dockFrame={66}
        dimWindows={[
          [84, 154],
          [166, 236],
          [248, 318],
          [330, 400],
        ]}
        baseDuration={baseDuration}
        step="01 · WHAT IS A HARNESS"
        headline="The model's full lifecycle"
        caption="Like Antigravity or Claude Code: the framework where AI operates."
      >
        <Exploded play={false} theme="light" intensity={0.85} style={figureStyle} />
      </FloatingFigure>

      <FloatingFigure
        x={isVertical ? 655 : 960}
        y={isVertical ? 310 : 255}
        width={430}
        height={310}
        enterFrame={84}
        dockFrame={146}
        dimWindows={[
          [166, 236],
          [248, 318],
          [330, 400],
        ]}
        baseDuration={baseDuration}
        step="02 · MORE THAN AN APP"
        headline="Beyond loose scripts"
        caption="It is the architecture guiding how it thinks, decides, and acts."
      >
        <Laptop play={false} theme="light" intensity={0.85} style={figureStyle} />
      </FloatingFigure>

      <FloatingFigure
        x={isVertical ? 245 : 1580}
        y={isVertical ? 790 : 255}
        width={430}
        height={310}
        enterFrame={166}
        dockFrame={228}
        dimWindows={[
          [248, 318],
          [330, 400],
        ]}
        baseDuration={baseDuration}
        step="03 · PRECISION"
        headline="Free of unnecessary bloat"
        caption="Your company doesn't need an overloaded universal console."
      >
        <Terminal play={false} theme="light" intensity={0.85} style={figureStyle} />
      </FloatingFigure>

      <FloatingFigure
        x={isVertical ? 655 : 640}
        y={isVertical ? 790 : 720}
        width={450}
        height={320}
        enterFrame={248}
        dockFrame={310}
        dimWindows={[[330, 400]]}
        baseDuration={baseDuration}
        step="04 · CUSTOM ARCHITECTURE"
        headline="Only what your operation needs"
        caption="A tailored environment with the exact tools and models."
      >
        <Format play={false} theme="light" intensity={0.85} style={figureStyle} />
      </FloatingFigure>

      <FloatingFigure
        x={isVertical ? 450 : 1280}
        y={isVertical ? 1270 : 720}
        width={450}
        height={320}
        enterFrame={330}
        dockFrame={392}
        baseDuration={baseDuration}
        step="05 · EXACT EXECUTION"
        headline="Intelligence working on home turf"
        caption="End-to-end flow, clear rules, and measurable impact."
      >
        <Riffle play={false} theme="light" intensity={0.85} style={figureStyle} />
      </FloatingFigure>
    </AbsoluteFill>
  );
};
