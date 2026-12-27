import { interpolate, spring, type SpringConfig } from "remotion";
import gsap from "gsap";

export function fadeIn(
  frame: number,
  startFrame = 0,
  durationInFrames = 20
): number {
  return interpolate(frame, [startFrame, startFrame + durationInFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}

export function fadeOut(
  frame: number,
  startFrame: number,
  durationInFrames = 15
): number {
  return interpolate(frame, [startFrame, startFrame + durationInFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}

export function slideUp(
  frame: number,
  fps: number,
  delay = 0,
  distance = 48,
  config: Partial<SpringConfig> = { damping: 14, stiffness: 120, mass: 0.8 }
): { opacity: number; translateY: number } {
  const progress = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config,
  });

  return {
    opacity: interpolate(progress, [0, 0.4], [0, 1], {
      extrapolateRight: "clamp",
    }),
    translateY: interpolate(progress, [0, 1], [distance, 0]),
  };
}

export function scaleIn(
  frame: number,
  fps: number,
  delay = 0,
  from = 0.85,
  config: Partial<SpringConfig> = { damping: 12, stiffness: 140 }
): number {
  const progress = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config,
  });

  return interpolate(progress, [0, 1], [from, 1]);
}

/**
 * Sincroniza un timeline de GSAP pausado con el frame actual de Remotion
 * para garantizar renderizado determinista frame a frame.
 */
export function seekGsapTimelineToFrame(
  timeline: gsap.core.Timeline,
  frame: number,
  fps: number
): void {
  const timeInSeconds = Math.max(0, frame / fps);
  timeline.pause(timeInSeconds, true);
}

