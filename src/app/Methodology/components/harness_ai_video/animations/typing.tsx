import React from "react";
import { Easing, interpolate, spring, useVideoConfig } from "remotion";

/**
 * Calcula un índice flotante continuo y orgánico (sin saltos bruscos de 0->3 letras
 * que a 30fps se perciben como lag).
 */
export function getTypingFloatIndex(
  text: string,
  frame: number,
  startFrame: number,
  endFrame: number
): number {
  if (frame <= startFrame || text.length === 0) return 0;
  if (frame >= endFrame) return text.length;

  const totalDuration = Math.max(1, endFrame - startFrame);
  const weights: number[] = new Array(text.length);
  let sum = 0;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    // Variación muy sutil (±12%) para mantener ritmo fluido sin tirones
    const h =
      Math.sin((i + 1) * 12.9898 + ch.charCodeAt(0) * 78.233) * 43758.5453;
    const jitter = 0.88 + (h - Math.floor(h)) * 0.24;

    let w = jitter;
    if (ch === " ") {
      w *= 1.18;
    } else if (
      ch === "," ||
      ch === "." ||
      ch === "?" ||
      ch === "!" ||
      ch === ":"
    ) {
      w *= 1.35;
    }
    weights[i] = w;
    sum += w;
  }

  const elapsed = frame - startFrame;
  const targetWeight = (elapsed / totalDuration) * sum;

  let acc = 0;
  for (let i = 0; i < text.length; i++) {
    const nextAcc = acc + weights[i];
    if (targetWeight < nextAcc) {
      const frac = (targetWeight - acc) / weights[i];
      return i + Math.max(0, Math.min(1, frac));
    }
    acc = nextAcc;
  }

  return text.length;
}

/**
 * Versión string para casos donde se necesita texto plano.
 */
export function humanTypeText(
  text: string,
  frame: number,
  startFrame: number,
  endFrame: number
): string {
  const idx = getTypingFloatIndex(text, frame, startFrame, endFrame);
  return text.slice(0, Math.floor(idx));
}

/**
 * Renderiza texto siendo escrito con suavizado sub-frame en los caracteres
 * entrantes (elimina el efecto "lagueado" de 30fps) y caret opcional.
 */
export const HumanTypedText: React.FC<{
  text: string;
  frame: number;
  startFrame: number;
  endFrame: number;
  selected?: boolean;
  selectionBg?: string;
  showCaret?: boolean;
  caretColor?: string;
  caretHeight?: number | string;
  caretWidth?: number;
}> = ({
  text,
  frame,
  startFrame,
  endFrame,
  selected = false,
  selectionBg = "rgba(37, 99, 235, 0.16)",
  showCaret = false,
  caretColor = "#111111",
  caretHeight = "1.05em",
  caretWidth = 2,
}) => {
  const floatIdx = getTypingFloatIndex(text, frame, startFrame, endFrame);
  const fullCount = Math.floor(floatIdx);
  const frac = floatIdx - fullCount;
  const isActivelyTyping = frame >= startFrame && frame < endFrame;

  // Parpadeo suave tipo seno cuando está en pausa, sólido al escribir
  const caretOpacity = selected
    ? 0
    : isActivelyTyping
    ? 1
    : interpolate(Math.sin(frame * 0.28), [-1, 1], [0.12, 1]);

  const stablePart = text.slice(0, fullCount);
  const enteringChar = fullCount < text.length && frac > 0.04 ? text[fullCount] : null;

  return (
    <span
      style={{
        backgroundColor: selected ? selectionBg : "transparent",
        borderRadius: selected ? 4 : 0,
        padding: selected ? "2px 4px" : 0,
      }}
    >
      <span>{stablePart}</span>
      {enteringChar !== null && (
        <span
          style={{
            opacity: Math.min(1, frac * 1.45),
          }}
        >
          {enteringChar}
        </span>
      )}
      {showCaret && (
        <span
          style={{
            display: "inline-block",
            width: caretWidth,
            height: caretHeight,
            marginLeft: 2,
            verticalAlign: "-0.12em",
            borderRadius: 1,
            backgroundColor: caretColor,
            opacity: caretOpacity,
          }}
        />
      )}
    </span>
  );
};

const STREAM_EASE = Easing.bezier(0.22, 1, 0.36, 1);

interface WordTiming {
  word: string;
  startFrame: number;
  revealFrames: number;
}

function computeWordTimings(
  text: string,
  startFrame: number,
  endFrame: number,
  revealFrames: number
): WordTiming[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];

  const weights = words.map((word, idx) => {
    const charSeed = word.charCodeAt(0) * 31 + word.charCodeAt(word.length - 1) * 17;
    const h = Math.sin((idx + 1) * 19.37 + charSeed * 0.73) * 43758.5453;
    const jitter = 0.9 + (h - Math.floor(h)) * 0.2;

    let weight = (0.68 + Math.min(word.length, 12) * 0.13) * jitter;
    const lastChar = word[word.length - 1];
    if (lastChar === "," || lastChar === ":" || lastChar === ";") {
      weight *= 1.25;
    } else if (lastChar === "." || lastChar === "?" || lastChar === "!") {
      weight *= 1.15;
    }
    return weight;
  });

  const totalDuration = Math.max(1, endFrame - startFrame);
  // Reserve room at the end so the final word finishes settling right at endFrame
  const effectiveReveal = Math.min(revealFrames, Math.max(3, totalDuration * 0.22));
  const launchSpan = Math.max(0, totalDuration - effectiveReveal);

  if (words.length === 1) {
    return [{ word: words[0], startFrame, revealFrames: effectiveReveal }];
  }

  // Cumulative weights up to the last word's launch point
  const launchWeights = weights.slice(0, -1);
  const sumLaunch = launchWeights.reduce((acc, w) => acc + w, 0) || 1;

  let acc = 0;
  return words.map((word, idx) => {
    const wordStart = startFrame + (acc / sumLaunch) * launchSpan;
    if (idx < launchWeights.length) {
      acc += launchWeights[idx];
    }
    return {
      word,
      startFrame: wordStart,
      revealFrames: effectiveReveal,
    };
  });
}

/**
 * Renderiza texto de entrada (inputs, chat, prompts) con una aparición limpia y
 * profesional (fade-in + deslizamiento vertical sutil del bloque completo),
 * igual que el resto de los textos del video, evitando el efecto lagueado de
 * escritura palabra por palabra o letra por letra al renderizar a 30fps.
 */
export const StreamingTypedText: React.FC<{
  text: string;
  frame: number;
  startFrame: number;
  endFrame: number;
  selected?: boolean;
  selectionBg?: string;
  showCaret?: boolean;
  caretColor?: string;
  caretHeight?: number | string;
  caretWidth?: number;
  revealFrames?: number;
  color?: string;
}> = ({
  text,
  frame,
  startFrame,
  selected = false,
  selectionBg = "rgba(17, 17, 17, 0.12)",
  revealFrames = 10,
  color = "#111111",
}) => {
  const duration = Math.max(6, Math.min(revealFrames + 2, 12));
  const progress = interpolate(frame, [startFrame, startFrame + duration], [0, 1], {
    easing: STREAM_EASE,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  if (progress <= 0.001) {
    return null;
  }

  const translateY = interpolate(progress, [0, 1], [6, 0]);

  return (
    <span
      translate="no"
      className="notranslate"
      style={{
        display: "inline-block",
        color,
        lineHeight: 1.45,
        whiteSpace: "normal",
        opacity: progress,
        transform: `translate3d(0, ${translateY.toFixed(2)}px, 0)`,
        backgroundColor: selected ? selectionBg : "transparent",
        borderRadius: selected ? 6 : 0,
        padding: selected ? "2px 6px" : 0,
      }}
    >
      {text}
    </span>
  );
};
