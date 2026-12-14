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
        subtitle: "Logo GLYNNE, rápido y libre",
        backgroundColor: "#FFFFFF",
      };
    case "el-benchmark-bars":
      return {
        id,
        name: `Comparativa B2B (Barras)`,
        type: "el-benchmark-bars",
        durationInFrames: 240,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "GLYNNE — 100 % Automatización Integral",
        subtitle: "Comparativa de barras segmentadas estilo benchmark",
        backgroundColor: "#FFFFFF",
      };
    case "el-hairline-map-1":
      return {
        id,
        name: `Mapa 1: Análisis & Terreno`,
        type: "el-hairline-map-1",
        durationInFrames: 440,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "Planeación, Conexión y Terreno",
        subtitle: "Loupe → Relay → Terrain → Phosphor",
        backgroundColor: "#FFFFFF",
      };
    case "el-hairline-map-2":
      return {
        id,
        name: `Mapa 2: Maquinaria & Flujo`,
        type: "el-hairline-map-2",
        durationInFrames: 260,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "Equipamiento y Maquinaria",
        subtitle: "Turntable → Slow + Elevator",
        backgroundColor: "#FFFFFF",
      };
    case "el-terrain-building":
      return {
        id,
        name: `Edificio (Sin Operadores)`,
        type: "el-terrain-building",
        durationInFrames: 340,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "Infraestructura & Edificio IA",
        subtitle: "Terreno, edificio y entrada de operadores",
        backgroundColor: "#FFFFFF",
      };
    case "el-hairline-ai-mcp":
      return {
        id,
        name: `IA, Capa MCP & Privacidad`,
        type: "el-hairline-ai-mcp",
        durationInFrames: 300,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "Modelos IA + MCP + Privacidad",
        subtitle: "Cabinet → Branches → Padlock",
        backgroundColor: "#FFFFFF",
      };
    case "el-hairline-industry-revolution":
      return {
        id,
        name: `Desarrollo de Harness`,
        type: "el-hairline-industry-revolution",
        durationInFrames: 450,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "Desarrollo de Harness para IA Empresarial",
        subtitle: "Exploded → Laptop → Terminal → Format → Riffle",
        backgroundColor: "#FFFFFF",
      };
    case "el-platform-showcase":
      return {
        id,
        name: `Plataforma AXGLYNNE`,
        type: "el-platform-showcase",
        durationInFrames: 300,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "CRM Saturado & Sistemas Obsoletos",
        subtitle: "Cola infinita de mensajes sin cabida para IA",
        backgroundColor: "#FFFFFF",
      };
    case "el-model-power-limits":
      return {
        id,
        name: `Modelos Potentes (Pero...)`,
        type: "el-model-power-limits",
        durationInFrames: 360,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "Los Mejores Modelos del Mercado",
        subtitle: "Uno por uno (OpenAI, Anthropic, Google, X) + Pero no es óptimo",
        backgroundColor: "#FFFFFF",
      };
    case "el-imagine-premise":
      return {
        id,
        name: `Imagina lo siguiente...`,
        type: "el-imagine-premise",
        durationInFrames: 130,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "Imagina lo siguiente...",
        subtitle: "Introducción a la analogía del edificio y la maquinaria",
        backgroundColor: "#FFFFFF",
      };
    case "el-ax-brand":
      return {
        id,
        name: `2. Marca AXGLYNNE`,
        type: "el-ax-brand",
        durationInFrames: 130,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "AXGLYNNE",
        subtitle: "Aparición de AXGLYNNE entre niebla",
        backgroundColor: "#FFFFFF",
      };
    case "el-pillars":
      return {
        id,
        name: `3. Pilares`,
        type: "el-pillars",
        durationInFrames: 180,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "Pilares Corporativos",
        subtitle: "Ruleta de pilares de ingeniería IA",
        backgroundColor: "#FFFFFF",
      };
    case "el-orbs":
      return {
        id,
        name: `2. Orb AX_voice`,
        type: "el-orbs",
        durationInFrames: 130,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "GLYNNE Voice Orb",
        subtitle: "Esfera geodésica 3D de AX_voice",
        backgroundColor: "#FFFFFF",
      };
    case "el-gallery":
      return {
        id,
        name: `3. Biblioteca de Modelos`,
        type: "el-gallery",
        durationInFrames: 510,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "GLYNNE Open-Weights Library",
        subtitle: "Recorrido con zoom por los modelos disponibles",
        backgroundColor: "#FFFFFF",
      };
    case "el-prompt":
      return {
        id,
        name: `4. Propuesta & Visuales`,
        type: "el-prompt",
        durationInFrames: 140,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "Herramientas súper poderosas para desarrolladores",
        subtitle: "Barra de entrada",
        backgroundColor: "#FFFFFF",
      };
    case "el-api-gateway":
      return {
        id,
        name: `Conexión API Gateway`,
        type: "el-api-gateway",
        durationInFrames: 490,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "Conecta IA Directo a tus Proyectos",
        subtitle: "Creación de API Key e integración en Python",
        backgroundColor: "#FAFAFA",
      };
    case "el-dev-models":
      return {
        id,
        name: `Entrenamiento QLoRA`,
        type: "el-dev-models",
        durationInFrames: 120,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "Puedes entrenar estos modelos con procesos QLoRA",
        subtitle: "Fine-Tuning QLoRA",
        backgroundColor: "#FFFFFF",
      };
    case "el-studio-boot":
      return {
        id,
        name: `6. Boot Studio QLoRA`,
        type: "el-studio-boot",
        durationInFrames: 150,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "ESTUDIO DE IA GLYNNE",
        subtitle: "Inicialización del nodo, VRAM y kernels QLoRA",
        backgroundColor: "#FFFFFF",
      };
    case "el-qlora-builder":
      return {
        id,
        name: `7. Entrena, Ajusta y Despliega`,
        type: "el-qlora-builder",
        durationInFrames: 235,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "Entrena, ajusta, y despliega.",
        subtitle: "Selección de modelo, dataset y Terminal Studio QLoRA",
        backgroundColor: "#FFFFFF",
      };
    case "el-ax-chat":
      return {
        id,
        name: `8. Chat Plataforma AX`,
        type: "el-ax-chat",
        durationInFrames: 556,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "Chat Plataforma AX",
        subtitle: "Conversación técnica con el modelo entrenado",
        backgroundColor: "#FFFFFF",
      };
    case "el-governance-flow":
      return {
        id,
        name: `9. Flujo & Ecosistema`,
        type: "el-governance-flow",
        durationInFrames: 316,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "AX Governance & Ecosistema",
        subtitle: "Pipeline, órbita circular, Claude, Ollama y LM Studio",
        backgroundColor: "#FFFFFF",
      };
    case "el-outro":
      return {
        id,
        name: `Cierre GLYNNE`,
        type: "el-outro",
        durationInFrames: 115,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "GLYNNE — Enterprise AI Engineering",
        subtitle: "Cierre con logo GLYNNE",
        backgroundColor: "#FFFFFF",
      };
    case "el-conversational":
      return {
        id,
        name: `5. Fine-Tuning QLoRA`,
        type: "el-conversational",
        durationInFrames: 1240,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "Fine-Tuning QLoRA",
        subtitle: "Boot Studio y flujo QLoRA completo",
        backgroundColor: "#FFFFFF",
      };
    case "el-doks-showcase":
      return {
        id,
        name: `9. GLYNNE — Arquitectura IA`,
        type: "el-doks-showcase",
        durationInFrames: 350,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "GLYNNE — Cómo construye tu operación",
        subtitle: "Showcase: Consulta IA y Orquestación MCP",
        backgroundColor: "#FFFFFF",
      };
    case "el-doks-part-1":
      return {
        id,
        name: `9A. GLYNNE — Hero & Búsqueda`,
        type: "el-doks-part-1",
        durationInFrames: 142,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "GLYNNE — Ingeniería IA",
        subtitle: "Hero y tarjetas apiladas con consulta IA",
        backgroundColor: "#FFFFFF",
      };
    case "el-doks-part-2":
      return {
        id,
        name: `9B. GLYNNE — Flujo de Chat IA`,
        type: "el-doks-part-2",
        durationInFrames: 100,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "Cómo GLYNNE construye tu operación",
        subtitle: "Respuesta IA y plataforma axglynne.com",
        backgroundColor: "#FFFFFF",
      };
    case "el-doks-part-3":
      return {
        id,
        name: `9C. GLYNNE — El Futuro de tu Empresa`,
        type: "el-doks-part-3",
        durationInFrames: 114,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "El futuro de tu empresa ya está aquí",
        subtitle: "Cierre con GLYNNE",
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
