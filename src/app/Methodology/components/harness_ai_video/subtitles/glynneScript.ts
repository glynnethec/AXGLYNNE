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
        text: "Today many companies think hiring artificial intelligence solves everything like magic...",
      },
      {
        from: 180,
        to: 307,
        text: "...but without order or structure, even the best technology ends up failing.",
      },
    ],
  },

  "el-platform-showcase": {
    baseDuration: 560,
    cues: [
      {
        from: 8,
        to: 202,
        text: "The most common mistake is trying to force artificial intelligence into disorganized systems and slow processes.",
      },
      {
        from: 212,
        to: 383,
        text: "Piled-up messages, scattered data, and tired teams doing repetitive tasks.",
      },
      {
        from: 393,
        to: 544,
        text: "That's why it doesn't matter which AI you choose if your company's foundation isn't ready.",
      },
    ],
  },

  "el-model-power-limits": {
    baseDuration: 713,
    cues: [
      {
        from: 8,
        to: 143,
        text: "You can choose the fastest intelligence for reasoning like OpenAI...",
      },
      {
        from: 153,
        to: 271,
        text: "...the most thorough for reading contracts and reports like Anthropic...",
      },
      {
        from: 281,
        to: 376,
        text: "...the quickest for handling massive volumes like Google...",
      },
      {
        from: 386,
        to: 494,
        text: "...or the most agile at responding instantly like xAI.",
      },
      {
        from: 504,
        to: 697,
        text: "But without a prepared space or ready tools, even the most capable expert sits idle.",
      },
    ],
  },

  "el-benchmark-bars": {
    baseDuration: 440,
    cues: [
      {
        from: 8,
        to: 236,
        text: "That's why so many companies spend money without seeing results: they buy standalone tools without a system connecting them.",
      },
      {
        from: 246,
        to: 424,
        text: "When you put your house in order first, costs drop and your company finally starts moving on its own.",
      },
    ],
  },

  "el-imagine-premise": {
    baseDuration: 97,
    cues: [
      {
        from: 8,
        to: 81,
        text: "Imagine you're going to build a factory from scratch...",
      },
    ],
  },

  "el-hairline-map-1": {
    baseDuration: 648,
    cues: [
      {
        from: 8,
        to: 212,
        text: "First you draw the blueprints and decide how each area will work before laying a single brick.",
      },
      {
        from: 222,
        to: 388,
        text: "Then you connect the corridors so work flows smoothly from one team to another.",
      },
      {
        from: 398,
        to: 504,
        text: "You raise the building on solid foundations so it can handle the pace of the business.",
      },
      {
        from: 514,
        to: 632,
        text: "And you prepare the warehouses to receive your raw materials and products.",
      },
    ],
  },

  "el-terrain-building": {
    baseDuration: 382,
    cues: [
      {
        from: 8,
        to: 155,
        text: "With the building ready, you get the right machines and tools for each floor...",
      },
      {
        from: 165,
        to: 366,
        text: "...and only when everything is equipped and supplied do you hire the skilled staff who will operate inside.",
      },
    ],
  },

  "el-hairline-map-2": {
    baseDuration: 459,
    cues: [
      {
        from: 8,
        to: 134,
        text: "You would never hire a team of experts only to leave them working on an empty lot.",
      },
      {
        from: 144,
        to: 295,
        text: "First you secure the facilities, the supplies, and how everything connects...",
      },
      {
        from: 305,
        to: 443,
        text: "...so that when your specialists arrive, they can deliver results from day one.",
      },
    ],
  },

  "el-prompt": {
    baseDuration: 362,
    cues: [
      {
        from: 8,
        to: 178,
        text: "With artificial intelligence it's the exact same thing: it is that team of specialists.",
      },
      {
        from: 188,
        to: 346,
        text: "Only when your company has its foundations and tools ready do you integrate it so it truly works.",
      },
    ],
  },

  "el-doks-part-1": {
    baseDuration: 361,
    cues: [
      {
        from: 8,
        to: 203,
        text: "That's where GLYNNE comes in: we build the operating system that guides artificial intelligence in your company.",
      },
      {
        from: 213,
        to: 345,
        text: "We create the exact rules and environment so it works with order and without guesswork.",
      },
    ],
  },

  "el-hairline-industry-revolution": {
    baseDuration: 948,
    cues: [
      {
        from: 8,
        to: 255,
        text: "What is that system, called a harness? It's the living guide that controls every step of artificial intelligence.",
      },
      {
        from: 265,
        to: 417,
        text: "We design it tailored to your business, translating your real rules into clear steps.",
      },
      {
        from: 427,
        to: 599,
        text: "Plus, we adapt it to the AI model that best serves your company.",
      },
      {
        from: 609,
        to: 784,
        text: "That way we ensure it always responds accurately, protects your data, and avoids mistakes.",
      },
      {
        from: 794,
        to: 932,
        text: "Your company gains speed, order, and real results under your control.",
      },
    ],
  },

  "el-doks-part-3": {
    baseDuration: 85,
    cues: [
      {
        from: 8,
        to: 69,
        text: "The future of your company is already here.",
      },
    ],
  },

  "el-outro": {
    baseDuration: 165,
    cues: [
      {
        from: 8,
        to: 149,
        text: "GLYNNE. We prepare your company so artificial intelligence works for you.",
      },
    ],
  },
};
