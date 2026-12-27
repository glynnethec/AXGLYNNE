export type ResolutionPresetId = "1080p" | "vertical" | "square" | "4k";

export interface ResolutionPreset {
  id: ResolutionPresetId;
  label: string;
  width: number;
  height: number;
  aspectRatio: string;
}

export const RESOLUTION_PRESETS: Record<ResolutionPresetId, ResolutionPreset> = {
  "1080p": {
    id: "1080p",
    label: "Full HD (1920 × 1080)",
    width: 1920,
    height: 1080,
    aspectRatio: "16:9",
  },
  vertical: {
    id: "vertical",
    label: "Vertical / Reels (1080 × 1920)",
    width: 1080,
    height: 1920,
    aspectRatio: "9:16",
  },
  square: {
    id: "square",
    label: "Square (1080 × 1080)",
    width: 1080,
    height: 1080,
    aspectRatio: "1:1",
  },
  "4k": {
    id: "4k",
    label: "Ultra HD 4K (3840 × 2160)",
    width: 3840,
    height: 2160,
    aspectRatio: "16:9",
  },
};

export const FPS_OPTIONS = [24, 30, 60] as const;
export type SupportedFps = (typeof FPS_OPTIONS)[number];

export const DEFAULT_FPS: SupportedFps = 30;
export const DEFAULT_RESOLUTION: ResolutionPresetId = "1080p";

export function resolveVideoDimensions(presetId: ResolutionPresetId): {
  width: number;
  height: number;
} {
  const preset = RESOLUTION_PRESETS[presetId] ?? RESOLUTION_PRESETS["1080p"];
  return { width: preset.width, height: preset.height };
}

