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
    baseDuration: 497,
    cues: [
      { from: 10, to: 246, text: "Behind every Servex catalog project are hours of precision engineering that keep every SKU, finish, and price rock solid." },
      { from: 247, to: 473, text: "At GLYNNE S.A.S., we partnered with Servex to turn that manual engineering burden into an autonomous AI workflow." },
    ],
  },
  "el-servex-evolution": {
    baseDuration: 503,
    cues: [
      { from: 10, to: 272, text: "Since 2004, one lesson has stood out: world-class design isn't enough if catalog operations still rely on slow tools." },
      { from: 273, to: 479, text: "It was time to build dedicated AI technology engineered specifically for how Servex works." },
    ],
  },
  "el-configura-bridge": {
    baseDuration: 472,
    cues: [
      { from: 10, to: 290, text: "Everything your team builds inside Configura and CET Designer converges on the exact same critical asset:" },
      { from: 291, to: 448, text: "a single OFDA XML file where nothing can afford to break." },
    ],
  },
  "el-xml-tour": {
    baseDuration: 541,
    cues: [
      { from: 10, to: 278, text: "You know this file well—thousands of nested tags for models, prices, options, and finishes." },
      { from: 279, to: 517, text: "One broken cross-reference or unclosed tag can derail the entire catalog build." },
    ],
  },
  "el-cet-gap": {
    baseDuration: 338,
    cues: [
      { from: 10, to: 148, text: "CET Designer and Catalogue Creator are great for building the foundation," },
      { from: 149, to: 314, text: "but when urgent or massive price updates arrive, manual tools simply can't keep pace." },
    ],
  },
  "el-cet-pain": {
    baseDuration: 577,
    cues: [
      { from: 10, to: 313, text: "Opening heavy .db3 databases in legacy interfaces, filtering tables, and editing features row by row" },
      { from: 314, to: 553, text: "takes hours of repetitive effort where one late-night typo breaks production." },
    ],
  },
  "el-scale-wall": {
    baseDuration: 307,
    cues: [
      { from: 10, to: 283, text: "For one small catalog, manual work survives. When multiple launches land together, that workflow hits a wall." },
    ],
  },
  "el-industry-race": {
    baseDuration: 278,
    cues: [
      { from: 10, to: 254, text: "More catalogs, tighter deadlines, and the old answer was always adding more manual hours." },
    ],
  },
  "el-hasta-hoy": {
    baseDuration: 110,
    cues: [
      { from: 10, to: 54, text: "Until today." },
    ],
  },
  "el-alysa-reveal": {
    baseDuration: 520,
    cues: [
      { from: 10, to: 238, text: "Meet ALYSA—built by GLYNNE S.A.S. to take the heavy lifting off your team's shoulders." },
      { from: 239, to: 496, text: "She transforms hours of tedious XML and pricebook updates into one guided, high-precision flow." },
    ],
  },
  "el-alysa-arch": {
    baseDuration: 684,
    cues: [
      { from: 10, to: 212, text: "ALYSA isn't a generic chatbot. Under the hood, she runs on Model Context Protocol," },
      { from: 213, to: 452, text: "wiring AI reasoning directly into deterministic XML parsers, math engines, and schema validators." },
      { from: 453, to: 660, text: "She never guesses a price—she executes exact code over your real production files." },
    ],
  },
  "el-alysa-workflow": {
    baseDuration: 497,
    cues: [
      { from: 10, to: 473, text: "Drop your files, review the automated audit, and let ALYSA compile a certified XML ready for CET Designer." },
    ],
  },
  "el-copilot-hero": {
    baseDuration: 486,
    cues: [
      { from: 10, to: 462, text: "Welcome to Servex Copilot—the unified AI workspace where every catalog tool lives in one place." },
    ],
  },
  "el-servex-login": {
    baseDuration: 465,
    cues: [
      { from: 10, to: 193, text: "Sign straight in with your @servex-us.com Microsoft SSO account." },
      { from: 194, to: 441, text: "Zero extra passwords, with every catalog isolated inside your enterprise environment." },
    ],
  },
  "el-copilot-why": {
    baseDuration: 496,
    cues: [
      { from: 10, to: 198, text: "This isn't a black box where you push a button and hope for the best." },
      { from: 199, to: 472, text: "Every step happens inside a clear, interactive conversation where your team stays in full control." },
    ],
  },
  "el-alysa-chat": {
    baseDuration: 496,
    cues: [
      { from: 10, to: 286, text: "Inside the workspace chat, you can ask ALYSA what she can do—or drop your catalog right in to get started." },
      { from: 287, to: 472, text: "Now let's walk through the core update workflow from start to finish." },
    ],
  },
  "el-alysa-ingest": {
    baseDuration: 543,
    cues: [
      { from: 10, to: 268, text: "Drop your master CET XML into the chat and ALYSA runs a seven-step in-memory destructuring pipeline, certifying 100% CET integrity with zero Excel exports." },
      { from: 269, to: 519, text: "Every structural layer is unpacked automatically—from SKU counts and Excel column mappings to zero-dollar finish families and sample product trees." },
    ],
  },
  "el-alysa-matrix-click": {
    baseDuration: 269,
    cues: [
      { from: 10, to: 245, text: "One click on Preview XML in Matrix loads the live data grid right inside the workspace." },
    ],
  },
  "el-servex-pricebook-bridge": {
    baseDuration: 987,
    cues: [
      { from: 10, to: 241, text: "From here, the system asks for the price list exactly as the client sends it—in Excel, PDF, or CSV." },
      { from: 242, to: 576, text: "Even if updates are split across separate files, ALYSA matches every SKU against your XML, builds the schema, and shows every price difference." },
      { from: 577, to: 963, text: "You simply upload the files and tell her to run everything—she handles the entire pipeline from destructuring to audit reports, XML injection, and CET preparation." },
    ],
  },
  "el-servex-pricebook-upload": {
    baseDuration: 546,
    cues: [
      { from: 10, to: 268, text: "Right below the matrix, click the Pricebook Compiler dropzone and select your vendor price list in PDF, Excel, or CSV." },
      { from: 269, to: 522, text: "If pricing is split across addendums, stack multiple complementary files right here before clicking Analyze file." },
    ],
  },
  "el-servex-pricebook-execute": {
    baseDuration: 568,
    cues: [
      { from: 10, to: 544, text: "Once reconciled, run /executeProcess. ALYSA compares all 96 discrepancies cell by cell and runs a heuristic integrity audit confirming a 100% safe catalog before injecting DWD.XML." },
    ],
  },
  "el-alysa-matrix": {
    baseDuration: 477,
    cues: [
      { from: 10, to: 453, text: "And that automated pipeline is just the core. Need manual control? The entire XML stays live in memory—no fragile spreadsheets required." },
    ],
  },
  "el-alysa-matrix-zoom": {
    baseDuration: 249,
    cues: [
      { from: 10, to: 225, text: "Hit Edit & Update anytime you want direct, surgical control over individual rows or surcharges." },
    ],
  },
  "el-alysa-excel-or-chat": {
    baseDuration: 410,
    cues: [
      { from: 10, to: 386, text: "Tweak any cell by hand just like Excel, or simply tell ALYSA in plain English to apply bulk rules across hundreds of items." },
    ],
  },
  "el-alysa-live-edit": {
    baseDuration: 839,
    cues: [
      { from: 10, to: 336, text: "For example, filter the 11 items ending in -FG and apply an 8% increase in one command." },
      { from: 337, to: 815, text: "Then isolate 35 products over 600 dollars and add 3 dollars without touching anything else—44 rows updated cleanly in seconds." },
    ],
  },
  "el-alysa-rest-handled": {
    baseDuration: 364,
    cues: [
      { from: 10, to: 340, text: "Whether you use the automated pricebook pipeline or manual chat edits, you focus on pricing decisions while ALYSA handles verification." },
    ],
  },
  "el-alysa-pre-audit": {
    baseDuration: 493,
    cues: [
      { from: 10, to: 469, text: "Before committing manual edits, a pre-audit modal confirms every moved List Price and Option Price so you never fly blind." },
    ],
  },
  "el-alysa-final-inject": {
    baseDuration: 566,
    cues: [
      { from: 10, to: 542, text: "Once approved, the same deterministic engine compares every cell, certifies structural integrity, and injects the final XML." },
    ],
  },
  "el-alysa-deliverables": {
    baseDuration: 536,
    cues: [
      { from: 10, to: 512, text: "Every workflow packages the exact same four deliverables: CET-ready XML, Excel workbook, CSV diff log, and executive PDF." },
    ],
  },
  "el-alysa-pdf-mac": {
    baseDuration: 354,
    cues: [
      { from: 10, to: 330, text: "That 8-page audit PDF gives clients and managers full before-and-after traceability with zero manual reporting." },
    ],
  },
  "el-alysa-process-library": {
    baseDuration: 429,
    cues: [
      { from: 10, to: 405, text: "Plus, the Process & Catalog History vault saves every run—like PROC #8—so you can audit, resume, or roll back any catalog anytime." },
    ],
  },
  "el-xml-injected-dark": {
    baseDuration: 385,
    cues: [
      { from: 10, to: 361, text: "From raw vendor files to a validated OFDA XML ready to drop straight into CET Designer—with zero surprises." },
    ],
  },
  "el-copilot-philosophy": {
    baseDuration: 465,
    cues: [
      { from: 10, to: 208, text: "At GLYNNE S.A.S., we build AI to amplify engineering teams, not replace them." },
      { from: 209, to: 441, text: "ALYSA absorbs the repetitive noise so your team focuses on judgment, speed, and quality." },
    ],
  },
  "el-outro": {
    baseDuration: 255,
    cues: [
      { from: 10, to: 231, text: "This is Servex Copilot powered by ALYSA—engineered by GLYNNE S.A.S. Welcome to the new standard in catalog automation." },
    ],
  },
};
