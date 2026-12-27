import type { SceneType } from "../schema";

export interface SubtitleCue {
  from: number;
  to: number;
  text: string;
  audioFile?: string;
}

export interface SceneSubtitleTrack {
  baseDuration: number;
  cues: SubtitleCue[];
}

export const GLYNNE_SUBTITLE_TRACKS: Partial<Record<SceneType, SceneSubtitleTrack>> = {
  "el-intro": {
    baseDuration: 485,
    cues: [
      { from: 10, to: 212, text: "Managing enterprise catalogs at scale demands precision engineering behind every single project." },
      { from: 213, to: 473, text: "At GLYNNE S.A.S., we partnered with Servex to revolutionize how those complex operational processes are executed with AI." },
    ],
  },
  "el-servex-evolution": {
    baseDuration: 491,
    cues: [
      { from: 10, to: 164, text: "We have been doing this since 2004, and along the way one thing became clear." },
      { from: 165, to: 319, text: "Great design alone isn't enough anymore if we keep operating with slow tools." },
      { from: 320, to: 479, text: "It was time to take the leap and build our own technology to work differently." },
    ],
  },
  "el-configura-bridge": {
    baseDuration: 460,
    cues: [
      { from: 10, to: 180, text: "At the end of the day, everything we build inside Configura and CET Designer" },
      { from: 181, to: 315, text: "comes down to the exact same place and the exact same rules:" },
      { from: 316, to: 448, text: "a single OFDA XML file where nothing can afford to break." },
    ],
  },
  "el-xml-tour": {
    baseDuration: 600,
    cues: [
      { from: 10, to: 202, text: "You already know this file: thousands of lines of tags, prices, options, and finishes." },
      { from: 203, to: 402, text: "Changing one value here means protecting the entire tree so cross-references never break." },
      { from: 403, to: 517, text: "A single unclosed tag can wreck the entire build." },
    ],
  },
  "el-cet-gap": {
    baseDuration: 326,
    cues: [
      { from: 10, to: 167, text: "CET Designer and Catalogue Creator are great for building the foundation," },
      { from: 168, to: 314, text: "but when massive or urgent updates hit, they simply can't keep up." },
    ],
  },
  "el-cet-pain": {
    baseDuration: 600,
    cues: [
      { from: 10, to: 173, text: "We have all been there: opening a heavy .db3 database in a legacy interface," },
      { from: 174, to: 361, text: "filtering through the Products table, and clicking row by row to edit Features by hand." },
      { from: 362, to: 553, text: "It's exhausting, slow, and far too easy to slip up after hours of doing the same thing." },
    ],
  },
  "el-scale-wall": {
    baseDuration: 295,
    cues: [
      { from: 10, to: 124, text: "With one small catalog, you can power through by hand." },
      { from: 125, to: 283, text: "But when several projects land at once, that manual workflow hits a wall." },
    ],
  },
  "el-industry-race": {
    baseDuration: 390,
    cues: [
      { from: 10, to: 103, text: "More catalogs keep arriving with tighter deadlines," },
      { from: 104, to: 254, text: "and the only answer used to be throwing more people at the same repetitive work." },
    ],
  },
  "el-hasta-hoy": {
    baseDuration: 150,
    cues: [
      { from: 10, to: 54, text: "Until today." },
    ],
  },
  "el-alysa-reveal": {
    baseDuration: 508,
    cues: [
      { from: 10, to: 246, text: "The result of that engineering is ALYSA—a custom AI system built by GLYNNE S.A.S. to eliminate manual bottlenecks." },
      { from: 247, to: 496, text: "Designed from the ground up to turn hours of repetitive catalog operations into an automated, high-precision workflow." },
    ],
  },
  "el-alysa-arch": {
    baseDuration: 672,
    cues: [
      { from: 10, to: 245, text: "Instead of a generic chatbot, GLYNNE S.A.S. engineered ALYSA on a Model Context Protocol architecture." },
      { from: 246, to: 461, text: "It connects multiple AI models directly to deterministic parsing, math, and validation tools," },
      { from: 462, to: 660, text: "ensuring the system never guesses—it executes exact code over real production files." },
    ],
  },
  "el-alysa-workflow": {
    baseDuration: 485,
    cues: [
      { from: 10, to: 172, text: "The operational flow is built for speed: a team member states the objective," },
      { from: 173, to: 347, text: "and ALYSA unpacks the XML, audits the entire structure, applies changes in memory," },
      { from: 348, to: 473, text: "and delivers a clean, compiled file ready for production." },
    ],
  },
  "el-copilot-hero": {
    baseDuration: 474,
    cues: [
      { from: 10, to: 212, text: "This is Servex Copilot, the dedicated AI workspace architected by GLYNNE S.A.S." },
      { from: 213, to: 462, text: "Every domain tool is wired into one unified interface so teams and AI operate in a single flow." },
    ],
  },
  "el-servex-login": {
    baseDuration: 453,
    cues: [
      { from: 10, to: 231, text: "Enterprise security is built in from the start with @servex-us.com Microsoft SSO authentication," },
      { from: 232, to: 441, text: "eliminating extra passwords while keeping the entire operational environment locked down." },
    ],
  },
  "el-copilot-why": {
    baseDuration: 484,
    cues: [
      { from: 10, to: 183, text: "True AI process automation isn't a black box where teams hope for the best." },
      { from: 184, to: 472, text: "Through a transparent chat-driven loop, ALYSA proposes every action, surfaces every diff, and keeps humans in full control." },
    ],
  },
  "el-alysa-chat": {
    baseDuration: 570,
    cues: [
      { from: 10, to: 167, text: "The process begins by dropping an XML catalog directly into the workspace chat." },
      { from: 168, to: 340, text: "Rather than opening massive files blind, the operator requests an immediate inspection," },
      { from: 341, to: 472, text: "and ALYSA generates a complete structural diagnostic in seconds." },
    ],
  },
  "el-alysa-ingest": {
    baseDuration: 840,
    cues: [
      { from: 10, to: 200, text: "Across a seven-step pipeline, the engine reads every node and cross-checks the full hierarchy." },
      { from: 201, to: 381, text: "It breaks down categories, validates pricing, flags anomalies, and verifies completeness," },
      { from: 382, to: 519, text: "giving the team total visibility before a single line is modified." },
    ],
  },
  "el-alysa-matrix-click": {
    baseDuration: 257,
    cues: [
      { from: 10, to: 245, text: "With one click on Preview XML in Matrix, the system transitions from diagnostic summary to live data." },
    ],
  },
  "el-alysa-matrix": {
    baseDuration: 465,
    cues: [
      { from: 10, to: 208, text: "There is no need to export fragile temporary files that break in external spreadsheets." },
      { from: 209, to: 453, text: "GLYNNE S.A.S. loads the entire XML in memory as a live, interactive matrix ready for instant exploration." },
    ],
  },
  "el-alysa-matrix-zoom": {
    baseDuration: 270,
    cues: [
      { from: 10, to: 225, text: "Entering Edit & Update unlocks direct, real-time manipulation of prices and catalog records." },
    ],
  },
  "el-alysa-excel-or-chat": {
    baseDuration: 398,
    cues: [
      { from: 10, to: 173, text: "Teams can adjust individual cells manually just like a familiar spreadsheet," },
      { from: 174, to: 386, text: "or instruct ALYSA in natural language to execute complex rules across hundreds of items at once." },
    ],
  },
  "el-alysa-live-edit": {
    baseDuration: 1020,
    cues: [
      { from: 10, to: 249, text: "In live operation, ALYSA filters the 11 items ending in -FG and applies an 8% increase simultaneously." },
      { from: 250, to: 461, text: "Next, it isolates 35 products over 600 dollars and adds 3 dollars with surgical precision." },
      { from: 462, to: 659, text: "Tasks that once consumed half an afternoon finish in seconds with zero manual typos," },
      { from: 660, to: 815, text: "and all 44 modified rows stay highlighted for rapid human review." },
    ],
  },
  "el-alysa-rest-handled": {
    baseDuration: 352,
    cues: [
      { from: 10, to: 157, text: "Operators focus strictly on business decisions and pricing strategy." },
      { from: 158, to: 340, text: "ALYSA absorbs the heavy verification, auditing, and final packaging automatically." },
    ],
  },
  "el-alysa-pre-audit": {
    baseDuration: 481,
    cues: [
      { from: 10, to: 240, text: "Before committing anything to the output file, a pre-audit modal confirms every pending change:" },
      { from: 241, to: 469, text: "44 List Prices and 22 Option Prices. Once approved, the system executes the full comparison." },
    ],
  },
  "el-alysa-final-inject": {
    baseDuration: 690,
    cues: [
      { from: 10, to: 231, text: "The engine compares the updated catalog against the original, verifying all 108 differences one by one," },
      { from: 232, to: 406, text: "and certifies structural integrity before injecting the values back into the XML." },
      { from: 407, to: 542, text: "Simultaneously, it compiles all four production deliverables." },
    ],
  },
  "el-alysa-deliverables": {
    baseDuration: 600,
    cues: [
      { from: 10, to: 175, text: "Manual post-processing and separate reporting are completely eliminated." },
      { from: 176, to: 357, text: "Each run outputs the CET-ready XML, a working Excel workbook, a change-log CSV," },
      { from: 358, to: 512, text: "and an executive PDF ready for immediate stakeholder distribution." },
    ],
  },
  "el-alysa-pdf-mac": {
    baseDuration: 600,
    cues: [
      { from: 10, to: 217, text: "The 8-page audit report is generated automatically with before-and-after traceability for every adjustment," },
      { from: 218, to: 330, text: "saving engineering teams from writing manual summaries." },
    ],
  },
  "el-alysa-process-library": {
    baseDuration: 540,
    cues: [
      { from: 10, to: 185, text: "Every execution is archived with full version history, such as PROC #8," },
      { from: 186, to: 405, text: "allowing teams to audit past runs, roll back versions, or resume any catalog instantly." },
    ],
  },
  "el-xml-injected-dark": {
    baseDuration: 540,
    cues: [
      { from: 10, to: 156, text: "The final output is the exact same XML uploaded at the beginning," },
      { from: 157, to: 361, text: "now updated, validated, and ready to drop straight into CET Designer with zero surprises." },
    ],
  },
  "el-copilot-philosophy": {
    baseDuration: 453,
    cues: [
      { from: 10, to: 201, text: "At GLYNNE S.A.S., we build AI that amplifies human talent rather than replacing it." },
      { from: 202, to: 441, text: "Our systems absorb the mechanical grind so teams can focus their judgment where it creates real value." },
    ],
  },
  "el-outro": {
    baseDuration: 243,
    cues: [
      { from: 10, to: 231, text: "This is how GLYNNE S.A.S. transforms enterprise processes with AI. Build your next success story with us." },
    ],
  },
};
