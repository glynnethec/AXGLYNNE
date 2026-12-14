import type { SceneType } from "../schema";

export interface SubtitleCue {
  /** Frame inicial dentro de la escena (en su timeline base). */
  from: number;
  /** Frame final dentro de la escena (en su timeline base). */
  to: number;
  /** Línea de narración sincronizada con lo que ocurre en pantalla. */
  text: string;
  /** Ruta opcional relativa a public/ si reutiliza un audio de otra escena. */
  audioFile?: string;
}

export interface SceneSubtitleTrack {
  /** Duración base de referencia de la escena para escalar si cambia durationInFrames. */
  baseDuration: number;
  cues: SubtitleCue[];
}

/**
 * Guion claro y orientado a empresas para GLYNNE,
 * sincronizado frame a frame con la voz de ElevenLabs (452WrNT9o8dphaYW5YGU).
 */
export const GLYNNE_SUBTITLE_TRACKS: Partial<
  Record<SceneType, SceneSubtitleTrack>
> = {
  "el-intro": {
    baseDuration: 323,
    cues: [
      {
        from: 8,
        to: 170,
        text: "Hoy muchas empresas creen que contratar inteligencia artificial lo resuelve todo por arte de magia...",
      },
      {
        from: 180,
        to: 307,
        text: "...pero sin orden ni estructura, hasta la mejor tecnología termina fallando.",
      },
    ],
  },

  "el-platform-showcase": {
    baseDuration: 560,
    cues: [
      {
        from: 8,
        to: 202,
        text: "El error más común es intentar meter inteligencia artificial en sistemas desordenados y procesos lentos.",
      },
      {
        from: 212,
        to: 383,
        text: "Mensajes acumulados, datos regados y equipos cansados haciendo tareas repetitivas.",
      },
      {
        from: 393,
        to: 544,
        text: "Por eso no importa qué inteligencia artificial elijas, si la base de tu empresa no está lista.",
      },
    ],
  },

  "el-model-power-limits": {
    baseDuration: 713,
    cues: [
      {
        from: 8,
        to: 143,
        text: "Puedes elegir la inteligencia más rápida para pensar como OpenAI...",
      },
      {
        from: 153,
        to: 271,
        text: "...la más cuidadosa para leer contratos y reportes como Anthropic...",
      },
      {
        from: 281,
        to: 376,
        text: "...la más veloz para manejar grandes volúmenes como Google...",
      },
      {
        from: 386,
        to: 494,
        text: "...o la más ágil respondiendo al instante como xAI.",
      },
      {
        from: 504,
        to: 697,
        text: "Pero sin un lugar preparado ni herramientas listas, hasta el experto más capaz se queda de brazos cruzados.",
      },
    ],
  },

  "el-benchmark-bars": {
    baseDuration: 440,
    cues: [
      {
        from: 8,
        to: 236,
        text: "Por eso tantas empresas gastan dinero sin ver resultados: compran herramientas sueltas sin tener un sistema que las conecte.",
      },
      {
        from: 246,
        to: 424,
        text: "Cuando primero ordenas tu casa, los costos bajan y tu empresa por fin empieza a avanzar sola.",
      },
    ],
  },

  "el-imagine-premise": {
    baseDuration: 97,
    cues: [
      {
        from: 8,
        to: 81,
        text: "Imagina que vas a construir una fábrica desde cero...",
      },
    ],
  },

  "el-hairline-map-1": {
    baseDuration: 648,
    cues: [
      {
        from: 8,
        to: 212,
        text: "Primero haces los planos y decides cómo va a funcionar cada área antes de poner un solo ladrillo.",
      },
      {
        from: 222,
        to: 388,
        text: "Luego conectas los pasillos para que el trabajo circule sin trabas de un equipo a otro.",
      },
      {
        from: 398,
        to: 504,
        text: "Levantas el edificio con bases firmes para que aguante el ritmo del negocio.",
      },
      {
        from: 514,
        to: 632,
        text: "Y preparas las bodegas para recibir tu materia prima y tus productos.",
      },
    ],
  },

  "el-terrain-building": {
    baseDuration: 382,
    cues: [
      {
        from: 8,
        to: 155,
        text: "Con el edificio listo, consigues las máquinas y las herramientas adecuadas para cada piso...",
      },
      {
        from: 165,
        to: 366,
        text: "...y solo cuando todo está equipado y abastecido, contratas al personal profesional que va a operar ahí dentro.",
      },
    ],
  },

  "el-hairline-map-2": {
    baseDuration: 459,
    cues: [
      {
        from: 8,
        to: 134,
        text: "Nunca contratarías a un equipo de expertos para dejarlos trabajando en un lote vacío.",
      },
      {
        from: 144,
        to: 295,
        text: "Primero aseguras las instalaciones, los insumos y la forma en que todo se conecta...",
      },
      {
        from: 305,
        to: 443,
        text: "...para que cuando lleguen tus especialistas, puedan producir resultados desde el primer día.",
      },
    ],
  },

  "el-prompt": {
    baseDuration: 362,
    cues: [
      {
        from: 8,
        to: 178,
        text: "Con la inteligencia artificial pasa exactamente lo mismo: ella es ese equipo de especialistas.",
      },
      {
        from: 188,
        to: 346,
        text: "Solo cuando tu empresa tiene las bases y herramientas listas, la integras para que trabaje de verdad.",
      },
    ],
  },

  "el-doks-part-1": {
    baseDuration: 361,
    cues: [
      {
        from: 8,
        to: 203,
        text: "Ahí es donde entra GLYNNE: construimos el sistema de trabajo que guía a la inteligencia artificial en tu empresa.",
      },
      {
        from: 213,
        to: 345,
        text: "Creamos las reglas y el entorno exacto para que trabaje con orden y sin improvisar.",
      },
    ],
  },

  "el-hairline-industry-revolution": {
    baseDuration: 948,
    cues: [
      {
        from: 8,
        to: 255,
        text: "¿Qué es ese sistema, llamado harness? Es la guía viva que controla cada paso de la inteligencia artificial.",
      },
      {
        from: 265,
        to: 417,
        text: "Lo diseñamos a la medida de tu negocio, traduciendo tus reglas reales en pasos claros.",
      },
      {
        from: 427,
        to: 599,
        text: "Además, lo adaptamos al modelo de inteligencia artificial que mejor le sirva a tu empresa.",
      },
      {
        from: 609,
        to: 784,
        text: "Así nos aseguramos de que siempre responda bien, cuide tu información y no cometa errores.",
      },
      {
        from: 794,
        to: 932,
        text: "Tu empresa gana velocidad, orden y resultados reales bajo tu control.",
      },
    ],
  },

  "el-doks-part-3": {
    baseDuration: 85,
    cues: [
      {
        from: 8,
        to: 69,
        text: "El futuro de tu empresa ya está aquí.",
      },
    ],
  },

  "el-outro": {
    baseDuration: 165,
    cues: [
      {
        from: 8,
        to: 149,
        text: "GLYNNE. Preparamos tu empresa para que la inteligencia artificial trabaje para ti.",
      },
    ],
  },
};
