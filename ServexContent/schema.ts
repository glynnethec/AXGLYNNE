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
  | "el-servex-auto-pipeline"
  | "el-servex-pricebook-reconciler"
  | "el-servex-pricebook-upload"
  | "el-servex-pricebook-bridge"
  | "el-servex-pricebook-audit"
  | "el-servex-pricebook-execute"
  | "el-servex-pricebook-output"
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
        durationInFrames: 497,
        transition: index === 0 ? "none" : "fade",
        transitionDurationInFrames: index === 0 ? 0 : 10,
        title: "SERVEX — Contract Furniture Digital Engineering",
        subtitle: "Logo SERVEX + ecosistema orbital",
        backgroundColor: "#FFFFFF",
      };
    case "el-servex-evolution":
      return {
        id,
        name: `2. Evolución SERVEX`,
        type: "el-servex-evolution",
        durationInFrames: 503,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "De empresa de diseño a empresa tecnológica",
        subtitle: "Liderazgo desde 2004 y visión para cambiar las reglas del juego",
        backgroundColor: "#FFFFFF",
      };
    case "el-configura-bridge":
      return {
        id,
        name: `3. Alianza Configura`,
        type: "el-configura-bridge",
        durationInFrames: 472,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "Servex × Configura — Todo depende de un solo archivo",
        subtitle: "Cómo opera el ecosistema CET y presentación del OFDA XML",
        backgroundColor: "#FFFFFF",
      };
    case "el-cet-gap":
      return {
        id,
        name: `5. Límite de CET`,
        type: "el-cet-gap",
        durationInFrames: 338,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "Herramientas CET — Se quedan cortas",
        subtitle: "Puente hacia la demostración del cuello de botella en Catalogue Creator",
        backgroundColor: "#FFFFFF",
      };
    case "el-cet-pain":
      return {
        id,
        name: `6. CET Legacy UI`,
        type: "el-cet-pain",
        durationInFrames: 577,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "CET Catalogue Creator — Proceso Manual",
        subtitle: "Carga lenta, filtros y edición manual propensa a bloqueo",
        backgroundColor: "#F4F5F7",
      };
    case "el-scale-wall":
      return {
        id,
        name: `7. Muro Operativo`,
        type: "el-scale-wall",
        durationInFrames: 307,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "Eficiente a pequeña escala, bloqueado al crecer",
        subtitle: "Puente hacia la carrera de equipos y contratos",
        backgroundColor: "#FFFFFF",
      };
    case "el-industry-race":
      return {
        id,
        name: `8. Carrera de Escala`,
        type: "el-industry-race",
        durationInFrames: 278,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "El problema de escala en la industria",
        subtitle: "Más equipo para más catálogos y contratos de valor",
        backgroundColor: "#FFFFFF",
      };
    case "el-hasta-hoy":
      return {
        id,
        name: `9. Hasta hoy!`,
        type: "el-hasta-hoy",
        durationInFrames: 110,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "Hasta hoy!",
        subtitle: "Corte dramático en tema oscuro",
        backgroundColor: "#070709",
      };
    case "el-alysa-reveal":
      return {
        id,
        name: `10. Presentación ALYSA`,
        type: "el-alysa-reveal",
        durationInFrames: 520,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "Presentamos nuestro nuevo talento — ALYSA",
        subtitle: "Reveal orbital de ALYSA en tema oscuro",
        backgroundColor: "#070709",
      };
    case "el-alysa-arch":
      return {
        id,
        name: `11. Arquitectura ALYSA · MCP`,
        type: "el-alysa-arch",
        durationInFrames: 684,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "ALYSA × MCP × SERVEXCOPILOT",
        subtitle: "Múltiples IAs conectadas por MCP al harness de herramientas exactas",
        backgroundColor: "#070709",
      };
    case "el-alysa-workflow":
      return {
        id,
        name: `12. Flujo ALYSA`,
        type: "el-alysa-workflow",
        durationInFrames: 497,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "Cómo trabaja ALYSA paso a paso",
        subtitle: "Del XML original al XML certificado en tema oscuro",
        backgroundColor: "#070709",
      };
    case "el-copilot-hero":
      return {
        id,
        name: `13. Bienvenidos a SERVEXCOPILOT`,
        type: "el-copilot-hero",
        durationInFrames: 486,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "Bienvenidos a SERVEXCOPILOT",
        subtitle: "Presentación en tema claro del Hero Next-Gen Orchestration",
        backgroundColor: "#FFFFFF",
      };
    case "el-servex-login":
      return {
        id,
        name: `14. Login SERVEX AI`,
        type: "el-servex-login",
        durationInFrames: 465,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "Access SERVEX AI Platform",
        subtitle: "Portal corporativo SSO Microsoft (@servex-us.com)",
        backgroundColor: "#E5E7EA",
      };
    case "el-copilot-why":
      return {
        id,
        name: `15. Por qué Copilot`,
        type: "el-copilot-why",
        durationInFrames: 496,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "Por qué se llama Copilot",
        subtitle: "Entiende cada paso y ejecuta todo asistido por IA dentro del chat",
        backgroundColor: "#070709",
      };
    case "el-alysa-chat":
      return {
        id,
        name: `16. Chat ALYSA (Dark)`,
        type: "el-alysa-chat",
        durationInFrames: 496,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "Chat ALYSA — Servex Copilot",
        subtitle: "Interacción real en tema oscuro con ALYSA",
        backgroundColor: "#060608",
      };
    case "el-alysa-ingest":
      return {
        id,
        name: `17. Ingesta & Auditoría XML`,
        type: "el-alysa-ingest",
        durationInFrames: 543,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "Desestructuración y Auditoría Universal CET",
        subtitle: "7 subprocesos MCP en RAM, 5 pop-outs de auditoría, Preview XML in Matrix y compatibilidad universal",
        backgroundColor: "#060608",
      };
    case "el-alysa-matrix-click":
      return {
        id,
        name: `18. Preview XML in Matrix`,
        type: "el-alysa-matrix-click",
        durationInFrames: 269,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "Preview XML in Matrix → /exportCETcsv",
        subtitle: "Clic en Preview XML in Matrix y solicitud de matriz al motor",
        backgroundColor: "#060608",
      };
    case "el-alysa-matrix":
      return {
        id,
        name: `19. Matriz Vectorial (Zero-Export)`,
        type: "el-alysa-matrix",
        durationInFrames: 477,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "Export Data Client — Matriz Vectorial en Vivo",
        subtitle: "XML estructurado en matriz editable en memoria sin exportar nada",
        backgroundColor: "#060608",
      };
    case "el-alysa-matrix-zoom":
      return {
        id,
        name: `20. Acceso a Edit & Update`,
        type: "el-alysa-matrix-zoom",
        durationInFrames: 249,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "Edit & Update — Acceso total al motor IA",
        subtitle: "Zoom al botón Edit & Update para abrir el panel de edición en vivo",
        backgroundColor: "#060608",
      };
    case "el-alysa-excel-or-chat":
      return {
        id,
        name: `21. Excel o Chat con ALYSA`,
        type: "el-alysa-excel-or-chat",
        durationInFrames: 410,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "Simplemente operas como en Excel, o le dices a ALYSA qué hacer",
        subtitle: "Puente hacia la edición en vivo asistida por IA",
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
        title: "Catalog Matrix Live Editor — Panel de Ejecución",
        subtitle: "Tabla interactiva completa a la izquierda + Alysa MCP & RAG a la derecha",
        backgroundColor: "#060608",
      };
    case "el-alysa-live-edit":
      return {
        id,
        name: `22. Edición en Vivo con ALYSA`,
        type: "el-alysa-live-edit",
        durationInFrames: 839,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "Edición en Vivo — Filtros MCP & Ajustes Masivos",
        subtitle: "Filtro -FG (11) → +8% → Filtro >$600 (35) → +$3 USD → Modificados (44)",
        backgroundColor: "#060608",
      };
    case "el-alysa-rest-handled":
      return {
        id,
        name: `23. El resto lo hace ALYSA`,
        type: "el-alysa-rest-handled",
        durationInFrames: 364,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "La parte más crítica es la edición — el resto ALYSA lo hace por ti",
        subtitle: "Puente hacia la pre-auditoría, comparación e inyección automática",
        backgroundColor: "#070709",
      };
    case "el-alysa-pre-audit":
      return {
        id,
        name: `24. Pre-Auditoría & Comparación XML`,
        type: "el-alysa-pre-audit",
        durationInFrames: 493,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "Pre-Auditoría XML — Confirmación previa a la comparación",
        subtitle: "Limpiar filtro → Ejecutar Comparación → 44 List Price · 22 Option Prices → Confirmar",
        backgroundColor: "#060608",
      };
    case "el-alysa-final-inject":
      return {
        id,
        name: `25. Auditoría & Inyección XML Final`,
        type: "el-alysa-final-inject",
        durationInFrames: 566,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "Auditoría Comparativa & Inyección XML Certificada",
        subtitle: "/executeProcess → 108 discrepancias → 100% Safe Catalog → Inject into XML → 4 entregables",
        backgroundColor: "#060608",
      };
    case "el-alysa-deliverables":
      return {
        id,
        name: `26. Entregables Certificados`,
        type: "el-alysa-deliverables",
        durationInFrames: 536,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "4 Entregables Certificados (.XML · .XLSX · .CSV · .PDF)",
        subtitle: "Catálogo CET, Excel operativo, CSV de cambios para cliente y PDF ejecutivo completo",
        backgroundColor: "#060608",
      };
    case "el-alysa-pdf-mac":
      return {
        id,
        name: `27. Revisión del PDF en macOS`,
        type: "el-alysa-pdf-mac",
        durationInFrames: 354,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "SERVEX_Audit_Report_WBS.pdf — Vista Previa macOS",
        subtitle: "Recorrido real por las 8 páginas del reporte ejecutivo de auditoría para el cliente",
        backgroundColor: "#0B0C10",
      };
    case "el-alysa-process-library":
      return {
        id,
        name: `28. Biblioteca de Procesos & Catálogos`,
        type: "el-alysa-process-library",
        durationInFrames: 429,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "Historial de Procesos & Catálogos (11 Procesos)",
        subtitle: "Todos los catálogos guardados en su estado exacto (Terminado, Auditado, Ingresado) + Dossier PROC #8",
        backgroundColor: "#060608",
      };
    case "el-xml-injected-dark":
      return {
        id,
        name: `29. XML Inyectado · Harness AI`,
        type: "el-xml-injected-dark",
        durationInFrames: 385,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "Inyección Estructurada por Harness AI — Listo para CET",
        subtitle: "Espejo oscuro de Escena 4: 108 cambios inyectados en el árbol XML para subir directo a CET",
        backgroundColor: "#070709",
      };
    case "el-xml-tour":
      return {
        id,
        name: `4. Tour por el XML CET`,
        type: "el-xml-tour",
        durationInFrames: 541,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "Cómo funciona un catálogo OFDA XML de CET",
        subtitle: "Recorrido guiado y comercial por WBS.XML",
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
    case "el-copilot-philosophy":
      return {
        id,
        name: `Filosofía · Copiloto Exclusivo`,
        type: "el-copilot-philosophy",
        durationInFrames: 465,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "No es un reemplazo. Es tu copiloto exclusivo.",
        subtitle: "La máquina absorbe el ruido operativo; tú conservas el criterio, la calma y la visión.",
        backgroundColor: "#070709",
      };
    case "el-servex-auto-pipeline":
      return {
        id,
        type: "el-servex-auto-pipeline",
        name: "Servex Auto Pipeline (XML + Price List)",
        durationInFrames: 270,
        transition: "fade",
        transitionDurationInFrames: 18,
        backgroundColor: "#09090b",
        title: "ServexCopilot Auto Pipeline",
        subtitle: "Drop XML + Price List — everything else runs automatically",
      };
    case "el-servex-pricebook-reconciler":
      return {
        id,
        type: "el-servex-pricebook-reconciler",
        name: "Servex Pricebook Reconciler & XML Injection",
        durationInFrames: 480,
        transition: "fade",
        transitionDurationInFrames: 18,
        backgroundColor: "#060608",
        title: "Pricebook Compiler, Audit & XML Injection",
        subtitle: "Multi-file PDF/Excel/CSV ingestion, 96-SKU audit & certified CET XML output",
      };
    case "el-servex-pricebook-bridge":
      return {
        id,
        type: "el-servex-pricebook-bridge",
        name: "Puente · Price List Automático",
        durationInFrames: 300,
        transition: "none",
        transitionDurationInFrames: 0,
        backgroundColor: "#070709",
        title: "Cualquier Price List (Excel, PDF o CSV) — ALYSA ejecuta todo",
        subtitle: "Sube archivos separados o combinados y ALYSA se encarga hasta el XML final para CET",
      };
    case "el-servex-pricebook-upload":
      return {
        id,
        type: "el-servex-pricebook-upload",
        name: "Subir Price List (PDF / Excel / CSV)",
        durationInFrames: 270,
        transition: "none",
        transitionDurationInFrames: 0,
        backgroundColor: "#060608",
        title: "Pricebook Compiler — Carga Multi-Archivo",
        subtitle: "Dropzone + Finder + carga de múltiples archivos PDF, Excel o CSV",
      };
    case "el-servex-pricebook-audit":
      return {
        id,
        type: "el-servex-pricebook-audit",
        name: "Auditoría Pricebook & Matriz Actualizada",
        durationInFrames: 330,
        transition: "none",
        transitionDurationInFrames: 0,
        backgroundColor: "#060608",
        title: "Reconciliación & Tarjetas de Cambio",
        subtitle: "96 cambios detectados, Multi-File Merge y Export Data Client actualizado",
      };
    case "el-servex-pricebook-execute":
      return {
        id,
        type: "el-servex-pricebook-execute",
        name: "/executeProcess & Auditoría Comparativa",
        durationInFrames: 300,
        transition: "none",
        transitionDurationInFrames: 0,
        backgroundColor: "#060608",
        title: "Matrix Comparative & Heuristic Audit",
        subtitle: "96 discrepancias validadas y catálogo 100% seguro",
      };
    case "el-servex-pricebook-output":
      return {
        id,
        type: "el-servex-pricebook-output",
        name: "Inyección XML, Entregables & Matriz CET",
        durationInFrames: 300,
        transition: "none",
        transitionDurationInFrames: 0,
        backgroundColor: "#060608",
        title: "XML Catalog Updated & Certified Matrix",
        subtitle: "4 entregables (.XML, .XLSX, .CSV, .PDF) + Matriz CET + Soporte QR",
      };
    case "el-outro":
      return {
        id,
        name: `Cierre GLYNNE`,
        type: "el-outro",
        durationInFrames: 255,
        transition: "none",
        transitionDurationInFrames: 0,
        title: "GLYNNE — Enterprise AI Engineering",
        subtitle: "Cierre con logo GLYNNE",
        backgroundColor: "#070709",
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
      durationInFrames: 497,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "SERVEX — Liderazgo en Catálogos Digitales",
      subtitle: "Logo SERVEX + ecosistema orbital",
      backgroundColor: "#FFFFFF",
    },
    {
      id: "scene-el-servex-evolution",
      name: "2. Evolución SERVEX",
      type: "el-servex-evolution",
      durationInFrames: 503,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "De empresa de diseño a empresa tecnológica",
      subtitle: "Liderazgo desde 2004 y manifiesto para cambiar las reglas del juego",
      backgroundColor: "#FFFFFF",
    },
    {
      id: "scene-el-configura-bridge",
      name: "3. Alianza Configura",
      type: "el-configura-bridge",
      durationInFrames: 472,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "Servex × Configura — Todo depende de un solo archivo",
      subtitle: "Cómo opera el ecosistema CET y presentación del OFDA XML",
      backgroundColor: "#FFFFFF",
    },
    {
      id: "scene-el-xml-tour",
      name: "4. Tour por el XML CET",
      type: "el-xml-tour",
      durationInFrames: 541,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "Cómo funciona un catálogo OFDA XML de CET",
      subtitle: "Recorrido guiado y comercial por WBS.XML",
      backgroundColor: "#FFFFFF",
    },
    {
      id: "scene-el-cet-gap",
      name: "5. Límite de CET",
      type: "el-cet-gap",
      durationInFrames: 338,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "Herramientas CET — Se quedan cortas",
      subtitle: "CET Designer y Catalogue Creator frente a la escala operativa real",
      backgroundColor: "#FFFFFF",
    },
    {
      id: "scene-el-cet-pain",
      name: "6. CET Legacy UI",
      type: "el-cet-pain",
      durationInFrames: 577,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "CET Catalogue Creator — Proceso Manual",
      subtitle: "Apertura de .db3, tabla Products y edición manual en Features",
      backgroundColor: "#F4F5F7",
    },
    {
      id: "scene-el-scale-wall",
      name: "7. Muro Operativo",
      type: "el-scale-wall",
      durationInFrames: 307,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "Eficiente a pequeña escala, bloqueado al crecer",
      subtitle: "Cuando el volumen choca con el techo de los equipos manuales",
      backgroundColor: "#FFFFFF",
    },
    {
      id: "scene-el-industry-race",
      name: "8. Carrera de Escala",
      type: "el-industry-race",
      durationInFrames: 278,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "El problema de escala en la industria",
      subtitle: "Más equipo para más catálogos y contratos de mayor valor",
      backgroundColor: "#FFFFFF",
    },
    {
      id: "scene-el-hasta-hoy",
      name: "9. Hasta hoy!",
      type: "el-hasta-hoy",
      durationInFrames: 110,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "Hasta hoy!",
      subtitle: "Corte dramático en tema oscuro",
      backgroundColor: "#070709",
    },
    {
      id: "scene-el-alysa-reveal",
      name: "10. Presentación ALYSA",
      type: "el-alysa-reveal",
      durationInFrames: 520,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "Presentamos nuestro nuevo talento — ALYSA",
      subtitle: "Logo ALYSA blanco + ecosistema orbital en tema oscuro",
      backgroundColor: "#070709",
    },
    {
      id: "scene-el-alysa-arch",
      name: "11. Arquitectura ALYSA · MCP",
      type: "el-alysa-arch",
      durationInFrames: 684,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "ALYSA × MCP × SERVEXCOPILOT",
      subtitle: "Múltiples IAs conectadas por Model Context Protocol al harness de herramientas exactas",
      backgroundColor: "#070709",
    },
    {
      id: "scene-el-alysa-workflow",
      name: "12. Flujo ALYSA",
      type: "el-alysa-workflow",
      durationInFrames: 497,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "Cómo trabaja ALYSA paso a paso",
      subtitle: "Tú pides qué necesitas y ALYSA desestructura, construye, audita e inyecta todo el XML",
      backgroundColor: "#070709",
    },
    {
      id: "scene-el-copilot-hero",
      name: "13. Bienvenidos a SERVEXCOPILOT",
      type: "el-copilot-hero",
      durationInFrames: 486,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "Bienvenidos a SERVEXCOPILOT",
      subtitle: "Next-Gen Orchestration: Servex Copilot & Command Engine + clic en Sign In",
      backgroundColor: "#FFFFFF",
    },
    {
      id: "scene-el-servex-login",
      name: "14. Login SERVEX AI",
      type: "el-servex-login",
      durationInFrames: 465,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "Access SERVEX AI Platform",
      subtitle: "Login corporativo SSO Microsoft (@servex-us.com) + modal de seguridad",
      backgroundColor: "#E5E7EA",
    },
    {
      id: "scene-el-copilot-why",
      name: "15. Por qué Copilot",
      type: "el-copilot-why",
      durationInFrames: 496,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "Por qué se llama Copilot",
      subtitle: "Entiende cada paso y ejecuta todo asistido por IA dentro del chat",
      backgroundColor: "#070709",
    },
    {
      id: "scene-el-alysa-chat",
      name: "16. Chat ALYSA (Dark)",
      type: "el-alysa-chat",
      durationInFrames: 496,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "Chat ALYSA — Servex Copilot",
      subtitle: "Conversación real en tema oscuro con ALYSA + destaque del mensaje final",
      backgroundColor: "#060608",
    },
    {
      id: "scene-el-alysa-ingest",
      name: "17. Ingesta & Auditoría XML",
      type: "el-alysa-ingest",
      durationInFrames: 543,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "Desestructuración y Auditoría Universal CET",
      subtitle: "Pipeline MCP de 7 pasos + pop-out central uno a uno de las 5 secciones de auditoría (12:46)",
      backgroundColor: "#060608",
    },
    {
      id: "scene-el-alysa-matrix-click",
      name: "18. Preview XML in Matrix",
      type: "el-alysa-matrix-click",
      durationInFrames: 269,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "Preview XML in Matrix → /exportCETcsv",
      subtitle: "Clic en Preview XML in Matrix, carga desde el motor y tabla Export Data Client",
      backgroundColor: "#060608",
    },
    {
      id: "scene-el-servex-pricebook-bridge",
      name: "19. Puente · Price List Automático",
      type: "el-servex-pricebook-bridge",
      durationInFrames: 987,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "Cualquier Price List (Excel, PDF o CSV) — ALYSA ejecuta todo",
      subtitle: "Sube archivos separados o combinados y ALYSA se encarga hasta el XML final para CET",
      backgroundColor: "#070709",
    },
    {
      id: "scene-el-servex-pricebook-upload",
      name: "20. Subir Price List (PDF / Excel / CSV)",
      type: "el-servex-pricebook-upload",
      durationInFrames: 546,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "Pricebook Compiler — Carga Multi-Archivo",
      subtitle: "Dropzone + Finder + carga de múltiples archivos PDF, Excel o CSV",
      backgroundColor: "#060608",
    },
    {
      id: "scene-el-servex-pricebook-execute",
      name: "21. /executeProcess & Auditoría Comparativa",
      type: "el-servex-pricebook-execute",
      durationInFrames: 568,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "Matrix Comparative & Heuristic Audit",
      subtitle: "96 discrepancias validadas y catálogo 100% seguro",
      backgroundColor: "#060608",
    },
    {
      id: "scene-el-alysa-matrix",
      name: "22. Matriz Vectorial (Zero-Export)",
      type: "el-alysa-matrix",
      durationInFrames: 477,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "Export Data Client — Matriz Vectorial en Vivo",
      subtitle: "XML estructurado como matriz editable en memoria sin exportar nada",
      backgroundColor: "#060608",
    },
    {
      id: "scene-el-alysa-matrix-zoom",
      name: "23. Acceso a Edit & Update",
      type: "el-alysa-matrix-zoom",
      durationInFrames: 249,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "Edit & Update — Acceso total al motor IA",
      subtitle: "Zoom al botón Edit & Update para entrar al panel de edición en vivo",
      backgroundColor: "#060608",
    },
    {
      id: "scene-el-alysa-excel-or-chat",
      name: "24. Excel o Chat con ALYSA",
      type: "el-alysa-excel-or-chat",
      durationInFrames: 410,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "Simplemente operas como en Excel, o le dices a ALYSA qué hacer",
      subtitle: "Puente hacia la edición en vivo asistida por IA",
      backgroundColor: "#070709",
    },
    {
      id: "scene-el-alysa-live-edit",
      name: "25. Edición en Vivo con ALYSA",
      type: "el-alysa-live-edit",
      durationInFrames: 839,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "Edición en Vivo — Filtros MCP & Ajustes Masivos",
      subtitle: "Filtro -FG (11) → +8% → Filtro >$600 (35) → +$3 USD → Modificados (44)",
      backgroundColor: "#060608",
    },
    {
      id: "scene-el-alysa-rest-handled",
      name: "26. El resto lo hace ALYSA",
      type: "el-alysa-rest-handled",
      durationInFrames: 364,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "La parte más crítica es la edición — el resto ALYSA lo hace por ti",
      subtitle: "Puente hacia la pre-auditoría, comparación e inyección automática",
      backgroundColor: "#070709",
    },
    {
      id: "scene-el-alysa-pre-audit",
      name: "27. Pre-Auditoría & Comparación XML",
      type: "el-alysa-pre-audit",
      durationInFrames: 493,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "Pre-Auditoría XML — Confirmación previa a la comparación",
      subtitle: "Limpiar filtro → Ejecutar Comparación → Modal PRE-AUDITORÍA (44 List Price · 22 Option Prices) → Confirmar",
      backgroundColor: "#060608",
    },
    {
      id: "scene-el-alysa-final-inject",
      name: "28. Auditoría & Inyección XML Final",
      type: "el-alysa-final-inject",
      durationInFrames: 566,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "Auditoría Comparativa & Inyección XML Certificada",
      subtitle: "/executeProcess → 108 discrepancias → 100% Safe Catalog → Inyección XML → 4 entregables",
      backgroundColor: "#060608",
    },
    {
      id: "scene-el-alysa-deliverables",
      name: "29. Entregables Certificados",
      type: "el-alysa-deliverables",
      durationInFrames: 536,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "4 Entregables Certificados (.XML · .XLSX · .CSV · .PDF)",
      subtitle: "Catálogo CET actualizado, Excel de trabajo, CSV de cambios para cliente y PDF ejecutivo",
      backgroundColor: "#060608",
    },
    {
      id: "scene-el-alysa-pdf-mac",
      name: "30. Revisión del PDF en macOS",
      type: "el-alysa-pdf-mac",
      durationInFrames: 354,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "SERVEX_Audit_Report_WBS.pdf — Vista Previa macOS",
      subtitle: "Recorrido por las 8 páginas reales del reporte ejecutivo de auditoría entregado al cliente",
      backgroundColor: "#0B0C10",
    },
    {
      id: "scene-el-alysa-process-library",
      name: "31. Biblioteca de Procesos & Catálogos",
      type: "el-alysa-process-library",
      durationInFrames: 429,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "Historial de Procesos & Catálogos — Bóveda RLS Activa",
      subtitle: "Biblioteca persistente con todos los catálogos en el estado exacto en que se dejaron + Dossier PROC #8",
      backgroundColor: "#060608",
    },
    {
      id: "scene-el-xml-injected-dark",
      name: "32. XML Inyectado · Harness AI",
      type: "el-xml-injected-dark",
      durationInFrames: 385,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "Inyección Estructurada por Harness AI — Listo para CET",
      subtitle: "Espejo oscuro de Escena 4: cada cambio inyectado en el XML para subir directo a CET Designer",
      backgroundColor: "#070709",
    },
    {
      id: "scene-el-copilot-philosophy",
      name: "33. Filosofía · Copiloto Exclusivo",
      type: "el-copilot-philosophy",
      durationInFrames: 465,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "No es un reemplazo. Es tu copiloto exclusivo.",
      subtitle: "La máquina absorbe el ruido operativo; tú conservas el criterio, la calma y la visión.",
      backgroundColor: "#070709",
    },
    {
      id: "scene-el-outro",
      name: "34. Cierre GLYNNE",
      type: "el-outro",
      durationInFrames: 255,
      transition: "none",
      transitionDurationInFrames: 0,
      title: "GLYNNE — Enterprise AI Engineering",
      subtitle: "Cierre con logo GLYNNE",
      backgroundColor: "#070709",
    },
  ],
};
