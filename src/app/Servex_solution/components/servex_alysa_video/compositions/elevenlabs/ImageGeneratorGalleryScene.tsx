import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import Topography from "../../effects/Topography";
import { SfxCue } from "../../audio/SfxCue";

interface ModelSpec {
  tag: string;
  params: string;
  name: string;
  provider: string;
  description: string;
  context: string;
  vram: string;
  license: string;
  quants: string[];
}

const MODELS: ModelSpec[] = [
  {
    tag: "/// LISTO PARA EL AISLAMIENTO DE AIRE",
    params: "70 MIL MILLONES",
    name: "Llama 3.3 70B Instrucciones",
    provider: "Meta IA / GGUF cuantificado",
    description:
      "Razonamiento complejo, análisis de documentos empresariales y orquestación autónoma de flujos de trabajo en centros de datos privados.",
    context: "128.000 tokens",
    vram: "40 GB de VRAM (Q4) / 80 GB de VRAM (FP16)",
    license: "Comunidad Llama 3",
    quants: ["GGUF Q4_K_M", "Q8_0", "FP16", "EXL2 4,5 bpw"],
  },
  {
    tag: "/// RAZONAMIENTO AVANZADO",
    params: "70 MIL MILLONES",
    name: "Destilador DeepSeek R1 70B",
    provider: "DeepSeek AI / Unsloth Quant",
    description:
      "Razonamiento matemático secuencial, síntesis lógica y generación automatizada de código en entornos cerrados.",
    context: "128.000 tokens",
    vram: "42 GB de VRAM (Q4) / Doble RTX 4090",
    license: "Licencia MIT",
    quants: ["GGUF Q4_K_M", "Q8_0", "GGUF Q5_K_M"],
  },
  {
    tag: "/// RAZONAMIENTO LIGERO",
    params: "14 MIL MILLONES",
    name: "Destilador DeepSeek R1 14B",
    provider: "DeepSeek AI / Unsloth Quant",
    description:
      "Extracción matemática y lógica de cadena de pensamiento local y rápida en estaciones de trabajo sin clústeres de servidores.",
    context: "128.000 tokens",
    vram: "10 GB de VRAM (Q4) / Una sola RTX 3060/4060",
    license: "Licencia MIT",
    quants: ["GGUF Q4_K_M", "Q8_0", "FP16"],
  },
  {
    tag: "/// ESPECIALISTA EN CÓDIGO",
    params: "32 MIL MILLONES",
    name: "Instrucciones para el programador Qwen 2.5 32B",
    provider: "Alibaba Cloud / Cuantizado",
    description:
      "Automatización de código, refactorización, análisis de vulnerabilidades y desarrollo interno en las instalaciones del cliente, sin dependencias de la nube.",
    context: "128.000 tokens",
    vram: "20 GB de VRAM (Q4) / Una sola RTX 3090/4090",
    license: "Apache 2.0",
    quants: ["GGUF Q4_K_M", "Q8_0", "FP16"],
  },
  {
    tag: "/// MULTILINGÜE Y RAG",
    params: "72 MIL MILLONES",
    name: "Instrucciones Qwen 2.5 72B",
    provider: "Alibaba Cloud / Cuantizado",
    description:
      "Búsqueda RAG de alto rendimiento sobre bases de datos PDF/vectoriales propietarias en redes locales completamente aisladas.",
    context: "128.000 tokens",
    vram: "44 GB VRAM (Q4) / RTX 6000 Adda",
    license: "Apache 2.0",
    quants: ["GGUF Q4_K_M", "Q8_0", "EXL2"],
  },
  {
    tag: "/// EMPRESA PESADA",
    params: "123 MIL MILLONES",
    name: "Mistral Grande 2 (123B)",
    provider: "Mistral AI / Cuantizado",
    description:
      "Auditoría jurídica multilingüe, análisis de contratos financieros y procesamiento de datos corporativos a gran escala.",
    context: "128.000 tokens",
    vram: "64 GB de VRAM (Q4) / Doble A100/H100",
    license: "Mistral Comercial / Pesos Abiertos",
    quants: ["GGUF Q4_K_M", "EXL2 4.0 bpw"],
  },
  {
    tag: "/// CONVERSACIÓN DE ALTA VELOCIDAD",
    params: "12 MIL MILLONES",
    name: "Instrucciones del Mistral NeMo 12B",
    provider: "Mistral AI y NVIDIA",
    description:
      "Interfaz conversacional local ultrarrápida y resumen de documentos con alto nivel de contexto.",
    context: "128.000 tokens",
    vram: "8 GB de VRAM / GPU única para portátil",
    license: "Apache 2.0",
    quants: ["GGUF Q4_K_M", "Q8_0", "FP16"],
  },
  {
    tag: "/// LOCAL EN EL DISPOSITIVO",
    params: "14 MIL MILLONES",
    name: "Razonamiento Phi-4 14B",
    provider: "Microsoft Research / Unsloth",
    description:
      "Computación perimetral, ejecución local en estaciones de trabajo, auditoría de archivos locales confidenciales e integración de estaciones de trabajo móviles sin conexión.",
    context: "16.000 tokens",
    vram: "10 GB de VRAM (Q4) / Mac M1/M2/M3 16 GB",
    license: "Licencia MIT",
    quants: ["GGUF Q4_K_M", "Q8_0", "FP16"],
  },
  {
    tag: "/// FUNDACIÓN GOOGLE",
    params: "27 MIL MILLONES",
    name: "Gemma 2 27B Instrucción",
    provider: "Google DeepMind",
    description:
      "Arquitectura abierta de alta precisión de Google, optimizada para tareas analíticas, traducción y extracción estructurada.",
    context: "8K tokens",
    vram: "18 GB de VRAM (Q4) / RTX 3090",
    license: "Condiciones de uso de Gemma",
    quants: ["GGUF Q4_K_M", "Q8_0", "FP16"],
  },
  {
    tag: "/// EFICIENTE EN EL DISPOSITIVO",
    params: "9 MIL MILLONES",
    name: "Instrucción de Gemma 2 9B",
    provider: "Google DeepMind",
    description:
      "Modelo abierto y compacto de Google para asistentes locales en estaciones de trabajo, enrutamiento de agentes e inferencia local de baja latencia.",
    context: "8K tokens",
    vram: "6 GB de VRAM / Mac M1 8 GB",
    license: "Condiciones de uso de Gemma",
    quants: ["GGUF Q4_K_M", "Q8_0"],
  },
  {
    tag: "/// COMPATIBLE CON DISPOSITIVOS MÓVILES Y EDGE",
    params: "3 MIL MILLONES",
    name: "Llama 3.2 3B Instrucción",
    provider: "Meta IA / Cuantizado",
    description:
      "Integración nativa de aplicaciones móviles, ejecución de IoT en el borde de la red y procesamiento local de mensajes con latencia cero.",
    context: "128.000 tokens",
    vram: "3 GB de VRAM / iOS y Android nativo",
    license: "Comunidad Llama 3.2",
    quants: ["GGUF Q4_K_M", "Q8_0", "FP16"],
  },
  {
    tag: "/// BORDE ULTRA RÁPIDO",
    params: "1 MIL MILLONES",
    name: "Llama 3.2 1B Instrucción",
    provider: "Meta IA / Cuantizado",
    description:
      "Hardware periférico ultraligero, dispositivos portátiles inteligentes y generación de texto estructurado en tiempo real.",
    context: "128.000 tokens",
    vram: "1,2 GB de VRAM / Dispositivos integrados",
    license: "Comunidad Llama 3.2",
    quants: ["GGUF Q4_K_M", "Q8_0", "FP16"],
  },
  {
    tag: "/// TRAPOS Y HERRAMIENTAS EMPRESARIALES",
    params: "104 MIL MILLONES",
    name: "Comando R+ (104B)",
    provider: "Cohere AI / Cuantizado",
    description:
      "Pipelines RAG empresariales, uso de herramientas de varios pasos, llamada a funciones y automatización corporativa multilingüe.",
    context: "128.000 tokens",
    vram: "58 GB de VRAM (Q4) / Doble A100",
    license: "CC-BY-NC-4.0 / Cohere Open",
    quants: ["GGUF Q4_K_M", "Q8_0"],
  },
  {
    tag: "/// AGENTE SIN RESTRICCIONES",
    params: "70 MIL MILLONES",
    name: "Hermes 3 Llama 3.1 70B",
    provider: "Investigación Nous",
    description:
      "Juego de roles de agente avanzado, ejecución autónoma de código, control de sistemas complejos y llamadas a funciones no alineadas.",
    context: "128.000 tokens",
    vram: "40 GB de VRAM (Q4) / RTX 6000",
    license: "Comunidad Llama 3.1",
    quants: ["GGUF Q4_K_M", "Q8_0"],
  },
  {
    tag: "/// DISCURSO Y TRANSCRIPCIÓN",
    params: "809 MILLONES",
    name: "Turbo Whisper Large V3",
    provider: "OpenAI / Puente AXGLYNNE",
    description:
      "Reconocimiento de voz multilingüe en tiempo real, transcripción de audio mediante agente de voz y generación de subtítulos sin conexión.",
    context: "Transmisión de audio",
    vram: "4 GB de VRAM / CPU en tiempo real",
    license: "Licencia MIT",
    quants: ["Pesos de PyTorch", "Tensores seguros", "ONNX"],
  },
];

const FEATURE_BOXES = [
  {
    title: "SEGURIDAD AISLADA",
    desc: "Telemetría externa cero o llamadas web",
    icon: "lock",
  },
  {
    title: "GGUF/EXL2 CUANTIFICADO",
    desc: "Optimizado para entornos de ejecución locales vLLM y Ollama.",
    icon: "db",
  },
  {
    title: "LICENCIAS COMERCIALES",
    desc: "Apache 2.0, MIT y Open-Weights permisivas",
    icon: "shield",
  },
  {
    title: "REENTRENAMIENTO PRIVADO",
    desc: "Adaptadores LoRA compatibles con QLoRA",
    icon: "cpu",
  },
];

const FILTER_TABS = [
  "TODO",
  "RAZONAMIENTO Y GENERAL",
  "RAZONAMIENTO Y MATEMÁTICAS",
  "CÓDIGO Y SOFTWARE",
  "LIGERO Y LOCAL",
];

interface WeightVariantSpec {
  filename: string;
  size: string;
  bits: string;
  hardware: string;
  recommended?: boolean;
}

const HERMES_WEIGHT_VARIANTS: WeightVariantSpec[] = [
  {
    filename: "Hermes-3-Llama-3.1-70B-Q2_K.gguf",
    size: "24,56 GB",
    bits: "2-BIT",
    hardware: "CPU / 32 GB RAM",
  },
  {
    filename: "Hermes-3-Llama-3.1-70B-Q3_K_S.gguf",
    size: "28,79 GB",
    bits: "3-BIT",
    hardware: "GPU 32 GB / Mac Studio",
  },
  {
    filename: "Hermes-3-Llama-3.1-70B-Q3_K_M.gguf",
    size: "31,91 GB",
    bits: "3-BIT",
    hardware: "Equilibrado · CPU + GPU",
  },
  {
    filename: "Hermes-3-Llama-3.1-70B-IQ4_XS.gguf",
    size: "35,33 GB",
    bits: "4-BIT",
    hardware: "Alta eficiencia · 40 GB VRAM",
  },
  {
    filename: "Hermes-3-Llama-3.1-70B-Q4_K_M.gguf",
    size: "39,60 GB",
    bits: "4-BIT",
    hardware: "Recomendado · RTX 4090 / A100",
    recommended: true,
  },
  {
    filename: "Hermes-3-Llama-3.1-70B-Q5_K_M.gguf",
    size: "48,20 GB",
    bits: "5-BIT",
    hardware: "Alta precisión · 64 GB VRAM",
  },
  {
    filename: "Hermes-3-Llama-3.1-70B-Q8_0.gguf",
    size: "74,98 GB",
    bits: "8-BIT",
    hardware: "Calidad máxima · Clúster 80 GB",
  },
];

interface ModelCardProps {
  model: ModelSpec;
  isFeatured?: boolean;
  downloadPressed?: boolean;
  style?: React.CSSProperties;
}

const ModelCard: React.FC<ModelCardProps> = ({
  model,
  isFeatured = false,
  downloadPressed = false,
  style,
}) => (
  <div
    style={{
      backgroundColor: "#FFFFFF",
      border: isFeatured ? "2px solid #111111" : "1.5px solid #D4D4D8",
      borderRadius: 0,
      boxShadow: isFeatured
        ? "0 28px 70px rgba(0,0,0,0.16)"
        : "0 2px 8px rgba(0,0,0,0.02)",
      padding: 20,
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      minHeight: 410,
      ...style,
    }}
  >
    <div>
      {/* Card Top Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: 8,
          paddingBottom: 10,
          marginBottom: 12,
          borderBottom: "1px dashed #E4E4E7",
          fontSize: 9.5,
          fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
          letterSpacing: "0.05em",
        }}
      >
        <span style={{ color: "#71717A" }}>{model.tag}</span>
        <span
          style={{
            color: "#111111",
            fontWeight: 700,
            whiteSpace: "nowrap",
          }}
        >
          [ {model.params} ]
        </span>
      </div>

      <div
        style={{
          color: "#111111",
          fontSize: 15.5,
          fontWeight: 800,
          lineHeight: 1.2,
          marginBottom: 4,
        }}
      >
        {model.name}
      </div>

      <div
        style={{
          color: "#71717A",
          fontSize: 9.5,
          fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
          letterSpacing: "0.06em",
          marginBottom: 10,
        }}
      >
        {model.provider}
      </div>

      <p
        style={{
          margin: "0 0 12px 0",
          color: "#52525B",
          fontSize: 10.5,
          lineHeight: 1.45,
          fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
        }}
      >
        {model.description}
      </p>
    </div>

    <div>
      {/* Specs Table */}
      <div
        style={{
          border: "1px solid #E4E4E7",
          backgroundColor: "#F4F4F5",
          padding: "8px 10px",
          marginBottom: 10,
          display: "flex",
          flexDirection: "column",
          gap: 4,
          fontSize: 9.2,
          fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: 8,
          }}
        >
          <span style={{ color: "#71717A" }}>{"CONTEXTO //"}</span>
          <span
            style={{
              color: "#111111",
              fontWeight: 700,
              textAlign: "right",
            }}
          >
            {model.context}
          </span>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: 8,
          }}
        >
          <span style={{ color: "#71717A", flexShrink: 0 }}>
            {"VRAM MÍNIMA //"}
          </span>
          <span
            style={{
              color: "#111111",
              fontWeight: 700,
              textAlign: "right",
            }}
          >
            {model.vram}
          </span>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: 8,
          }}
        >
          <span style={{ color: "#71717A" }}>{"LICENCIA //"}</span>
          <span
            style={{
              color: "#111111",
              fontWeight: 700,
              textAlign: "right",
            }}
          >
            {model.license}
          </span>
        </div>
      </div>

      {/* Quantization Tags */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 4,
          marginBottom: 10,
        }}
      >
        {model.quants.map((q) => (
          <span
            key={q}
            style={{
              padding: "2px 6px",
              border: "1px solid #E4E4E7",
              backgroundColor: "#F4F4F5",
              color: "#3F3F46",
              fontSize: 8.8,
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
            }}
          >
            [ {q} ]
          </span>
        ))}
      </div>

      {/* Action Buttons */}
      <div style={{ display: "flex", gap: 6 }}>
        <div
          style={{
            flex: 1,
            height: 32,
            backgroundColor: downloadPressed ? "#27272A" : "#111111",
            color: "#FFFFFF",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 6,
            fontSize: 9.5,
            fontWeight: 800,
            letterSpacing: "0.06em",
            fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
            transform: downloadPressed ? "scale(0.96)" : "scale(1)",
          }}
        >
          <span>↓</span>
          <span>DESCARGAR PESOS</span>
        </div>
        <div
          style={{
            width: 78,
            height: 32,
            backgroundColor: "#FFFFFF",
            border: "1px solid #D4D4D8",
            color: "#111111",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 5,
            fontSize: 9.5,
            fontWeight: 700,
            letterSpacing: "0.06em",
            fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
          }}
        >
          <span>⚙</span>
          <span>AFINAR</span>
        </div>
      </div>
    </div>
  </div>
);

export const ImageGeneratorGalleryScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Normalizamos a 510 frames para soportar cualquier duración asignada en el editor
  const safeDuration = Math.max(60, durationInFrames);
  const f = (frame / safeDuration) * 510;

  const ease = Easing.bezier(0.22, 1, 0.36, 1);

  const windowSpring = spring({
    frame: f,
    fps,
    config: { damping: 18, stiffness: 150 },
  });

  // Exit fade out (472..510)
  const uiFrameOpacity = interpolate(f, [472, 488], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const uiFrameScale = interpolate(f, [472, 490], [1, 0.52], {
    easing: ease,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Smooth page scroll: Header -> Row 0 (445) -> hold for Qwen zoom (75..160) -> Row 3 (1240)
  const pageScrollY = interpolate(
    f,
    [32, 72, 160, 205],
    [0, 445, 445, 1240],
    {
      easing: ease,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  // Spotlight 1: Qwen 2.5 32B (index 3, Col 3 Row 0) zooms centered after cursor click (82..158)
  const qwenZoom = interpolate(f, [82, 102, 138, 158], [0, 1, 1, 0], {
    easing: ease,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Spotlight 2: Hermes 3 Llama 3.1 70B zooms centered (216..294) -> gives way to Weights Inspector Modal
  const hermesZoom = interpolate(f, [216, 236, 282, 294], [0, 1, 1, 0], {
    easing: ease,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Spotlight 3: Inspector de Pesos (múltiples versiones GGUF por bits / GPU / CPU) en theme claro (284..472)
  const weightsModalProgress = interpolate(
    f,
    [284, 298, 458, 472],
    [0, 1, 1, 0],
    {
      easing: ease,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const spotlightDim = Math.max(qwenZoom, hermesZoom, weightsModalProgress);

  // Exact cursor coordinates in 1920x1080 viewport:
  // 1) glides to Qwen 2.5 32B card center (1630, 260) and clicks at f=79
  // 2) after Qwen returns, glides to Hermes 3 card center (736, 690) and clicks at f=213
  // 3) moves to "DESCARGAR PESOS" button on zoomed Hermes card (894, 829) and clicks at f=278
  // 4) inside Weights Inspector Modal, scans GGUF variants down to Q4_K_M (1248, 665) and clicks at f=364
  const cursorX = interpolate(
    f,
    [54, 74, 158, 192, 208, 242, 268, 286, 312, 352],
    [1240, 1630, 1480, 1020, 736, 780, 894, 980, 1248, 1248],
    { easing: ease, extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const cursorY = interpolate(
    f,
    [54, 74, 158, 192, 208, 242, 268, 286, 312, 352],
    [520, 260, 420, 560, 690, 660, 829, 540, 415, 665],
    { easing: ease, extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const cursorOpacity = interpolate(
    f,
    [50, 62, 142, 154, 188, 198, 435, 452],
    [0, 1, 1, 0, 0, 1, 1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const clickScale =
    f >= 74 && f <= 84
      ? interpolate(f, [74, 79, 84], [1, 0.8, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : f >= 208 && f <= 218
      ? interpolate(f, [208, 213, 218], [1, 0.8, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : f >= 272 && f <= 284
      ? interpolate(f, [272, 278, 284], [1, 0.8, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : f >= 358 && f <= 370
      ? interpolate(f, [358, 364, 370], [1, 0.8, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;

  // Row hovered/selected inside Weights Inspector Modal as cursor scans down
  const hoveredWeightIndex =
    f >= 304 && f < 322
      ? 0
      : f >= 322 && f < 336
      ? 2
      : f >= 336 && f < 346
      ? 3
      : f >= 346
      ? 4
      : -1;
  const isWeightDownloadTriggered = f >= 365;

  // Private deployment drawer triggered AFTER selecting Q4_K_M weight in Inspector (368..468)
  const deploySpring = spring({
    frame: Math.max(0, f - 368),
    fps,
    config: { damping: 18, stiffness: 160 },
  });
  const deployOpacity = interpolate(f, [368, 380, 456, 468], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const deployProgress = interpolate(f, [376, 442], [0, 100], {
    easing: Easing.bezier(0.25, 1, 0.5, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const sceneEnterOpacity = interpolate(f, [0, 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const bgOpacity = interpolate(f, [0, 12, 494, 509], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#FFFFFF",
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
        overflow: "hidden",
      }}
    >
      {/* Efectos de sonido sutiles en acciones clave */}
      <SfxCue type="whoosh" from={82} baseDuration={510} volume={0.2} />
      <SfxCue type="whoosh" from={216} baseDuration={510} volume={0.2} />
      <SfxCue type="click" from={278} baseDuration={510} volume={0.24} />
      <SfxCue type="pop" from={286} baseDuration={510} volume={0.2} />
      <SfxCue type="click" from={364} baseDuration={510} volume={0.24} />
      <SfxCue type="success" from={442} baseDuration={510} volume={0.24} />

      {/* Same Topography Background as Scene 1 */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "#FFFFFF",
          opacity: bgOpacity,
          overflow: "hidden",
          pointerEvents: "none",
        }}
      >
        <Topography
          lightMode
          color="#8A8A94"
          lineCount={16}
          lineWidth={1.1}
          elevation={1}
          foreground={0.2}
          tilt={90}
          speed={0}
          direction="right"
          morph={0}
          glow={0}
          depthOfField={0}
          fog={0.35}
          mouseInteraction={false}
          intro={false}
          scale={0.7}
          opacity={0.28}
          markers="plus"
          style={{ width: "100%", height: "100%" }}
        />
      </div>
      {/* Full-Screen Models Library (no inner window container) */}
      {f < 494 && (
        <AbsoluteFill
          style={{
            opacity: uiFrameOpacity * sceneEnterOpacity,
            transform: `scale(${(0.97 + windowSpring * 0.03) * uiFrameScale})`,
            overflow: "hidden",
          }}
        >
            {/* Scrollable Page Content (fades out when a single card is spotlighted) */}
            <div
              style={{
                position: "relative",
                zIndex: 2,
                padding: "48px 72px",
                opacity: 1 - spotlightDim,
                transform: `translateY(${-pageScrollY}px)`,
              }}
            >
              {/* Top Back Button + Header */}
              <div style={{ marginBottom: 24 }}>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "6px 12px",
                    border: "1px solid #D4D4D8",
                    backgroundColor: "#FFFFFF",
                    fontSize: 10,
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    color: "#3F3F46",
                    fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                    marginBottom: 18,
                  }}
                >
                  <span>← /// VOLVER AL PANEL</span>
                </div>

                <div
                  style={{
                    fontSize: 10.5,
                    letterSpacing: "0.14em",
                    color: "#71717A",
                    fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                    marginBottom: 8,
                  }}
                >
                  {"/// DEPÓSITO DE PESOS ABIERTOS DE AXGLYNNE"}
                </div>

                <div
                  style={{
                    fontSize: 48,
                    fontWeight: 900,
                    lineHeight: 0.98,
                    letterSpacing: "-0.025em",
                    color: "#111111",
                    marginBottom: 14,
                    maxWidth: 1120,
                  }}
                >
                  BIBLIOTECA DE MODELOS DE PESOS ABIERTOS
                </div>

                <p
                  style={{
                    margin: 0,
                    maxWidth: 820,
                    fontSize: 13.5,
                    lineHeight: 1.55,
                    color: "#52525B",
                  }}
                >
                  Acceda a modelos base de ponderación abierta para empresas
                  (formatos GGUF de 4 bits/8 bits, FP16 y EXL2) para
                  implementaciones 100 % sin conexión, aisladas de la red y en
                  centros de datos cerrados. Ejecute IA de alto rendimiento en su
                  hardware privado sin conexión a internet externa ni fugas de
                  datos.
                </p>
              </div>

              {/* 4 Feature Boxes */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(4, 1fr)",
                  gap: 12,
                  marginBottom: 28,
                }}
              >
                {FEATURE_BOXES.map((feat) => (
                  <div
                    key={feat.title}
                    style={{
                      backgroundColor: "#FFFFFF",
                      border: "1px solid #E4E4E7",
                      padding: "14px 16px",
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 12,
                    }}
                  >
                    <div
                      style={{
                        width: 24,
                        height: 24,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#3F3F46",
                        flexShrink: 0,
                        marginTop: 2,
                      }}
                    >
                      {feat.icon === "lock" && (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                          <rect x="4" y="11" width="16" height="10" rx="2" />
                          <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                        </svg>
                      )}
                      {feat.icon === "db" && (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                          <ellipse cx="12" cy="5" rx="8" ry="3" />
                          <path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
                          <path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" />
                        </svg>
                      )}
                      {feat.icon === "shield" && (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                        </svg>
                      )}
                      {feat.icon === "cpu" && (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                          <rect x="6" y="6" width="12" height="12" rx="1" />
                          <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
                        </svg>
                      )}
                    </div>
                    <div>
                      <div
                        style={{
                          fontSize: 10.5,
                          fontWeight: 800,
                          letterSpacing: "0.06em",
                          color: "#111111",
                          fontFamily:
                            "ui-monospace, SFMono-Regular, Menlo, monospace",
                          marginBottom: 4,
                        }}
                      >
                        {feat.title}
                      </div>
                      <div
                        style={{
                          fontSize: 10,
                          lineHeight: 1.4,
                          color: "#71717A",
                          fontFamily:
                            "ui-monospace, SFMono-Regular, Menlo, monospace",
                        }}
                      >
                        {feat.desc}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Filter Tabs + Search */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 12,
                  marginBottom: 20,
                  paddingBottom: 14,
                  borderBottom: "1px solid #E4E4E7",
                }}
              >
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {FILTER_TABS.map((tab, tIdx) => (
                    <div
                      key={tab}
                      style={{
                        padding: "7px 12px",
                        fontSize: 10,
                        fontWeight: tIdx === 0 ? 800 : 600,
                        letterSpacing: "0.06em",
                        fontFamily:
                          "ui-monospace, SFMono-Regular, Menlo, monospace",
                        backgroundColor: tIdx === 0 ? "#111111" : "#FFFFFF",
                        color: tIdx === 0 ? "#FFFFFF" : "#52525B",
                        border:
                          tIdx === 0
                            ? "1px solid #111111"
                            : "1px solid #E4E4E7",
                      }}
                    >
                      {tab}
                    </div>
                  ))}
                </div>

                <div
                  style={{
                    width: 310,
                    height: 32,
                    backgroundColor: "#FFFFFF",
                    border: "1px solid #D4D4D8",
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "0 12px",
                    fontSize: 10,
                    letterSpacing: "0.06em",
                    color: "#71717A",
                    fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                  }}
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8" />
                    <path d="M21 21l-4.35-4.35" />
                  </svg>
                  <span>PESOS DEL MODELO DE BÚSQUEDA...</span>
                </div>
              </div>

              {/* 4x2 Models Grid */}
              <div
                style={{
                  width: "100%",
                  display: "grid",
                  gridTemplateColumns: "repeat(4, 1fr)",
                  gap: 14,
                }}
              >
                {MODELS.map((model, idx) => {
                  const row = Math.floor(idx / 4);
                  const col = idx % 4;
                  const enterFrame = 8 + row * 8 + col * 3;
                  const cardOpacity = interpolate(
                    f,
                    [enterFrame, enterFrame + 14],
                    [0, 1],
                    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
                  );
                  const cardY = interpolate(
                    f,
                    [enterFrame, enterFrame + 14],
                    [16, 0],
                    {
                      easing: ease,
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    }
                  );

                  return (
                    <ModelCard
                      key={model.name}
                      model={model}
                      style={{
                        opacity: cardOpacity,
                        transform: `translateY(${cardY}px)`,
                      }}
                    />
                  );
                })}
              </div>
            </div>

            {/* Spotlight 1: Qwen 2.5 32B Centered Alone Over Topography */}
            {qwenZoom > 0.01 && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  zIndex: 15,
                  pointerEvents: "none",
                  opacity: qwenZoom,
                  transform: `scale(${0.85 + qwenZoom * 0.72})`,
                }}
              >
                <div style={{ width: 400 }}>
                  <ModelCard model={MODELS[3]} isFeatured />
                </div>
              </div>
            )}

            {/* Spotlight 2: Hermes 3 Llama 3.1 70B Centered Zoom + Download Click */}
            {hermesZoom > 0.01 && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  zIndex: 15,
                  pointerEvents: "none",
                  opacity: hermesZoom,
                  transform: `scale(${0.85 + hermesZoom * 0.72})`,
                }}
              >
                <div style={{ width: 400 }}>
                  <ModelCard
                    model={MODELS[13]}
                    isFeatured
                    downloadPressed={f >= 272 && f <= 284}
                  />
                </div>
              </div>
            )}

            {/* Spotlight 3: Inspector de Pesos GGUF (múltiples bits según GPU / CPU / RAM) en Theme Claro */}
            {weightsModalProgress > 0.01 && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  zIndex: 18,
                  pointerEvents: "none",
                  opacity: weightsModalProgress,
                  transform: `scale(${0.9 + weightsModalProgress * 0.1})`,
                }}
              >
                <div
                  style={{
                    width: 820,
                    backgroundColor: "#FFFFFF",
                    border: "1.5px solid #111111",
                    boxShadow: "0 32px 84px rgba(0, 0, 0, 0.14)",
                    padding: "28px 32px",
                  }}
                >
                  {/* Modal Header */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      paddingBottom: 16,
                      marginBottom: 16,
                      borderBottom: "1px dashed #D4D4D8",
                    }}
                  >
                    <div>
                      <div
                        style={{
                          fontFamily:
                            "ui-monospace, SFMono-Regular, Menlo, monospace",
                          fontSize: 10.5,
                          fontWeight: 700,
                          letterSpacing: "0.12em",
                          color: "#71717A",
                          marginBottom: 6,
                        }}
                      >
                        {"/// PUENTE BACKEND GLYNNE // INSPECTOR DE PESOS"}
                      </div>
                      <div
                        style={{
                          fontSize: 26,
                          fontWeight: 900,
                          letterSpacing: "-0.02em",
                          color: "#111111",
                          lineHeight: 1.1,
                          marginBottom: 6,
                        }}
                      >
                        HERMES 3 LLAMA 3.1 70B
                      </div>
                      <div
                        style={{
                          fontFamily:
                            "ui-monospace, SFMono-Regular, Menlo, monospace",
                          fontSize: 11,
                          color: "#52525B",
                          letterSpacing: "0.04em",
                        }}
                      >
                        {"REPOSITORIO // NousResearch/Hermes-3-Llama-3.1-70B-GGUF"}
                      </div>
                    </div>
                    <div
                      style={{
                        width: 32,
                        height: 32,
                        border: "1px solid #D4D4D8",
                        backgroundColor: "#F4F4F5",
                        color: "#111111",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontFamily:
                          "ui-monospace, SFMono-Regular, Menlo, monospace",
                        fontSize: 14,
                        fontWeight: 700,
                      }}
                    >
                      ✕
                    </div>
                  </div>

                  {/* Description */}
                  <p
                    style={{
                      margin: "0 0 18px 0",
                      fontFamily:
                        "ui-monospace, SFMono-Regular, Menlo, monospace",
                      fontSize: 11.5,
                      lineHeight: 1.5,
                      color: "#52525B",
                    }}
                  >
                    Selecciona los pesos cuantizados (2-bit a 8-bit) ajustados a
                    tu GPU, CPU o RAM disponible para transmitir descargas de
                    alta velocidad a través del puente GLYNNE.
                  </p>

                  {/* Quantized Weight Variants List */}
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 8,
                    }}
                  >
                    {HERMES_WEIGHT_VARIANTS.map((variant, vIdx) => {
                      const rowEnter = interpolate(
                        f,
                        [288 + vIdx * 3, 298 + vIdx * 3],
                        [0, 1],
                        {
                          easing: ease,
                          extrapolateLeft: "clamp",
                          extrapolateRight: "clamp",
                        }
                      );
                      const isHovered = hoveredWeightIndex === vIdx;
                      const isTargetRow = vIdx === 4;
                      const isRowClicking =
                        isTargetRow && f >= 358 && f <= 370;
                      const isRowDownloading =
                        isTargetRow && isWeightDownloadTriggered;

                      return (
                        <div
                          key={variant.filename}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            gap: 14,
                            padding: "11px 16px",
                            backgroundColor: isHovered
                              ? "#F4F4F5"
                              : "#FAFAFA",
                            border: isHovered
                              ? "1.5px solid #111111"
                              : "1px solid #E4E4E7",
                            opacity: rowEnter,
                            transform: `translateY(${(1 - rowEnter) * 10}px)`,
                          }}
                        >
                          <div style={{ minWidth: 0 }}>
                            <div
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: 8,
                                marginBottom: 4,
                              }}
                            >
                              <span
                                style={{
                                  fontFamily:
                                    "ui-monospace, SFMono-Regular, Menlo, monospace",
                                  fontSize: 13.5,
                                  fontWeight: 700,
                                  color: "#111111",
                                }}
                              >
                                {variant.filename}
                              </span>
                              <span
                                style={{
                                  padding: "2px 6px",
                                  border: "1px solid #111111",
                                  backgroundColor: variant.recommended
                                    ? "#111111"
                                    : "#FFFFFF",
                                  color: variant.recommended
                                    ? "#FFFFFF"
                                    : "#111111",
                                  fontFamily:
                                    "ui-monospace, SFMono-Regular, Menlo, monospace",
                                  fontSize: 9.5,
                                  fontWeight: 800,
                                  letterSpacing: "0.06em",
                                }}
                              >
                                {variant.bits}
                              </span>
                            </div>
                            <div
                              style={{
                                fontFamily:
                                  "ui-monospace, SFMono-Regular, Menlo, monospace",
                                fontSize: 10.5,
                                color: "#71717A",
                                letterSpacing: "0.04em",
                              }}
                            >
                              {`TAMAÑO // ${variant.size} · ${variant.hardware}`}
                            </div>
                          </div>

                          <div
                            style={{
                              width: 148,
                              height: 34,
                              flexShrink: 0,
                              backgroundColor: isRowDownloading
                                ? "#FFFFFF"
                                : "#111111",
                              color: isRowDownloading
                                ? "#111111"
                                : "#FFFFFF",
                              border: "1.5px solid #111111",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              gap: 6,
                              fontFamily:
                                "ui-monospace, SFMono-Regular, Menlo, monospace",
                              fontSize: 10.5,
                              fontWeight: 800,
                              letterSpacing: "0.06em",
                              transform: isRowClicking
                                ? "scale(0.94)"
                                : "scale(1)",
                            }}
                          >
                            <span>{isRowDownloading ? "✓" : "↓"}</span>
                            <span>
                              {isRowDownloading ? "DESCARGANDO" : "DESCARGAR"}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* Light Private Cluster Deployment Toast */}
            {f >= 366 && (
              <div
                style={{
                  position: "absolute",
                  bottom: 32,
                  right: 32,
                  width: 450,
                  backgroundColor: "rgba(255, 255, 255, 0.97)",
                  border: "1.5px solid #111111",
                  borderRadius: 16,
                  padding: "18px 20px",
                  boxShadow: "0 24px 60px rgba(0,0,0,0.14)",
                  zIndex: 25,
                  opacity: deployOpacity,
                  transform: `translateY(${(1 - deploySpring) * 24}px)`,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 8,
                    fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                    fontSize: 10,
                    letterSpacing: "0.08em",
                    color: "#6B7280",
                  }}
                >
                  <span>{"/// DESPLIEGUE EN CLÚSTER PRIVADO"}</span>
                  <span
                    style={{
                      color: deployProgress >= 99 ? "#16A34A" : "#111111",
                      fontWeight: 800,
                    }}
                  >
                    {deployProgress >= 99
                      ? "LISTO"
                      : `${Math.round(deployProgress)}%`}
                  </span>
                </div>
                <div
                  style={{
                    color: "#111111",
                    fontSize: 16,
                    fontWeight: 800,
                    marginBottom: 4,
                  }}
                >
                  Hermes 3 Llama 3.1 70B
                </div>
                <div
                  style={{
                    color: "#6B7280",
                    fontSize: 11,
                    fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                    marginBottom: 12,
                  }}
                >
                  Hermes-3-Llama-3.1-70B-Q4_K_M.gguf • 39,60 GB • Nodo Aislado
                </div>
                <div
                  style={{
                    width: "100%",
                    height: 6,
                    borderRadius: 999,
                    backgroundColor: "#E5E7EB",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${deployProgress}%`,
                      height: "100%",
                      backgroundColor:
                        deployProgress >= 99 ? "#16A34A" : "#111111",
                    }}
                  />
                </div>
              </div>
            )}

            {/* Animated Cursor */}
            <div
              style={{
                position: "absolute",
                left: cursorX - 4,
                top: cursorY - 2,
                opacity: cursorOpacity,
                zIndex: 30,
                pointerEvents: "none",
                transformOrigin: "4px 2px",
                transform: `scale(${clickScale})`,
              }}
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="#111111"
                stroke="#FFFFFF"
                strokeWidth="1.5"
              >
                <polygon points="4,2 4,20 9,15 14,22 17,20 12,13 19,13" />
              </svg>
            </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
