import React from "react";
import {
  AbsoluteFill,
  Easing,
  Video,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const AX_VIDEO_MASK = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='820' height='180' viewBox='0 0 820 180'><text x='50%' y='54%' font-size='136' font-weight='900' text-anchor='middle' dominant-baseline='middle' font-family='Helvetica, Arial, sans-serif' letter-spacing='0.03em'>AXGLYNNE</text></svg>`
)}")`;

const AX_VIDEO_OUTLINE_MASK = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='820' height='180' viewBox='0 0 820 180'><text x='50%' y='54%' font-size='136' font-weight='900' text-anchor='middle' dominant-baseline='middle' font-family='Helvetica, Arial, sans-serif' letter-spacing='0.03em' fill='none' stroke='black' stroke-width='1.8' stroke-linejoin='round'>AXGLYNNE</text></svg>`
)}")`;

export const AxGlynneBrandScene: React.FC<{
  outlineOnly?: boolean;
  position?: "center" | "bottom";
}> = ({ outlineOnly = false, position = "center" }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const easeOut = Easing.bezier(0.22, 1, 0.36, 1);
  const easeIn = Easing.bezier(0.64, 0, 0.78, 0);

  const safeDuration = Math.max(30, durationInFrames);
  const enterEnd = Math.min(38, Math.floor(safeDuration * 0.4));
  const exitStart = Math.max(
    enterEnd + 1,
    safeDuration - Math.min(36, Math.floor(safeDuration * 0.35))
  );

  // Aparición y desaparición suave entre la niebla
  const enterProgress = interpolate(frame, [0, enterEnd], [0, 1], {
    easing: easeOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const exitProgress = interpolate(
    frame,
    [exitStart, safeDuration],
    [0, 1],
    {
      easing: easeIn,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const textOpacity = enterProgress * (1 - exitProgress);

  // Desenfoque atmosférico al entrar y al disiparse en la niebla
  const enterBlur = interpolate(enterProgress, [0, 1], [28, 0]);
  const exitBlur = interpolate(exitProgress, [0, 1], [0, 32]);
  const totalBlur = enterBlur + exitBlur;

  // Movimiento continuo sutil (profundidad cinematográfica)
  const slowDriftScale = interpolate(
    frame,
    [0, durationInFrames],
    [0.93, 1.05],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const translateY =
    interpolate(enterProgress, [0, 1], [18, 0]) +
    interpolate(exitProgress, [0, 1], [0, -16]);

  // Densidad de la niebla en entrada, reposo (0 para no tapar el video interior) y salida
  const fogCoverOpacity =
    interpolate(enterProgress, [0, 0.65, 1], [0.92, 0.28, 0]) +
    interpolate(exitProgress, [0, 0.45, 1], [0, 0.45, 0.92]);

  // Desplazamiento lateral de capas de niebla para efecto paralaje
  const fogDriftA = interpolate(frame, [0, durationInFrames], [-140, 140]);
  const fogDriftB = interpolate(frame, [0, durationInFrames], [160, -120]);
  const fogDriftC = interpolate(frame, [0, durationInFrames], [-80, 100]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#FFFFFF",
        justifyContent: position === "bottom" ? "flex-end" : "center",
        alignItems: "center",
        paddingBottom: position === "bottom" ? 36 : 0,
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
        overflow: "hidden",
      }}
    >
      {/* Capa de niebla trasera (ambiente gris/blanco suave) */}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          opacity: Math.min(1, 0.45 + fogCoverOpacity * 0.4),
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 1400,
            height: 700,
            left: "50%",
            top: "50%",
            transform: `translate(calc(-50% + ${fogDriftA}px), -55%)`,
            background:
              "radial-gradient(ellipse at center, rgba(210, 212, 218, 0.42) 0%, rgba(235, 236, 240, 0.2) 45%, rgba(255, 255, 255, 0) 75%)",
            filter: "blur(48px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 1200,
            height: 620,
            left: "50%",
            top: "50%",
            transform: `translate(calc(-50% + ${fogDriftB}px), -42%)`,
            background:
              "radial-gradient(ellipse at center, rgba(195, 198, 206, 0.34) 0%, rgba(232, 234, 238, 0.18) 50%, rgba(255, 255, 255, 0) 78%)",
            filter: "blur(56px)",
          }}
        />
      </AbsoluteFill>

      {/* Texto principal AXGLYNNE emergiendo de la niebla */}
      <div
        style={{
          opacity: textOpacity,
          transform: `translateY(${translateY}px) scale(${slowDriftScale})`,
          filter: totalBlur > 0.1 ? `blur(${totalBlur.toFixed(2)}px)` : "none",
        }}
      >
        {outlineOnly ? (
          <svg
            viewBox="0 0 1920 280"
            style={{
              width: "90vw",
              maxWidth: 1740,
              height: "auto",
              display: "block",
              overflow: "visible",
            }}
          >
            <text
              x="50%"
              y="56%"
              fontSize="232"
              fontWeight="800"
              textAnchor="middle"
              dominantBaseline="middle"
              fontFamily="Helvetica Neue, Helvetica, Arial, sans-serif"
              letterSpacing="0.06em"
              fill="none"
              stroke="#52525B"
              strokeWidth="0.95"
              strokeLinejoin="round"
            >
              AXGLYNNE
            </text>
          </svg>
        ) : (
          <div
            style={{
              position: "relative",
              width: 820,
              height: 180,
              overflow: "hidden",
              backgroundColor: "#1A1A1A",
              maskImage: AX_VIDEO_MASK,
              WebkitMaskImage: AX_VIDEO_MASK,
            maskSize: "contain",
            WebkitMaskSize: "contain",
            maskRepeat: "no-repeat",
            WebkitMaskRepeat: "no-repeat",
            maskPosition: "center",
            WebkitMaskPosition: "center",
          }}
        >
            <Video
              src="https://ls29t3z55w.ufs.sh/f/JEKFIJDsOBct0vrmLYJRG8BKHmvZQkWJ9ElIVcNfzPg63Mbo"
              muted
              loop
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                filter: "grayscale(1) contrast(1.4) brightness(0.96)",
              }}
            />
          </div>
        )}
      </div>

      {/* Velo de niebla frontal que envuelve la entrada y la salida */}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          opacity: Math.min(1, fogCoverOpacity),
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 1500,
            height: 680,
            left: "50%",
            top: "50%",
            transform: `translate(calc(-50% + ${fogDriftC}px), -50%)`,
            background:
              "radial-gradient(ellipse at center, rgba(255, 255, 255, 0.92) 0%, rgba(245, 246, 248, 0.72) 48%, rgba(255, 255, 255, 0) 78%)",
            filter: "blur(42px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse at 50% 50%, rgba(255, 255, 255, 0.45) 0%, rgba(255, 255, 255, 0.85) 68%, #FFFFFF 100%)",
          }}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
