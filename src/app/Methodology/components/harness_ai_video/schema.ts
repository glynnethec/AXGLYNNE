import type { ResolutionPresetId, SupportedFps } from "./config";

export type SceneType =
  | "el-intro"
  | "el-benchmark-bars"
  | "el-hairline-map-1"
  | "el-hairline-map-2"
  | "el-terrain-building"
  | "el-hairline-ai-mcp"
  | "el-hairline-industry-revolution"
  | "el-platform-showcase"
  | "el-model-power-limits"
  | "el-imagine-premise"
  | "el-ax-brand"
  | "el-pillars"
  | "el-orbs"
  | "el-gallery"
  | "el-prompt"
  | "el-api-gateway"
  | "el-dev-models"
  | "el-studio-boot"
  | "el-qlora-builder"
  | "el-ax-chat"
  | "el-governance-flow"
  | "el-conversational"
  | "el-doks-showcase"
  | "el-doks-part-1"
  | "el-doks-part-2"
  | "el-doks-part-3"
  | "el-outro";

export type TransitionType = "none" | "fade" | "slide" | "wipe";

export interface ContentMetricItem {
  label: string;
  value: number;
  color: string;
}

export interface SceneConfig {
  id: string;
  name: string;
  type: SceneType;
  durationInFrames: number;
  transition: TransitionType;
  transitionDurationInFrames: number;
  badge?: string;
  title: string;
  subtitle?: string;
  accentColor?: string;
  backgroundColor?: string;
  items?: ContentMetricItem[];
}

export type VideoProject = {
  id: string;
  name: string;
  resolution: ResolutionPresetId;
  fps: SupportedFps;
  backgroundColor: string;
  accentColor: string;
  secondaryColor: string;
  scenes: SceneConfig[];
};

export function calculateProjectDurationInFrames(project: VideoProject): number {
  if (project.scenes.length === 0) {
    return 90;
  }
  let total = 0;
  for (let i = 0; i < project.scenes.length; i++) {
    const scene = project.scenes[i];
    total += Math.max(15, scene.durationInFrames);
    if (i > 0 && scene.transition !== "none") {
      total -= Math.min(
        scene.transitionDurationInFrames,
        Math.floor(scene.durationInFrames / 2)
      );
    }
  }
  return Math.max(30, total);
}

export function createDefaultScene(type: SceneType, index: number): SceneConfig {
  const id = `scene-${Date.now()}-${index}`;
  switch (type) {
    case "el-intro":
      return {
        id,
        name: `1. Intro GLYNNE`,
        type: "el-intro",
        durationInFrames: 192,
        transition: index === 0 ? "none" : "fade",
        transitionDurationInFrames: index === 0 ? 0 : 10,
        title: "GLYNNE — Enterprise AI Engineering",
        subtitle: "GLYNNE logo, fast and free",
        backgroundColor: "#FFFFFF",
      };
    case "el-benchmark-bars":
      return {
        id,
        name: `B2B Comparison (Bars)`,
        type: "el-benchmark-bars",
        durationInFrames: 240,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "GLYNNE — 100% End-to-End Automation",
        subtitle: "Benchmark-style segmented bar comparison",
        backgroundColor: "#FFFFFF",
      };
    case "el-hairline-map-1":
      return {
        id,
        name: `Map 1: Analysis & Terrain`,
        type: "el-hairline-map-1",
        durationInFrames: 440,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "Planning, Connection & Terrain",
        subtitle: "Loupe → Relay → Terrain → Phosphor",
        backgroundColor: "#FFFFFF",
      };
    case "el-hairline-map-2":
      return {
        id,
        name: `Map 2: Machinery & Flow`,
        type: "el-hairline-map-2",
        durationInFrames: 260,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "Equipment & Machinery",
        subtitle: "Turntable → Slow + Elevator",
        backgroundColor: "#FFFFFF",
      };
    case "el-terrain-building":
      return {
        id,
        name: `Building (No Operators)`,
        type: "el-terrain-building",
        durationInFrames: 340,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "Infrastructure & AI Building",
        subtitle: "Terrain, building, and operators entering",
        backgroundColor: "#FFFFFF",
      };
    case "el-hairline-ai-mcp":
      return {
        id,
        name: `AI, MCP Layer & Privacy`,
        type: "el-hairline-ai-mcp",
        durationInFrames: 300,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "AI Models + MCP + Privacy",
        subtitle: "Cabinet → Branches → Padlock",
        backgroundColor: "#FFFFFF",
      };
    case "el-hairline-industry-revolution":
      return {
        id,
        name: `Harness Development`,
        type: "el-hairline-industry-revolution",
        durationInFrames: 450,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "Enterprise AI Harness Development",
        subtitle: "Exploded → Laptop → Terminal → Format → Riffle",
        backgroundColor: "#FFFFFF",
      };
    case "el-platform-showcase":
      return {
        id,
        name: `AXGLYNNE Platform`,
        type: "el-platform-showcase",
        durationInFrames: 300,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "Saturated CRM & Legacy Systems",
        subtitle: "Endless message queue with no room for AI",
        backgroundColor: "#FFFFFF",
      };
    case "el-model-power-limits":
      return {
        id,
        name: `Powerful Models (But...)`,
        type: "el-model-power-limits",
        durationInFrames: 360,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "The Best Models on the Market",
        subtitle: "One by one (OpenAI, Anthropic, Google, X) + But it's not optimal",
        backgroundColor: "#FFFFFF",
      };
    case "el-imagine-premise":
      return {
        id,
        name: `Imagine the following...`,
        type: "el-imagine-premise",
        durationInFrames: 130,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "Imagine the following...",
        subtitle: "Introduction to the building and machinery analogy",
        backgroundColor: "#FFFFFF",
      };
    case "el-ax-brand":
      return {
        id,
        name: `2. AXGLYNNE Brand`,
        type: "el-ax-brand",
        durationInFrames: 130,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "AXGLYNNE",
        subtitle: "AXGLYNNE emerging through fog",
        backgroundColor: "#FFFFFF",
      };
    case "el-pillars":
      return {
        id,
        name: `3. Pillars`,
        type: "el-pillars",
        durationInFrames: 180,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "Corporate Pillars",
        subtitle: "AI engineering pillars wheel",
        backgroundColor: "#FFFFFF",
      };
    case "el-orbs":
      return {
        id,
        name: `2. AX_voice Orb`,
        type: "el-orbs",
        durationInFrames: 130,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "GLYNNE Voice Orb",
        subtitle: "3D geodesic sphere for AX_voice",
        backgroundColor: "#FFFFFF",
      };
    case "el-gallery":
      return {
        id,
        name: `3. Model Library`,
        type: "el-gallery",
        durationInFrames: 510,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "GLYNNE Open-Weights Library",
        subtitle: "Zoomed walkthrough of available models",
        backgroundColor: "#FFFFFF",
      };
    case "el-prompt":
      return {
        id,
        name: `4. Proposal & Visuals`,
        type: "el-prompt",
        durationInFrames: 140,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "Super-powerful tools for developers",
        subtitle: "Input bar",
        backgroundColor: "#FFFFFF",
      };
    case "el-api-gateway":
      return {
        id,
        name: `API Gateway Connection`,
        type: "el-api-gateway",
        durationInFrames: 490,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "Connect AI Directly to Your Projects",
        subtitle: "API Key creation and Python integration",
        backgroundColor: "#FAFAFA",
      };
    case "el-dev-models":
      return {
        id,
        name: `QLoRA Training`,
        type: "el-dev-models",
        durationInFrames: 120,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "You can train these models with QLoRA workflows",
        subtitle: "QLoRA Fine-Tuning",
        backgroundColor: "#FFFFFF",
      };
    case "el-studio-boot":
      return {
        id,
        name: `6. QLoRA Studio Boot`,
        type: "el-studio-boot",
        durationInFrames: 150,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "GLYNNE AI STUDIO",
        subtitle: "Node initialization, VRAM, and QLoRA kernels",
        backgroundColor: "#FFFFFF",
      };
    case "el-qlora-builder":
      return {
        id,
        name: `7. Train, Tune & Deploy`,
        type: "el-qlora-builder",
        durationInFrames: 235,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "Train, tune, and deploy.",
        subtitle: "Model, dataset, and QLoRA Terminal Studio selection",
        backgroundColor: "#FFFFFF",
      };
    case "el-ax-chat":
      return {
        id,
        name: `8. AX Platform Chat`,
        type: "el-ax-chat",
        durationInFrames: 556,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "AX Platform Chat",
        subtitle: "Technical conversation with the trained model",
        backgroundColor: "#FFFFFF",
      };
    case "el-governance-flow":
      return {
        id,
        name: `9. Flow & Ecosystem`,
        type: "el-governance-flow",
        durationInFrames: 316,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "AX Governance & Ecosystem",
        subtitle: "Pipeline, circular orbit, Claude, Ollama, and LM Studio",
        backgroundColor: "#FFFFFF",
      };
    case "el-outro":
      return {
        id,
        name: `GLYNNE Outro`,
        type: "el-outro",
        durationInFrames: 115,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "GLYNNE — Enterprise AI Engineering",
        subtitle: "Closing with GLYNNE logo",
        backgroundColor: "#FFFFFF",
      };
    case "el-conversational":
      return {
        id,
        name: `5. QLoRA Fine-Tuning`,
        type: "el-conversational",
        durationInFrames: 1240,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "QLoRA Fine-Tuning",
        subtitle: "Studio Boot and full QLoRA workflow",
        backgroundColor: "#FFFFFF",
      };
    case "el-doks-showcase":
      return {
        id,
        name: `9. GLYNNE — AI Architecture`,
        type: "el-doks-showcase",
        durationInFrames: 350,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "GLYNNE — How it builds your operation",
        subtitle: "Showcase: AI Query and MCP Orchestration",
        backgroundColor: "#FFFFFF",
      };
    case "el-doks-part-1":
      return {
        id,
        name: `9A. GLYNNE — Hero & Search`,
        type: "el-doks-part-1",
        durationInFrames: 142,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "GLYNNE — AI Engineering",
        subtitle: "Hero and stacked cards with AI query",
        backgroundColor: "#FFFFFF",
      };
    case "el-doks-part-2":
      return {
        id,
        name: `9B. GLYNNE — AI Chat Flow`,
        type: "el-doks-part-2",
        durationInFrames: 100,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "How GLYNNE builds your operation",
        subtitle: "AI response and axglynne.com platform",
        backgroundColor: "#FFFFFF",
      };
    case "el-doks-part-3":
      return {
        id,
        name: `9C. GLYNNE — The Future of Your Company`,
        type: "el-doks-part-3",
        durationInFrames: 114,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "The future of your company is already here",
        subtitle: "Closing with GLYNNE",
        backgroundColor: "#FFFFFF",
      };
  }
}

export const INITIAL_VIDEO_PROJECT: VideoProject = {
  id: "project-glynne-launch",
  name: "GLYNNE — Enterprise AI Engineering",
  resolution: "1080p",
  fps: 30,
  backgroundColor: "#FFFFFF",
  accentColor: "#111111",
  secondaryColor: "#737373",
  scenes: [
    {
      id: "scene-el-1",
      name: "1",
      type: "el-intro",
      durationInFrames: 353,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "GLYNNE — Enterprise AI Engineering",
      subtitle: "AI architecture, fast and free",
      backgroundColor: "#FFFFFF",
    },
    {
      id: "scene-el-platform-showcase",
      name: "2",
      type: "el-platform-showcase",
      durationInFrames: 473,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "Cluttered Workflows & Endless Queue",
      subtitle: "High operating costs and zero independence",
      backgroundColor: "#FFFFFF",
    },
    {
      id: "scene-el-model-power-limits",
      name: "3",
      type: "el-model-power-limits",
      durationInFrames: 696,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "Benchmarks vs Exclusive Tools",
      subtitle: "Do you need the strongest model or exclusive software for AI?",
      backgroundColor: "#FFFFFF",
    },
    {
      id: "scene-el-benchmark-bars",
      name: "4",
      type: "el-benchmark-bars",
      durationInFrames: 481,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "External Cost & Dependency",
      subtitle: "Segmented benchmark comparison",
      backgroundColor: "#FFFFFF",
    },
    {
      id: "scene-el-imagine-premise",
      name: "5",
      type: "el-imagine-premise",
      durationInFrames: 195,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "Picture this scenario...",
      subtitle: "Introduction to the plant analogy",
      backgroundColor: "#FFFFFF",
    },
    {
      id: "scene-el-hairline-map-1",
      name: "6",
      type: "el-hairline-map-1",
      durationInFrames: 611,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "Design, Alignment & Build",
      subtitle: "Loupe → Relay → Terrain → Phosphor",
      backgroundColor: "#FFFFFF",
    },
    {
      id: "scene-el-terrain-building",
      name: "7",
      type: "el-terrain-building",
      durationInFrames: 417,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "Facility Ready & Team Enters",
      subtitle: "Building complete and specialists enter",
      backgroundColor: "#FFFFFF",
    },
    {
      id: "scene-el-hairline-map-2",
      name: "8",
      type: "el-hairline-map-2",
      durationInFrames: 511,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "Resources & Unified Flow",
      subtitle: "Turntable → Slow + Elevator",
      backgroundColor: "#FFFFFF",
    },
    {
      id: "scene-el-4",
      name: "9",
      type: "el-prompt",
      durationInFrames: 504,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "Wiring AI into Your Daily Workflow",
      subtitle: "Tailored to your internal rules and core systems",
      backgroundColor: "#FFFFFF",
    },
    {
      id: "scene-el-doks-part-1",
      name: "10",
      type: "el-doks-part-1",
      durationInFrames: 492,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "Harness — The Full AI Lifecycle",
      subtitle: "The ecosystem where AI lives and executes",
      backgroundColor: "#FFFFFF",
    },
    {
      id: "scene-el-hairline-industry-revolution",
      name: "11",
      type: "el-hairline-industry-revolution",
      durationInFrames: 798,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "Custom Architecture vs Generic Console",
      subtitle: "Exploded → Laptop → Terminal → Format → Riffle",
      backgroundColor: "#FFFFFF",
    },
    {
      id: "scene-el-outro",
      name: "12",
      type: "el-outro",
      durationInFrames: 132,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "GLYNNE — Enterprise AI Engineering",
      subtitle: "Closing with GLYNNE logo",
      backgroundColor: "#FFFFFF",
    },
  ],
};
