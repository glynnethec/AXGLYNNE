export interface FrameAsset {
  src: string;
  label: string;
  caption: string;
  timestamp: string;
}

export interface WorkflowStep {
  number: string;
  id: string;
  phase: string;
  title: string;
  headline: string;
  description: string;
  command?: string;
  highlights: string[];
  metrics: { label: string; value: string; positive?: boolean }[];
  frames: FrameAsset[];
}

export const HERO_METRICS = [
  { value: '+20', unit: 'YEARS', label: 'Design & specification DNA since 2004' },
  { value: '+45', unit: 'CET', label: 'Official Configura Marketplace extensions' },
  { value: '360°', unit: 'BIM · XML', label: 'CET Designer, Revit, SketchUp & OFDA XML' },
  { value: '100%', unit: 'CET SAFE', label: 'Deterministic MCP validation, 0 DOM errors' },
];

export interface CetBottleneckStage {
  step: string;
  badge: string;
  title: string;
  telemetry: string;
  description: string;
  frame: FrameAsset;
}

export const CET_LEGACY_STAGES: CetBottleneckStage[] = [
  {
    step: '01 / 04',
    badge: 'BOTTLENECK 1/5 · LOCAL .DB3',
    title: 'Manual local database open (.db3)',
    telemetry: 'WBD.db3 · Waiting for response',
    description:
      'Editing even a single SKU requires manually locating and opening the entire monolithic WBD.db3 file from local disk inside CET Catalogue Creator.',
    frame: {
      src: '/SERVEX/frames/frame-06a-cet-open-db3.jpg',
      label: 'CET 1/4 · Open WBD.db3',
      caption: 'Opening WBD.db3 locally blocks the workflow before any catalog change can even begin.',
      timestamp: '01:21',
    },
  },
  {
    step: '02 / 04',
    badge: 'LOAD FREEZE · 00:21S',
    title: 'UI frozen waiting for catalogue',
    telemetry: 'UI Thread Blocked · 21s Freeze',
    description:
      'Catalogue Creator loads the entire database into local memory, freezing the desktop window completely unresponsive before a single edit can be made.',
    frame: {
      src: '/SERVEX/frames/frame-06b-cet-products.jpg',
      label: 'CET 2/4 · UI Frozen on Load',
      caption: 'Window completely unresponsive for 21+ seconds while loading the full database into RAM.',
      timestamp: '01:26',
    },
  },
  {
    step: '03 / 04',
    badge: 'BOTTLENECK 3/5 · HIDDEN DEPENDENCIES',
    title: 'Hidden dependencies in Product View',
    telemetry: '4,218 Products · 1,194 Features · RAM 1,842 MB · CPU 98%',
    description:
      'Option pricing cannot even be edited from Product View: engineers must manually hunt ELO-CTGL in the nested tree, right-click, and jump to Features while CPU sits at 98%.',
    frame: {
      src: '/SERVEX/frames/frame-06c-cet-hidden-deps.jpg',
      label: 'CET 3/4 · Hidden Dependencies',
      caption: '4,218 Products & 1,194 Features consuming 1,842 MB RAM at 98% CPU just to locate one option.',
      timestamp: '01:32',
    },
  },
  {
    step: '04 / 04',
    badge: 'BOTTLENECK 5/5 · NOT RESPONDING',
    title: 'Platform freezes on every single save',
    telemetry: 'Saving 1 option (CA · $55.00) · 00:08s Not Responding',
    description:
      'Saving a single option surcharge blocks the UI thread into Not Responding. Repeating this manual flow across hundreds of products turns routine quarterly updates into hours of downtime and late-night typo risk.',
    frame: {
      src: '/SERVEX/frames/frame-06d-cet-features-edit.jpg',
      label: 'CET 4/4 · Not Responding on Save',
      caption: 'Saving 1 single option (CA · $55.00) locks CET Catalogue Creator into Not Responding.',
      timestamp: '01:36',
    },
  },
];

export const ALYSA_CORE_PILLARS: {
  tag: string;
  title: string;
  description: string;
  frame: FrameAsset;
}[] = [
  {
    tag: 'NEW TALENT · AUTONOMOUS YIELD SYSTEM ARCHITECT',
    title: 'Meet ALYSA',
    description:
      'Engineered by GLYNNE S.A.S. specifically for Servex US to absorb the heavy operational lifting—turning hours of tedious OFDA XML and pricebook updates into one guided, high-precision flow.',
    frame: {
      src: '/SERVEX/frames/frame-10-el-alysa-reveal.jpg',
      label: 'ALYSA Reveal',
      caption: 'Autonomous Yield System Architect — built exclusively for Servex catalog engineering.',
      timestamp: '02:00',
    },
  },
  {
    tag: 'MCP ARCHITECTURE · SERVEXCOPILOT HARNESS',
    title: 'Artificial intelligence executing specialized software tools.',
    description:
      'ALYSA is not a generic chatbot. Under the hood, she runs on Model Context Protocol (MCP), wiring AI reasoning directly into deterministic XML parsers, math engines, and schema validators. She never guesses a price—she executes exact code over real production files.',
    frame: {
      src: '/SERVEX/frames/frame-11-el-alysa-arch.jpg',
      label: 'MCP Deterministic Harness',
      caption: 'AI reasoning wired into deterministic XML parsers, math engines, and schema validators.',
      timestamp: '02:18',
    },
  },
  {
    tag: 'END-TO-END DETERMINISTIC PIPELINE',
    title: 'You ask. ALYSA builds, audits, and injects it all.',
    description:
      'From bulk change execution and automated schema audits to surgical XML injection that preserves 100% of 3D .cmsym models, textures, and relations—delivering a certified catalog ready for CET Designer.',
    frame: {
      src: '/SERVEX/frames/frame-12-el-alysa-workflow.jpg',
      label: '7-Step Surgical Pipeline',
      caption: 'Bulk change execution, automated schema audit, surgical XML injection, and certified CET delivery.',
      timestamp: '02:40',
    },
  },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    number: '01',
    id: 'step-workspace',
    phase: 'WORKSPACE INITIALIZATION',
    title: 'Conversational Copilot — Zero Black Box',
    headline: 'You never work alone on the catalog: every action happens in a transparent workspace.',
    description:
      'Instead of clicking an opaque button and hoping nothing breaks, your engineering team collaborates with ALYSA inside a live dark-mode workspace. Ask what she can do, inspect every rule, or drop your master catalog file directly into the chat.',
    highlights: [
      'Full visibility into every tool call, filter, and schema check',
      'Direct conversational onboarding with zero learning curve',
      'Supports both automated pricebook pipelines and surgical manual overrides',
    ],
    metrics: [
      { label: 'Mode', value: 'Human-in-the-Loop' },
      { label: 'Access', value: '@servex-us.com SSO' },
      { label: 'Isolation', value: 'Enterprise RLS' },
    ],
    frames: [
      {
        src: '/SERVEX/frames/frame-15-el-copilot-why.jpg',
        label: 'Why It’s Called Copilot',
        caption: 'You never work alone on the catalog—every step stays visible and controllable.',
        timestamp: '03:29',
      },
      {
        src: '/SERVEX/frames/frame-16-el-alysa-chat.jpg',
        label: 'Live ALYSA Chat',
        caption: 'Inside Servex Copilot chat: ALYSA explains her capabilities and waits for your master .xml file.',
        timestamp: '03:45',
      },
    ],
  },
  {
    number: '02',
    id: 'step-ingestion',
    phase: 'UNIVERSAL XML INGESTION',
    title: '7-Step In-Memory Destructuring & 5-Stage Audit',
    headline: 'Drop your master OFDA XML—ALYSA unpacks and certifies 100% CET integrity in RAM.',
    description:
      'The moment you drop WBS.XML into the chat, ALYSA runs a 7-step in-memory destructuring pipeline with zero Excel exports. Five real-time audit cards verify indexed base SKUs, structural features, commercial options, $0 finish families, and live SKU sample trees.',
    command: 'upload_xml → destructure_in_memory(WBS.XML)',
    highlights: [
      'Indexes 68 Base SKUs, 12 Structural Features, and 110 Commercial Options automatically',
      'Pulls real in-memory SKU samples (e.g., BKT1521 · Base Price $289) to verify option linkage',
      'Zero external spreadsheet exports required to inspect the full OFDA schema',
    ],
    metrics: [
      { label: 'Base SKUs', value: '68' },
      { label: 'Structural Features', value: '12' },
      { label: 'Commercial Options', value: '110' },
      { label: 'Data Integrity', value: '100% CET', positive: true },
    ],
    frames: [
      {
        src: '/SERVEX/frames/frame-17a-ingest-pipeline.jpg',
        label: 'Audit 1/5 · Basic Catalog Data',
        caption: 'Confirms full catalog profile: 68 Base SKUs, 12 Structural Features, 110 Commercial Options, 100% CET.',
        timestamp: '04:07',
      },
      {
        src: '/SERVEX/frames/frame-17-el-alysa-ingest.jpg',
        label: 'Audit 4/5 · In-Memory Sample Check',
        caption: 'Pulls a real SKU sample (BKT1521) to verify features and option surcharges linked accurately.',
        timestamp: '04:15',
      },
    ],
  },
  {
    number: '03',
    id: 'step-matrix',
    phase: 'LIVE VECTOR MATRIX',
    title: 'Zero-Export Matrix Preview in Memory',
    headline: 'One click on Preview XML in Matrix loads the entire catalog as a live editable grid.',
    description:
      'Clicking Preview XML in Matrix invokes /exportCETcsv inside the engine and renders Export Data Client right inside the workspace. Every SKU, List Price, Weight, Classic/Premium tier, and Model Name stays synchronized in memory—no fragile desktop spreadsheets.',
    command: '/exportCETcsv → Preview XML in Matrix',
    highlights: [
      'Live Vector Matrix (Zero-Export): XML structured as an editable in-memory table',
      'Instant search, column filtering, and complementary styled .xlsx export when needed',
      'Direct gateway to either Automated Pricebook Compiler or Surgical Edit & Update',
    ],
    metrics: [
      { label: 'Export Friction', value: 'Zero-Export' },
      { label: 'View', value: 'Export Data Client' },
      { label: 'Sync', value: 'Real-Time RAM' },
    ],
    frames: [
      {
        src: '/SERVEX/frames/frame-18-el-alysa-matrix-click.jpg',
        label: 'Preview XML in Matrix',
        caption: 'One click renders the live Export Data Client matrix directly inside the workspace.',
        timestamp: '04:26',
      },
      {
        src: '/SERVEX/frames/frame-22-el-alysa-matrix.jpg',
        label: 'Live Vector Matrix View',
        caption: 'Every SKU, List Price, and option surcharge stays live in memory without exporting.',
        timestamp: '05:48',
      },
    ],
  },
  {
    number: '04',
    id: 'step-pricebook',
    phase: 'AUTOMATED PRICEBOOK PIPELINE',
    title: 'Multi-File Vendor Price List Reconciliation',
    headline: 'Upload Excel, PDF, or CSV price lists—even split across addendums—and let ALYSA execute everything.',
    description:
      'Right below the matrix, open the Pricebook Compiler & Reconciler dropzone and attach vendor price lists exactly as the client sends them. Stack complementary addendums (e.g., an Option Prices PDF alongside a Base Units CSV), click Analyze file, and run /executeProcess.',
    command: '/executeProcess → reconcile_pricebook(PDF + XLSX + CSV)',
    highlights: [
      'AI spatial reading parses multi-page PDF catalogs, Excel sheets, and CSV tables into a Canonical Matrix',
      'XML-guided expansion resolves column-suffix quantities (-FG, -SG) and splits multi-SKU lines',
      'Compares all 96 discrepancies cell by cell and runs a Heuristic Integrity Audit confirming a 100% Safe Catalog',
    ],
    metrics: [
      { label: 'Input Formats', value: 'PDF · XLSX · CSV' },
      { label: 'Discrepancies Verified', value: '96 Cells' },
      { label: 'Heuristic Audit', value: '100% Safe Catalog', positive: true },
    ],
    frames: [
      {
        src: '/SERVEX/frames/frame-19-el-servex-pricebook-bridge.jpg',
        label: 'Automated Pipeline Overview',
        caption: 'Drop the vendor files, run the command, and let ALYSA execute end-to-end.',
        timestamp: '04:49',
      },
      {
        src: '/SERVEX/frames/frame-20-el-servex-pricebook-upload.jpg',
        label: 'Pricebook Compiler Dropzone',
        caption: 'Upload primary price lists and stack complementary addendum files before clicking Analyze file.',
        timestamp: '05:13',
      },
      {
        src: '/SERVEX/frames/frame-21-el-servex-pricebook-execute.jpg',
        label: '/executeProcess · 96 Discrepancies',
        caption: 'Matrix Comparative Audit & Heuristic Integrity Detection confirming 0 anomalies and 100% Safe Catalog.',
        timestamp: '05:31',
      },
    ],
  },
  {
    number: '05',
    id: 'step-live-edit',
    phase: 'SURGICAL LIVE EDITING',
    title: 'Edit Like Excel—or Command ALYSA in Plain English',
    headline: 'Unlock Edit & Update for surgical control: filter SKUs and apply bulk pricing rules in seconds.',
    description:
      'Need direct manual control or targeted pricing rules? Click Edit & Update to open the split-screen Matrix + ALYSA panel. Tweak individual cells manually like Excel, or instruct ALYSA in natural language to execute deterministic MCP rules with built-in $0 cell protection.',
    command: 'code_mode_execute_plan · 11 hits (741.75ms)',
    highlights: [
      'Command 1: Filter 11 products ending in -FG and apply +8% across full matrix (33 cells updated, 22 $0 cells protected untouched)',
      'Command 2: Isolate 35 products over $600 USD and apply +$3 USD without touching any other SKU',
      '44 rows cleanly modified and synced in real time—with instant undo and filter isolation',
    ],
    metrics: [
      { label: 'Rule 1 (-FG)', value: '11 SKUs · +8%', positive: true },
      { label: 'Rule 2 (>$600)', value: '35 SKUs · +$3', positive: true },
      { label: 'Total Modified', value: '44 Rows' },
      { label: '$0 Protection', value: '22 Cells Guarded' },
    ],
    frames: [
      {
        src: '/SERVEX/frames/frame-23-el-alysa-matrix-zoom.jpg',
        label: '01 · Click Edit & Update',
        caption: 'One click on Edit & Update unlocks full AI-assisted matrix editing power.',
        timestamp: '06:00',
      },
      {
        src: '/SERVEX/frames/frame-24-el-alysa-excel-or-chat.jpg',
        label: '02 · Excel or Natural Language',
        caption: 'Operate manually like Excel—or simply tell ALYSA what pricing rule to execute.',
        timestamp: '06:11',
      },
      {
        src: '/SERVEX/frames/frame-25a-live-edit-fg.jpg',
        label: '03 · -FG Filter (+8% in 741ms)',
        caption: 'code_mode_execute_plan updates 11 filtered products by +8% while protecting 22 $0 cells.',
        timestamp: '06:27',
      },
      {
        src: '/SERVEX/frames/frame-25-el-alysa-live-edit.jpg',
        label: '04 · >$600 Isolation (44 Modified)',
        caption: 'Isolating 35 products over $600 USD and applying +$3 USD—44 modified rows synced live.',
        timestamp: '06:34',
      },
    ],
  },
  {
    number: '06',
    id: 'step-pre-audit',
    phase: 'PRE-AUDIT VERIFICATION',
    title: 'Zero-Blindness Pre-Comparison Confirmation',
    headline: 'Before touching the master XML, a deterministic Pre-Audit modal confirms every single delta.',
    description:
      'Once you finish editing, ALYSA takes over verification. Clearing the filter and running comparison opens the PRE-AUDIT confirmation modal—summarizing every moved List Price and Option Price before a single byte of XML is committed.',
    highlights: [
      'Confirms 44 List Price changes and 22 Option Price modifications before execution',
      'Breaks down affected option families: -FG (Felt Glide · 11 products) and -SG (Steel Glide · 11 products)',
      'Allows returning to Keep Editing or clicking Confirm & Run Comparison with 100% confidence',
    ],
    metrics: [
      { label: 'List Prices', value: '44 Updated' },
      { label: 'Option Prices', value: '22 Updated' },
      { label: 'New / Removed', value: '+0 / -0' },
    ],
    frames: [
      {
        src: '/SERVEX/frames/frame-26-el-alysa-rest-handled.jpg',
        label: 'ALYSA Handles the Rest',
        caption: 'You make the pricing decisions—ALYSA handles pre-audit, comparison, and XML injection.',
        timestamp: '06:52',
      },
      {
        src: '/SERVEX/frames/frame-27-el-alysa-pre-audit.jpg',
        label: 'Pre-Audit Modal',
        caption: 'Pre-comparison confirmation summarizing 44 List Prices and 22 Option Prices before commit.',
        timestamp: '07:07',
      },
    ],
  },
  {
    number: '07',
    id: 'step-injection',
    phase: 'CERTIFIED XML INJECTION',
    title: 'Comparative Audit & Surgical Injection into Master XML',
    headline: '108 verified discrepancies injected directly into WBS.XML with zero structural damage.',
    description:
      'Upon confirmation, the deterministic comparison engine audits all 108 cell-level modifications, runs the heuristic safety detector (0 anomalies, 100% Safe Catalog), and executes surgical XML injection—preserving 100% of original structure, namespaces, 3D symbols, and commercial tags.',
    command: '/executeProcess → inject_xml(WBS.XML, 108_changes)',
    highlights: [
      'Cell-by-cell comparative matrix verifies previous price, new price, and exact % variation',
      'Heuristic Integrity Audit certifies 0 price jumps, 0 empty cells, and 0 schema errors',
      'Surgical XML injection modifies only target price nodes—preserving 100% of CET geometry and links',
    ],
    metrics: [
      { label: 'Injected Changes', value: '108 Cells' },
      { label: 'DOM Errors', value: '0 Errors', positive: true },
      { label: 'Catalog Status', value: '100% Safe', positive: true },
    ],
    frames: [
      {
        src: '/SERVEX/frames/frame-28-el-alysa-final-inject.jpg',
        label: 'Final Audit & XML Injection',
        caption: 'Step 2 of 2: Injecting 108 certified modifications directly into the original master XML tree.',
        timestamp: '07:25',
      },
    ],
  },
  {
    number: '08',
    id: 'step-deliverables',
    phase: 'CERTIFIED DELIVERABLES',
    title: '4 Production Artifacts & 8-Page Executive Audit PDF',
    headline: 'Every run packages the exact four deliverables clients and CET engineers need.',
    description:
      'Whether executed through the automated pricebook pipeline or conversational live editing, ALYSA packages four synchronized, client-ready artifacts—including an 8-page executive PDF audit report with full before-and-after traceability and zero manual formatting.',
    highlights: [
      '1. Certified .XML Catalog — Ready to import directly into Configura CET Designer',
      '2. Styled .XLSX Workbook — Clean price matrix for offline review or client sign-off',
      '3. .CSV Discrepancy Log — Filtered to show only the exact 108 changed cells & % variance',
      '4. 8-Page Executive Audit .PDF — SERVEX_Audit_Report_WBS.pdf with full before/after traceability',
    ],
    metrics: [
      { label: 'Deliverables', value: '4 Files' },
      { label: 'Formats', value: 'XML · XLSX · CSV · PDF' },
      { label: 'Audit Report', value: '8 Pages Auto-Built' },
    ],
    frames: [
      {
        src: '/SERVEX/frames/frame-29-el-alysa-deliverables.jpg',
        label: '4 Certified Deliverables Hub',
        caption: 'XML Catalog Updated — 108 changes injected into WBS.XML with CSV diff, XLSX, and PDF.',
        timestamp: '07:43',
      },
      {
        src: '/SERVEX/frames/frame-30-el-alysa-pdf-mac.jpg',
        label: '8-Page Executive Audit PDF',
        caption: 'SERVEX_Audit_Report_WBS.pdf opened in macOS Preview: complete before/after cell traceability.',
        timestamp: '07:57',
      },
    ],
  },
  {
    number: '09',
    id: 'step-vault',
    phase: 'PERSISTENT GOVERNANCE VAULT',
    title: 'Process & Catalog History Vault (Row-Level Security)',
    headline: 'Every catalog run is archived in its exact state—ready to audit, resume, or roll back anytime.',
    description:
      'Inside the Process & Catalog History vault, every production execution—such as PROC #8 for LES-012626.xml (532 models, 2,995 features, 17,205 options)—is permanently indexed under enterprise Row-Level Security. Re-open the live matrix, download certified XML, or inspect past chat decisions in one click.',
    highlights: [
      'Complete process dossiers with XML Schema, AI Audit & Changes, Conversation log, and Export files',
      'Enterprise Row-Level Security (RLS) isolates every workspace and client catalog',
      'Instant rollback, audit trail compliance, and zero lost work across catalog quarters',
    ],
    metrics: [
      { label: 'Sample Vault Run', value: 'LES-012626.xml' },
      { label: 'Models Indexed', value: '532' },
      { label: 'Options Tracked', value: '17,205' },
      { label: 'Security', value: 'RLS Active', positive: true },
    ],
    frames: [
      {
        src: '/SERVEX/frames/frame-31-el-alysa-process-library.jpg',
        label: 'Process & Catalog History Vault',
        caption: 'Persistent RLS vault displaying LES-012626.xml dossier: 532 models, 2,995 features, 17,205 options.',
        timestamp: '08:10',
      },
    ],
  },
  {
    number: '10',
    id: 'step-cet-ready',
    phase: 'PRODUCTION DEPLOYMENT',
    title: 'Validated OFDA XML — Ready for CET Designer',
    headline: 'From raw vendor files to a certified OFDA XML ready to drop straight into CET Designer.',
    description:
      'The dark mirror of the original XML tour: WBS_updated.XML injected by SERVEX Harness AI, 100% CET Certified. Every 3D .cmsym symbol, thumbnail, material reference, and updated price tag is intact and validated—eliminating production surprises forever.',
    highlights: [
      '100% OFDA 4.0 schema compliance verified prior to delivery',
      'All 3D symbols, textures, and feature cross-references untouched',
      'Direct drop-in deployment to Configura CET Designer & Marketplace',
    ],
    metrics: [
      { label: 'Output File', value: 'WBS_updated.XML' },
      { label: 'CET Certification', value: '100% Verified', positive: true },
      { label: 'Deployment', value: 'Drop-In Ready' },
    ],
    frames: [
      {
        src: '/SERVEX/frames/frame-32-el-xml-injected-dark.jpg',
        label: 'WBS_updated.XML · Certified',
        caption: 'WBS_updated.XML injected by SERVEX Harness AI — 100% CET Certified, ready for CET Designer.',
        timestamp: '08:24',
      },
    ],
  },
];
