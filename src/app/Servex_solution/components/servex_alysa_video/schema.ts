import type { ResolutionPresetId, SupportedFps } from "./config";

export type SceneType =
  | "el-intro"
  | "el-servex-evolution"
  | "el-configura-bridge"
  | "el-cet-gap"
  | "el-cet-pain"
  | "el-scale-wall"
  | "el-industry-race"
  | "el-hasta-hoy"
  | "el-alysa-reveal"
  | "el-alysa-arch"
  | "el-alysa-workflow"
  | "el-copilot-hero"
  | "el-servex-login"
  | "el-copilot-why"
  | "el-alysa-chat"
  | "el-alysa-ingest"
  | "el-alysa-matrix-click"
  | "el-alysa-matrix"
  | "el-alysa-matrix-zoom"
  | "el-alysa-excel-or-chat"
  | "el-alysa-editor"
  | "el-alysa-live-edit"
  | "el-alysa-rest-handled"
  | "el-alysa-pre-audit"
  | "el-alysa-final-inject"
  | "el-alysa-deliverables"
  | "el-alysa-pdf-mac"
  | "el-alysa-process-library"
  | "el-xml-injected-dark"
  | "el-xml-tour"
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
  | "el-copilot-philosophy"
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
        name: `1. Intro SERVEX`,
        type: "el-intro",
        durationInFrames: 240,
        transition: index === 0 ? "none" : "fade",
        transitionDurationInFrames: index === 0 ? 0 : 10,
        title: "SERVEX — Contract Furniture Digital Engineering",
        subtitle: "SERVEX logo + orbital ecosystem",
        backgroundColor: "#FFFFFF",
      };
    case "el-servex-evolution":
      return {
        id,
        name: `2. SERVEX Evolution`,
        type: "el-servex-evolution",
        durationInFrames: 450,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "From Design Firm to Technology Company",
        subtitle: "Leadership since 2004 and vision to change the rules of the game",
        backgroundColor: "#FFFFFF",
      };
    case "el-configura-bridge":
      return {
        id,
        name: `3. Configura Alliance`,
        type: "el-configura-bridge",
        durationInFrames: 450,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "Servex × Configura — Everything Depends on One File",
        subtitle: "How the CET ecosystem works and OFDA XML overview",
        backgroundColor: "#FFFFFF",
      };
    case "el-cet-gap":
      return {
        id,
        name: `5. CET Limit`,
        type: "el-cet-gap",
        durationInFrames: 270,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "CET Tools — They Fall Short",
        subtitle: "Bridge to the Catalogue Creator bottleneck demo",
        backgroundColor: "#FFFFFF",
      };
    case "el-cet-pain":
      return {
        id,
        name: `6. CET Legacy UI`,
        type: "el-cet-pain",
        durationInFrames: 600,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "CET Catalogue Creator — Manual Process",
        subtitle: "Slow loading, filters, and crash-prone manual editing",
        backgroundColor: "#F4F5F7",
      };
    case "el-scale-wall":
      return {
        id,
        name: `7. Operational Wall`,
        type: "el-scale-wall",
        durationInFrames: 270,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "Efficient at Small Scale, Blocked When Growing",
        subtitle: "Bridge to the race for teams and contracts",
        backgroundColor: "#FFFFFF",
      };
    case "el-industry-race":
      return {
        id,
        name: `8. Scale Race`,
        type: "el-industry-race",
        durationInFrames: 390,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "The Industry Scaling Problem",
        subtitle: "More staff for more catalogs and high-value contracts",
        backgroundColor: "#FFFFFF",
      };
    case "el-hasta-hoy":
      return {
        id,
        name: `9. Until Today!`,
        type: "el-hasta-hoy",
        durationInFrames: 150,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "Until today!",
        subtitle: "Dramatic dark-theme cut",
        backgroundColor: "#070709",
      };
    case "el-alysa-reveal":
      return {
        id,
        name: `10. Introducing ALYSA`,
        type: "el-alysa-reveal",
        durationInFrames: 240,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "Introducing Our New Talent — ALYSA",
        subtitle: "Dark-theme orbital reveal of ALYSA",
        backgroundColor: "#070709",
      };
    case "el-alysa-arch":
      return {
        id,
        name: `11. ALYSA Architecture · MCP`,
        type: "el-alysa-arch",
        durationInFrames: 450,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "ALYSA × MCP × SERVEXCOPILOT",
        subtitle: "Multiple AIs connected via MCP to the exact tool harness",
        backgroundColor: "#070709",
      };
    case "el-alysa-workflow":
      return {
        id,
        name: `12. ALYSA Workflow`,
        type: "el-alysa-workflow",
        durationInFrames: 480,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "How ALYSA Works Step by Step",
        subtitle: "From original XML to certified XML in dark theme",
        backgroundColor: "#070709",
      };
    case "el-copilot-hero":
      return {
        id,
        name: `13. Welcome to SERVEXCOPILOT`,
        type: "el-copilot-hero",
        durationInFrames: 330,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "Welcome to SERVEXCOPILOT",
        subtitle: "Light-theme Next-Gen Orchestration Hero showcase",
        backgroundColor: "#FFFFFF",
      };
    case "el-servex-login":
      return {
        id,
        name: `14. SERVEX AI Login`,
        type: "el-servex-login",
        durationInFrames: 360,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "Access SERVEX AI Platform",
        subtitle: "Microsoft SSO corporate portal (@servex-us.com)",
        backgroundColor: "#E5E7EA",
      };
    case "el-copilot-why":
      return {
        id,
        name: `15. Why Copilot`,
        type: "el-copilot-why",
        durationInFrames: 300,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "Why It's Called Copilot",
        subtitle: "Understands every step and executes everything AI-assisted inside chat",
        backgroundColor: "#070709",
      };
    case "el-alysa-chat":
      return {
        id,
        name: `16. ALYSA Chat (Dark)`,
        type: "el-alysa-chat",
        durationInFrames: 570,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "ALYSA Chat — Servex Copilot",
        subtitle: "Real dark-theme interaction with ALYSA",
        backgroundColor: "#060608",
      };
    case "el-alysa-ingest":
      return {
        id,
        name: `17. XML Ingestion & Audit`,
        type: "el-alysa-ingest",
        durationInFrames: 840,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "Universal CET Destructuring & Audit",
        subtitle: "7 MCP subprocesses in RAM, 5 audit pop-outs, Preview XML in Matrix, and universal compatibility",
        backgroundColor: "#060608",
      };
    case "el-alysa-matrix-click":
      return {
        id,
        name: `18. Preview XML in Matrix`,
        type: "el-alysa-matrix-click",
        durationInFrames: 240,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "Preview XML in Matrix → /exportCETcsv",
        subtitle: "Click on Preview XML in Matrix and matrix request to the engine",
        backgroundColor: "#060608",
      };
    case "el-alysa-matrix":
      return {
        id,
        name: `19. Vector Matrix (Zero-Export)`,
        type: "el-alysa-matrix",
        durationInFrames: 270,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "Export Data Client — Live Vector Matrix",
        subtitle: "XML structured into an in-memory editable matrix with zero exports",
        backgroundColor: "#060608",
      };
    case "el-alysa-matrix-zoom":
      return {
        id,
        name: `20. Access Edit & Update`,
        type: "el-alysa-matrix-zoom",
        durationInFrames: 270,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "Edit & Update — Full AI Engine Access",
        subtitle: "Zoom into Edit & Update button to open the live editor panel",
        backgroundColor: "#060608",
      };
    case "el-alysa-excel-or-chat":
      return {
        id,
        name: `21. Excel or Chat with ALYSA`,
        type: "el-alysa-excel-or-chat",
        durationInFrames: 300,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "Simply work like in Excel, or tell ALYSA what to do",
        subtitle: "Bridge to AI-assisted live editing",
        backgroundColor: "#070709",
      };
    case "el-alysa-editor":
      return {
        id,
        name: `21. Catalog Matrix Live Editor`,
        type: "el-alysa-editor",
        durationInFrames: 330,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "Catalog Matrix Live Editor — Execution Panel",
        subtitle: "Full interactive table on the left + Alysa MCP & RAG on the right",
        backgroundColor: "#060608",
      };
    case "el-alysa-live-edit":
      return {
        id,
        name: `22. Live Editing with ALYSA`,
        type: "el-alysa-live-edit",
        durationInFrames: 1020,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "Live Editing — MCP Filters & Bulk Adjustments",
        subtitle: "Filter -FG (11) → +8% → Filter >$600 (35) → +$3 USD → Modified (44)",
        backgroundColor: "#060608",
      };
    case "el-alysa-rest-handled":
      return {
        id,
        name: `23. ALYSA Handles the Rest`,
        type: "el-alysa-rest-handled",
        durationInFrames: 300,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "The most critical part is editing — ALYSA handles the rest for you",
        subtitle: "Bridge to pre-audit, comparison, and automatic injection",
        backgroundColor: "#070709",
      };
    case "el-alysa-pre-audit":
      return {
        id,
        name: `24. Pre-Audit & XML Comparison`,
        type: "el-alysa-pre-audit",
        durationInFrames: 420,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "XML Pre-Audit — Pre-Comparison Confirmation",
        subtitle: "Clear filter → Run Comparison → 44 List Price · 22 Option Prices → Confirm",
        backgroundColor: "#060608",
      };
    case "el-alysa-final-inject":
      return {
        id,
        name: `25. Final Audit & XML Injection`,
        type: "el-alysa-final-inject",
        durationInFrames: 690,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "Comparative Audit & Certified XML Injection",
        subtitle: "/executeProcess → 108 discrepancies → 100% Safe Catalog → Inject into XML → 4 deliverables",
        backgroundColor: "#060608",
      };
    case "el-alysa-deliverables":
      return {
        id,
        name: `26. Certified Deliverables`,
        type: "el-alysa-deliverables",
        durationInFrames: 600,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "4 Certified Deliverables (.XML · .XLSX · .CSV · .PDF)",
        subtitle: "CET catalog, operational Excel, client change CSV, and full executive PDF",
        backgroundColor: "#060608",
      };
    case "el-alysa-pdf-mac":
      return {
        id,
        name: `27. macOS PDF Review`,
        type: "el-alysa-pdf-mac",
        durationInFrames: 600,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "SERVEX_Audit_Report_WBS.pdf — macOS Preview",
        subtitle: "Real walkthrough of the 8-page client executive audit report",
        backgroundColor: "#0B0C10",
      };
    case "el-alysa-process-library":
      return {
        id,
        name: `28. Process & Catalog Library`,
        type: "el-alysa-process-library",
        durationInFrames: 540,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "Process & Catalog History (11 Processes)",
        subtitle: "All catalogs saved in their exact state (Completed, Audited, Ingested) + PROC #8 Dossier",
        backgroundColor: "#060608",
      };
    case "el-xml-injected-dark":
      return {
        id,
        name: `29. Injected XML · Harness AI`,
        type: "el-xml-injected-dark",
        durationInFrames: 540,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "Structured Injection by Harness AI — CET Ready",
        subtitle: "Dark mirror of Scene 4: 108 changes injected into the XML tree for direct CET upload",
        backgroundColor: "#070709",
      };
    case "el-xml-tour":
      return {
        id,
        name: `4. CET XML Tour`,
        type: "el-xml-tour",
        durationInFrames: 600,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "How a CET OFDA XML Catalog Works",
        subtitle: "Guided commercial walkthrough of WBS.XML",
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
    case "el-copilot-philosophy":
      return {
        id,
        name: `Philosophy · Exclusive Copilot`,
        type: "el-copilot-philosophy",
        durationInFrames: 240,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "Not a replacement. Your exclusive copilot.",
        subtitle: "The machine absorbs operational noise; you keep the judgment, calm, and vision.",
        backgroundColor: "#070709",
      };
    case "el-outro":
      return {
        id,
        name: `GLYNNE Outro`,
        type: "el-outro",
        durationInFrames: 180,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "GLYNNE — Enterprise AI Engineering",
        subtitle: "Closing with GLYNNE logo",
        backgroundColor: "#070709",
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
      name: "1. Intro SERVEX",
      type: "el-intro",
      durationInFrames: 485,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "SERVEX — Digital Catalog Leadership",
      subtitle: "SERVEX logo + orbital ecosystem (Dark)",
      backgroundColor: "#070709",
    },
    {
      id: "scene-el-alysa-reveal",
      name: "10. Introducing ALYSA",
      type: "el-alysa-reveal",
      durationInFrames: 508,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "Introducing Our New Talent — ALYSA",
      subtitle: "White ALYSA logo + dark-theme orbital ecosystem",
      backgroundColor: "#070709",
    },
    {
      id: "scene-el-alysa-arch",
      name: "11. ALYSA Architecture · MCP",
      type: "el-alysa-arch",
      durationInFrames: 672,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "ALYSA × MCP × SERVEXCOPILOT",
      subtitle: "Multiple AIs connected via Model Context Protocol to the exact tool harness",
      backgroundColor: "#070709",
    },
    {
      id: "scene-el-alysa-workflow",
      name: "12. ALYSA Workflow",
      type: "el-alysa-workflow",
      durationInFrames: 485,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "How ALYSA Works Step by Step",
      subtitle: "You ask for what you need and ALYSA destructures, builds, audits, and injects the entire XML",
      backgroundColor: "#070709",
    },
    {
      id: "scene-el-copilot-hero",
      name: "13. Welcome to SERVEXCOPILOT",
      type: "el-copilot-hero",
      durationInFrames: 474,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "Welcome to SERVEXCOPILOT",
      subtitle: "Next-Gen Orchestration: Servex Copilot & Command Engine + Sign In click",
      backgroundColor: "#FFFFFF",
    },
    {
      id: "scene-el-servex-login",
      name: "14. SERVEX AI Login",
      type: "el-servex-login",
      durationInFrames: 453,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "Access SERVEX AI Platform",
      subtitle: "Microsoft SSO corporate login (@servex-us.com) + security modal",
      backgroundColor: "#E5E7EA",
    },
    {
      id: "scene-el-copilot-why",
      name: "15. Why Copilot",
      type: "el-copilot-why",
      durationInFrames: 484,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "Why It's Called Copilot",
      subtitle: "Understands every step and executes everything AI-assisted inside chat",
      backgroundColor: "#070709",
    },
    {
      id: "scene-el-alysa-chat",
      name: "16. ALYSA Chat (Dark)",
      type: "el-alysa-chat",
      durationInFrames: 570,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "ALYSA Chat — Servex Copilot",
      subtitle: "Real dark-theme conversation with ALYSA + final message highlight",
      backgroundColor: "#060608",
    },
    {
      id: "scene-el-alysa-ingest",
      name: "17. XML Ingestion & Audit",
      type: "el-alysa-ingest",
      durationInFrames: 840,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "Universal CET Destructuring & Audit",
      subtitle: "7-step MCP pipeline + one-by-one central pop-out of the 5 audit sections (12:46)",
      backgroundColor: "#060608",
    },
    {
      id: "scene-el-alysa-matrix-click",
      name: "18. Preview XML in Matrix",
      type: "el-alysa-matrix-click",
      durationInFrames: 257,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "Preview XML in Matrix → /exportCETcsv",
      subtitle: "Click on Preview XML in Matrix and matrix load from the engine",
      backgroundColor: "#060608",
    },
    {
      id: "scene-el-alysa-matrix",
      name: "19. Vector Matrix (Zero-Export)",
      type: "el-alysa-matrix",
      durationInFrames: 465,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "Export Data Client — Live Vector Matrix",
      subtitle: "XML structured as an in-memory editable matrix with zero exports",
      backgroundColor: "#060608",
    },
    {
      id: "scene-el-alysa-matrix-zoom",
      name: "20. Access Edit & Update",
      type: "el-alysa-matrix-zoom",
      durationInFrames: 270,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "Edit & Update — Full AI Engine Access",
      subtitle: "Zoom into Edit & Update button to enter the live editor panel",
      backgroundColor: "#060608",
    },
    {
      id: "scene-el-alysa-excel-or-chat",
      name: "21. Excel or Chat with ALYSA",
      type: "el-alysa-excel-or-chat",
      durationInFrames: 398,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "Simply work like in Excel, or tell ALYSA what to do",
      subtitle: "Bridge to AI-assisted live editing",
      backgroundColor: "#070709",
    },
    {
      id: "scene-el-alysa-live-edit",
      name: "22. Live Editing with ALYSA",
      type: "el-alysa-live-edit",
      durationInFrames: 1020,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "Live Editing — MCP Filters & Bulk Adjustments",
      subtitle: "Filter -FG (11) → +8% → Filter >$600 (35) → +$3 USD → Modified (44)",
      backgroundColor: "#060608",
    },
    {
      id: "scene-el-alysa-rest-handled",
      name: "23. ALYSA Handles the Rest",
      type: "el-alysa-rest-handled",
      durationInFrames: 352,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "The most critical part is editing — ALYSA handles the rest for you",
      subtitle: "Bridge to pre-audit, comparison, and automatic injection",
      backgroundColor: "#070709",
    },
    {
      id: "scene-el-alysa-pre-audit",
      name: "24. Pre-Audit & XML Comparison",
      type: "el-alysa-pre-audit",
      durationInFrames: 481,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "XML Pre-Audit — Pre-Comparison Confirmation",
      subtitle: "Clear filter → Run Comparison → PRE-AUDIT Modal (44 List Price · 22 Option Prices) → Confirm",
      backgroundColor: "#060608",
    },
    {
      id: "scene-el-alysa-final-inject",
      name: "25. Final Audit & XML Injection",
      type: "el-alysa-final-inject",
      durationInFrames: 690,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "Comparative Audit & Certified XML Injection",
      subtitle: "/executeProcess → 108 discrepancies → 100% Safe Catalog → XML Injection → 4 deliverables",
      backgroundColor: "#060608",
    },
    {
      id: "scene-el-alysa-deliverables",
      name: "26. Certified Deliverables",
      type: "el-alysa-deliverables",
      durationInFrames: 600,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "4 Certified Deliverables (.XML · .XLSX · .CSV · .PDF)",
      subtitle: "Updated CET catalog, working Excel, client change CSV, and executive PDF",
      backgroundColor: "#060608",
    },
    {
      id: "scene-el-alysa-pdf-mac",
      name: "27. macOS PDF Review",
      type: "el-alysa-pdf-mac",
      durationInFrames: 600,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "SERVEX_Audit_Report_WBS.pdf — macOS Preview",
      subtitle: "Walkthrough of the 8 actual pages of the executive audit report delivered to the client",
      backgroundColor: "#0B0C10",
    },
    {
      id: "scene-el-alysa-process-library",
      name: "28. Process & Catalog Library",
      type: "el-alysa-process-library",
      durationInFrames: 540,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "Process & Catalog History — Active RLS Vault",
      subtitle: "Persistent library with all catalogs in the exact state they were left + PROC #8 Dossier",
      backgroundColor: "#060608",
    },
    {
      id: "scene-el-xml-injected-dark",
      name: "29. Injected XML · Harness AI",
      type: "el-xml-injected-dark",
      durationInFrames: 540,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "Structured Injection by Harness AI — CET Ready",
      subtitle: "Dark mirror of Scene 4: every change injected into XML for direct upload to CET Designer",
      backgroundColor: "#070709",
    },
    {
      id: "scene-el-copilot-philosophy",
      name: "30. Philosophy · Exclusive Copilot",
      type: "el-copilot-philosophy",
      durationInFrames: 453,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "Not a replacement. Your exclusive copilot.",
      subtitle: "The machine absorbs operational noise; you keep the judgment, calm, and vision.",
      backgroundColor: "#070709",
    },
    {
      id: "scene-el-outro",
      name: "31. GLYNNE Outro",
      type: "el-outro",
      durationInFrames: 243,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "GLYNNE — Enterprise AI Engineering",
      subtitle: "Closing with GLYNNE logo",
      backgroundColor: "#070709",
    },
  ],
};
