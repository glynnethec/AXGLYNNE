import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const BASE = 480;

const ease = Easing.bezier(0.25, 0.1, 0.25, 1);
const easeOut = Easing.bezier(0.16, 1, 0.3, 1);

const FONT_WIN = '"Segoe UI", Tahoma, -apple-system, BlinkMacSystemFont, sans-serif';

const MAIN_TABS = [
  "Project",
  "Product Catalogues",
  "Products",
  "Features",
  "Materials",
  "MDB",
  "Geometry",
  "Validation",
  "Scheme",
  "Data Import",
  "Utilities",
  "Publish",
] as const;

const SUB_TABS = [
  "Add. Prods",
  "Features",
  "Materials",
  "Models",
  "Layers",
  "Params",
  "Prev. Img.",
  "App. Areas",
  "Ext Ref Keys",
  "Connectors",
  "Misc Files",
  "Notes",
] as const;

type MenuIconKind =
  | "new"
  | "open"
  | "revert"
  | "close"
  | "closeAll"
  | "save"
  | "saveAs"
  | "saveAll"
  | "panel"
  | "exit";

type FileMenuItem =
  | {
      type: "item";
      label: string;
      shortcut?: string;
      icon?: MenuIconKind;
      disabled?: boolean;
      pin?: boolean;
      keyId?: string;
    }
  | { type: "sep" }
  | { type: "muted"; label: string };

const FILE_MENU_ITEMS: FileMenuItem[] = [
  { type: "item", label: "New ...", shortcut: "Ctrl+N", icon: "new" },
  { type: "item", label: "Open ...", shortcut: "Ctrl+O", icon: "open" },
  { type: "item", label: "Revert", shortcut: "Ctrl+R", icon: "revert", disabled: true },
  { type: "item", label: "Close", icon: "close" },
  { type: "item", label: "Close All", icon: "closeAll" },
  { type: "item", label: "Save", shortcut: "Ctrl+S", icon: "save", disabled: true },
  { type: "item", label: "Save As ...", shortcut: "Ctrl+Shift+S", icon: "saveAs" },
  { type: "item", label: "Save All", shortcut: "Ctrl+Alt+Shift+S", icon: "saveAll" },
  { type: "item", label: "Export To SIF (BETA) ...", keyId: "sif" },
  { type: "sep" },
  { type: "muted", label: "No Bookmark" },
  { type: "sep" },
  { type: "item", label: "WBD.db3", pin: true, keyId: "wbd" },
  { type: "item", label: "RBS-FLEX CONSTRAINT EXAMPLE 2.XML", pin: true },
  { type: "item", label: "RBS-FLEX CONSTRAINT EXAMPLE 3.XML", pin: true },
  { type: "item", label: "lld.db3", pin: true },
  { type: "item", label: "whc.db3", pin: true },
  { type: "sep" },
  { type: "item", label: "Creator Control Panel ...", icon: "panel" },
  { type: "sep" },
  { type: "item", label: "Close Creator ...", shortcut: "Alt+F4", icon: "exit" },
];

const ADD_PRODS_LIST = [
  'CK6079 - Computer Kiosk, Thick PVC Edge Panels & Square Front Edge, 3 Grommets, 34" Metal Wire Management, 28"H or 38"H W',
  'CK6079-AD - Computer Kiosk, Thick PVC Edge Panels & Square Front Edge, 2 Grommets, 34" Metal Wire Management, 28"H or 38"H',
  'CK7079 - Computer Kiosk, Adjustable Work Surface 38"H, 3 grommets, Beveled Lotz Armor Edge Top',
  'CK7079-AD - Computer Kiosk Adder Unit, Adj Work Surface 38"H, 2 grommets, Beveled Lotz Armor Edge Top',
  'ELO6067-EJA - ELO Plymouth Desk, 3mm Edge Top, 4 Junior Adjustable 1.25" Square Legs, 36"W x 24"D x 21.25 - 26.25"H',
  'ELO6171-EJA - ELO Plymouth II Desk, 3mm Edge Top, 4 Junior Adjustable 1.25" Square Legs, 27.5"W x 20"D x 21.25 - 26.25"H',
  'ELO6173-EJA - ELO Plymouth II XL Desk, 3mm Edge Top, 4 Junior Adjustable 1.25" Square Legs, 36"W x 24"D x 21.25 - 26.25"H',
  'ELO6174-EJA - ELO Plymouth II Desk, 3mm Edge Top, 4 Junior Adjustable 1.25" Square Legs, 27.5"W x 20"D x 21.25 - 26.25"H',
  'ELO6216-EJA - ELO Connect 6 Desk, 3mm Edge Top, 4 Junior Adjustable 1.25" Square Legs, 30"W x 18"D x 21.25 - 26.25"H',
  'ELO6217-EJA - ELO Connect 6 Desk, 3mm Edge Top, 4 Junior Adjustable 1.25" Square Legs, 33"W x 18"D x 21.25 - 26.25"H',
  'ELO6218-EJA - ELO Connect 6 XL Desk, 3mm Edge Top, 4 Junior Adjustable 1.25" Square Legs, 32"W x 18"D x 21.25 - 26.25"H',
];

const PRODUCT_VIEW_TREE: Array<{
  indent: number;
  expand?: "+" | "-";
  badge: "P" | "M" | "E" | "N" | "F";
  label: string;
  keyId?: string;
}> = [
  {
    indent: 0,
    expand: "-",
    badge: "P",
    label:
      'ELO6067-EJA - ELO Plymouth Desk, 3mm Edge Top, 4 Junior Adjustable 1.25" Square Legs, 36"W x 24"D x 21.25 - 26.25"H',
  },
  { indent: 1, badge: "M", label: "Black Plastic - Black Plastic" },
  { indent: 1, badge: "M", label: "Silver - Silver" },
  { indent: 1, badge: "E", label: "3-ELO6067-EJA (3DAndPlanView)" },
  { indent: 1, expand: "+", badge: "N", label: "ELO6067-EJA" },
  { indent: 1, expand: "+", badge: "F", label: "364-ELO-ADJ-TOP_01 - Top Finish" },
  { indent: 1, expand: "+", badge: "F", label: "ELO-THICKPVCED - Edge Band Option" },
  { indent: 1, expand: "+", badge: "F", label: "ELO-FRAME - Frame Color Option" },
  { indent: 1, expand: "+", badge: "F", label: "ELO-CTGL - Glide & Caster Options", keyId: "ctgl" },
  { indent: 1, expand: "+", badge: "F", label: "BPH - BackPack Hook Option" },
  { indent: 1, expand: "+", badge: "F", label: "UD-ELO1 - Storage Accessories" },
  { indent: 1, expand: "+", badge: "F", label: "GTR - Tote Runners" },
  { indent: 1, expand: "+", badge: "F", label: "SWIVEL-CUP-HOLDER - Cup Holder Option" },
];

const PRODUCT_ROWS: Array<[string, string, string, string, boolean, string, string, string]> = [
  ["1", "CK6079", "Computer Kiosk, Thick PVC Edge Panels & Square Front", "$3,807.00", false, "", "Symbols\\3-CK6079.cmsym", "[Black Plastic:AFUTL-3-GCPL"],
  ["2", "CK6079-AD", "Computer Kiosk, Thick PVC Edge Panels & Square Front", "$2,859.00", false, "", "Symbols\\3-CK6079-AD.cmsym", "[Black Plastic:AFUTL-3-GCPL"],
  ["3", "CK7079", 'Computer Kiosk, Adjustable Work Surface 38"H, 3 grom', "$3,807.00", false, "", "Symbols\\3-CK7079.cmsym", "[Black Plastic:AFUTL-3-GCPL"],
  ["4", "CK7079-AD", 'Computer Kiosk Adder Unit, Adj Work Surface 38"H, 2 g', "$2,859.00", false, "", "Symbols\\3-CK7079-AD.cmsym", "[Black Plastic:AFUTL-3-GCPL"],
  ["5", "ELO6067-EJA", "ELO Plymouth Desk, 3mm Edge Top, 4 Junior Adjustabl", "$513.00", false, "", "Symbols\\3-ELO6067-EJA.cmsym", "[Black Plastic:AFUTL-3-HWPL"],
  ["6", "ELO6171-EJA", "ELO Plymouth II Desk, 3mm Edge Top, 4 Junior Adjustal", "$438.00", false, "0 in", "Symbols\\3-ELO6171-EJA.cmsym", "[Silver_PL:AFUTL-3-GDPL]"],
  ["7", "ELO6173-EJA", "ELO Plymouth II XL Desk, 3mm Edge Top, 4 Junior Adju", "$513.00", false, "0 in", "Symbols\\3-ELO6173-EJA.cmsym", "[Black Plastic:AFUTL-3-HWPL"],
  ["8", "ELO6174-EJA", "ELO Plymouth II Desk, 3mm Edge Top, 4 Junior Adjustal", "$438.00", false, "", "Symbols\\3-ELO6174-EJA.cmsym", "[Black Plastic:AFUTL-3-HWPL"],
  ["9", "ELO6216-EJA", "ELO Connect 6 Desk, 3mm Edge Top, 4 Junior Adjustabl", "$437.00", false, "", "Symbols\\3-ELO6216-EJA.cmsym", "[Black Plastic:AFUTL-3-HWPL"],
  ["10", "ELO6217-EJA", "ELO Connect 6 Desk, 3mm Edge Top, 4 Junior Adjustabl", "$473.00", false, "0 in", "Symbols\\3-ELO6217-EJA.cmsym", "[Black Plastic:AFUTL-3-HWPL"],
  ["11", "ELO6218-EJA", "ELO Connect 6 XL Desk, 3mm Edge Top, 4 Junior Adjust", "$443.00", false, "0 in", "Symbols\\3-ELO6218-EJA.cmsym", "[Black Plastic:AFUTL-3-HWPL"],
  ["12", "ELO6316-EJA", "ELO Loyal Desk, 3mm Edge Top, 4 Junior Adjustable 1.2", "$456.00", false, "0 in", "Symbols\\3-ELO6316-EJA.cmsym", "[Black Plastic:AFUTL-3-HWPL"],
  ["13", "ELO6317-EJA", "ELO Mini Diamond Desk, 3mm Edge Top, 3 Junior Adju", "$413.00", false, "", "Symbols\\3-ELO6317-EJA.cmsym", "[Black Plastic:AFUTL-3-HWPL"],
  ["14", "ELO6318-EJA", "ELO Diamond Desk, 3mm Edge Top, 4 Junior Adjustabl", "$485.00", false, "", "Symbols\\3-ELO6318-EJA.cmsym", "[Black Plastic:AFUTL-3-HWPL"],
  ["15", "ELO6323-EJA", "ELO Loyal XL Desk, 3mm Edge Top, 4 Junior Adjustable", "$463.00", false, "0 in", "Symbols\\3-ELO6323-EJA.cmsym", "[Black Plastic:AFUTL-3-HWPL"],
  ["16", "ELO6364-EJA", "ELO Plymouth Desk, 3mm Edge Top, 4 Junior Adjustabl", "$488.00", false, "", "Symbols\\3-ELO6364-EJA.cmsym", "[Black Plastic:AFUTL-3-HWPL"],
  ["17", "ELO6366-EJA", "ELO Plymouth II Desk, 3mm Edge Top, 4 Junior Adjustal", "$488.00", false, "", "Symbols\\3-ELO6366-EJA.cmsym", "[Black Plastic:AFUTL-3-HWPL"],
  ["18", "ELO6400-EJA", "ELO Connect 4 Desk, 3mm Edge Top, 4 Junior Adjustabl", "$468.00", true, "0 in", "Symbols\\3-ELO6400-EJA.cmsym", "[Black Plastic:AFUTL-3-HWPL"],
  ["19", "ELO6500-EJA", "ELO Ocho Desk, 3mm Edge Top, 4 Junior Adjustable 1.2", "$464.00", false, "", "Symbols\\3-ELO6500-EJA.cmsym", "[Black Plastic:AFUTL-3-HWPL"],
  ["20", "ELO6600-EJA", "ELO Adapt Desk, 3mm Edge Top, 4 Junior Adjustable 1", "$474.00", false, "", "Symbols\\3-ELO6600-EJA.cmsym", "[Black Plastic:AFUTL-3-HWPL"],
  ["21", "ELO6601-EJA", "ELO Adapt XL Desk, 3mm Edge Top, 4 Junior Adjustable", "$487.00", false, "", "Symbols\\3-ELO6601-EJA.cmsym", "[Black Plastic:AFUTL-3-HWPL"],
  ["22", "ELO6809-EJA", "ELO Mini Nimbus Desk, 3mm Edge Top, 4 Junior Adjust", "$474.00", false, "", "Symbols\\3-ELO6809-EJA.cmsym", "[Black Plastic:AFUTL-3-HWPL"],
  ["23", "ELO6810-EJA", "ELO Adapt II Desk, 3mm Edge Top, 4 Junior Adjustable", "$474.00", false, "", "Symbols\\3-ELO6810-EJA.cmsym", "[Black Plastic:AFUTL-3-HWPL"],
  ["24", "ELO6811-EJA", "ELO Mini Tide Desk, 3mm Edge Top, 4 Junior Adjustabl", "$468.00", false, "0 in", "Symbols\\3-ELO6811-EJA.cmsym", "[Black Plastic:AFUTL-3-HWPL"],
  ["25", "ELO6813-EJA", "ELO Arcadia Desk, 3mm Edge Top, 4 Junior Adjustable 1", "$472.00", false, "0 in", "Symbols\\3-ELO6813-EJA.cmsym", "[Black Plastic:AFUTL-3-HWPL"],
];

const FEATURE_ROWS: Array<[string, string, string, string, string, string]> = [
  ["196", "ELEVATE-Std-HPL-AL", "Standard HPL", "-04", "Extra: 63,", ""],
  ["197", "ELEVATE-023-TOP", "Top Finish", "Standard HPL", "Extra: 4,", ""],
  ["198", "ELEVATE-CRANK-CASTER", "Casters", "~", "Extra: 2,", ""],
  ["199", "ELEVATE-CT", "Glide Options", "GD", "Extra: 2,", ""],
  ["200", "ELEVATE-FRAME", "Frame Color Option", "G4", "Extra: 2,", ""],
  ["201", "ELEVATE-FRAME-PNH", "Frame Color Option", "G4", "Extra: 2,", ""],
  ["202", "ELEVATE-FRAME-PNX", "Frame Color Option", "G4", "Extra: 2,", ""],
  ["203", "ELEVATE-GROMMET", "Grommet Option", "~", "Extra: 2,", ""],
  ["204", "ELEVATE-HPL", "Standard HPL", "-04", "Extra: 63,", ""],
  ["205", "ELEVATE-Std-HPL", "Standard HPL", "-04", "Extra: 63,", ""],
  ["206", "ELO-CTGL", "Glide & Caster Options", "NMG", "Extra: 6,", ""],
  ["207", "ELO-FRAME", "Frame Color Option", "G4", "Extra: 2,", ""],
  ["208", "ELO-Std-HPL", "Standard HPL", "-04", "Extra: 63,", "EloTop"],
  ["209", "ELO-THICKPVCED", "Edge Band Option", "-04", "Extra: 41,", ""],
  ["210", "ELO6040-EJA-TOPFIN", "Top Finish", "HPL", "Extra: 4,", ""],
  ["211", "ELO7040-EJA-TOPFIN", "Top Finish", "HPL", "Extra: 4,", ""],
  ["212", "ELP-FRAME", "Frame Color Option", "G4", "Extra: 1,", ""],
  ["213", "ELP6040-ADJ-TOPFIN", "Top Finish", "HPL", "Extra: 4,", ""],
  ["214", "ELP6040-EJA-TOPFIN", "Top Finish", "HPL", "Extra: 4,", ""],
];

const OPTION_ROWS: Array<[string, string, string, string]> = [
  ["1", "NMG", '1.375" Non-marring Glides', "$0.00"],
  ["2", "CA", "Dual Wheel Locking Casters", "$49.00"],
  ["3", "2CA", "Wheelbarrow With Dual Wheel L...", "$34.00"],
  ["4", "SG", "Steel Glides", "$17.00"],
  ["5", "HG", "Grand Hank Glides", "$22.00"],
  ["6", "FG", '1.25" Soft Touch Glides', "$17.00"],
];

/** Configura CET colorful swirl/pinwheel logo (exact Place Product / 3D cube mark) */
const CetPinwheel: React.FC<{ size?: number }> = ({ size = 76 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <g transform="translate(50,50)">
      <path d="M0,-44 L22,-22 L0,0 Z" fill="#84CC16" />
      <path d="M22,-22 L44,0 L0,0 Z" fill="#FACC15" />
      <path d="M44,0 L22,22 L0,0 Z" fill="#38BDF8" />
      <path d="M22,22 L0,44 L0,0 Z" fill="#2563EB" />
      <path d="M0,44 L-22,22 L0,0 Z" fill="#7C3AED" />
      <path d="M-22,22 L-44,0 L0,0 Z" fill="#DB2777" />
      <path d="M-44,0 L-22,-22 L0,0 Z" fill="#F97316" />
      <path d="M-22,-22 L0,-44 L0,0 Z" fill="#A3E635" />
      <circle cx="0" cy="0" r="22" fill="#FFFFFF" />
      <path
        d="M-8,-6 A11,11 0 1,1 -10,6"
        fill="none"
        stroke="#4B5563"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <polygon points="-13,3 -6,8 -12,11" fill="#4B5563" />
    </g>
  </svg>
);

/** Isometric 3D cube with Configura swirl texture (exact 3D View placeholder) */
const Cet3DCube: React.FC = () => (
  <svg width="136" height="148" viewBox="0 0 140 150">
    {/* Top face */}
    <polygon points="70,12 126,38 70,64 14,38" fill="#A3A3A3" stroke="#737373" strokeWidth="1" />
    {/* Left face */}
    <polygon points="14,38 70,64 70,132 14,106" fill="#7E8287" stroke="#6B7280" strokeWidth="1" />
    {/* Right face */}
    <polygon points="126,38 70,64 70,132 126,106" fill="#9CA3AF" stroke="#6B7280" strokeWidth="1" />
    {/* Subtle swirl emblem on front-left & right faces */}
    <g transform="translate(42,84) skewY(24) scale(0.42)">
      <circle cx="0" cy="0" r="32" fill="#FDE047" opacity="0.65" />
      <path d="M0,-32 A32,32 0 0,1 32,0 L0,0 Z" fill="#38BDF8" opacity="0.7" />
      <path d="M0,32 A32,32 0 0,1 -32,0 L0,0 Z" fill="#F472B6" opacity="0.7" />
      <circle cx="0" cy="0" r="14" fill="#FFFFFF" />
    </g>
    <g transform="translate(98,84) skewY(-24) scale(0.42)">
      <circle cx="0" cy="0" r="32" fill="#86EFAC" opacity="0.7" />
      <path d="M0,-32 A32,32 0 0,1 32,0 L0,0 Z" fill="#FACC15" opacity="0.7" />
      <path d="M0,32 A32,32 0 0,1 -32,0 L0,0 Z" fill="#818CF8" opacity="0.7" />
      <circle cx="0" cy="0" r="14" fill="#FFFFFF" />
    </g>
    <g transform="translate(70,38) scale(0.6, 0.34)">
      <circle cx="0" cy="0" r="32" fill="#E5E7EB" opacity="0.9" />
      <circle cx="0" cy="0" r="16" fill="#FFFFFF" />
    </g>
  </svg>
);

/** Small icon for File dropdown items */
const MenuIcon: React.FC<{ kind?: MenuIconKind }> = ({ kind }) => {
  if (!kind) return <span style={{ width: 15, display: "inline-block" }} />;
  const common: React.CSSProperties = {
    width: 15,
    height: 15,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 11,
    flexShrink: 0,
  };
  switch (kind) {
    case "new":
      return (
        <span style={common}>
          <svg width="12" height="13" viewBox="0 0 12 13">
            <path d="M2,1 H8 L10,3 V12 H2 Z" fill="#FFFFFF" stroke="#6B7280" strokeWidth="1" />
          </svg>
        </span>
      );
    case "open":
      return (
        <span style={common}>
          <svg width="13" height="12" viewBox="0 0 13 12">
            <path d="M1,3 H5 L6,4.5 H12 V10.5 H1 Z" fill="#FBBF24" stroke="#B45309" strokeWidth="0.9" />
          </svg>
        </span>
      );
    case "revert":
      return <span style={{ ...common, color: "#22C55E", fontWeight: 700 }}>↻</span>;
    case "close":
      return <span style={{ ...common, color: "#2563EB", fontWeight: 700 }}>✕</span>;
    case "closeAll":
      return <span style={{ ...common, color: "#DC2626", fontWeight: 700 }}>✕</span>;
    case "save":
      return (
        <span style={common}>
          <svg width="12" height="12" viewBox="0 0 12 12">
            <rect x="1" y="1" width="10" height="10" fill="#D97706" stroke="#78350F" strokeWidth="0.8" />
            <rect x="3" y="1.5" width="5" height="3.5" fill="#FEF3C7" />
          </svg>
        </span>
      );
    case "saveAs":
    case "saveAll":
      return (
        <span style={common}>
          <svg width="12" height="12" viewBox="0 0 12 12">
            <rect x="1" y="1" width="10" height="10" fill="#65A30D" stroke="#365314" strokeWidth="0.8" />
            <rect x="3" y="1.5" width="5" height="3.5" fill="#ECFCCB" />
          </svg>
        </span>
      );
    case "panel":
      return (
        <span style={common}>
          <svg width="13" height="11" viewBox="0 0 13 11">
            <rect x="1" y="1" width="11" height="9" fill="#FDE68A" stroke="#92400E" strokeWidth="0.9" />
            <rect x="2" y="2" width="9" height="2" fill="#F59E0B" />
          </svg>
        </span>
      );
    case "exit":
      return (
        <span
          style={{
            ...common,
            width: 12,
            height: 12,
            backgroundColor: "#DC2626",
            color: "#FFFFFF",
            fontSize: 9,
            borderRadius: 1,
            fontWeight: 700,
          }}
        >
          ×
        </span>
      );
  }
};

/** Authentic Windows arrow cursor + rotating wait ring ("rosca de carga") */
const WinCursor: React.FC<{
  x: number;
  y: number;
  frame: number;
  clicking?: boolean;
  wait?: boolean;
  waitOnly?: boolean;
}> = ({ x, y, frame, clicking = false, wait = false, waitOnly = false }) => {
  const spinDeg = (frame * 14) % 360;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        zIndex: 95,
        pointerEvents: "none",
        transform: `scale(${clicking ? 0.88 : 1})`,
        transformOrigin: "2px 2px",
      }}
    >
      {!waitOnly && (
        <svg width="22" height="22" viewBox="0 0 24 24" style={{ filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.35))" }}>
          <path
            d="M3 2 L3 19 L7.4 14.8 L11 21.3 L13.4 20 L9.8 13.5 L15.8 13.5 Z"
            fill="#FFFFFF"
            stroke="#111111"
            strokeWidth="1.35"
            strokeLinejoin="round"
          />
        </svg>
      )}
      {wait && (
        <svg
          width={waitOnly ? 26 : 18}
          height={waitOnly ? 26 : 18}
          viewBox="0 0 32 32"
          style={{
            position: "absolute",
            left: waitOnly ? -13 : 14,
            top: waitOnly ? -13 : 10,
            transform: `rotate(${spinDeg}deg)`,
            filter: "drop-shadow(0 1px 3px rgba(0,0,0,0.28))",
          }}
        >
          <circle cx="16" cy="16" r="12" fill="none" stroke="rgba(191,219,254,0.65)" strokeWidth="4.2" />
          <path
            d="M16 4 A12 12 0 0 1 28 16"
            fill="none"
            stroke="#2563EB"
            strokeWidth="4.2"
            strokeLinecap="round"
          />
          <path
            d="M28 16 A12 12 0 0 1 22 26.4"
            fill="none"
            stroke="#60A5FA"
            strokeWidth="4.2"
            strokeLinecap="round"
          />
        </svg>
      )}
    </div>
  );
};

/** CET Panel Box with exact header & [?] button */
const CetPanel: React.FC<{
  title: string;
  bodyBg?: string;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ title, bodyBg = "#E6E6E6", children, style }) => (
  <div
    style={{
      border: "1px solid #C8C8C8",
      backgroundColor: bodyBg,
      display: "flex",
      flexDirection: "column",
      overflow: "hidden",
      ...style,
    }}
  >
    <div
      style={{
        height: 21,
        padding: "0 6px",
        backgroundColor: "#F6F6F6",
        borderBottom: "1px solid #D4D4D4",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        fontSize: 10.5,
        color: "#222222",
        flexShrink: 0,
      }}
    >
      <span>{title}</span>
      <span
        style={{
          width: 14,
          height: 14,
          border: "1px solid #C8C8C8",
          backgroundColor: "#F3F3F3",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 9,
          color: "#555555",
          fontWeight: 600,
        }}
      >
        ?
      </span>
    </div>
    <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>{children}</div>
  </div>
);

/** Classic Windows glossy button */
const CetButton: React.FC<{
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ children, style }) => (
  <div
    style={{
      background: "linear-gradient(180deg, #FBFBFB 0%, #EBEBEB 100%)",
      border: "1px solid #C5C5C5",
      borderRadius: 2,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "#222222",
      fontSize: 10.5,
      ...style,
    }}
  >
    {children}
  </div>
);

/** Slate-blue Configura CET DataGrid header cell */
const gridHeaderStyle: React.CSSProperties = {
  background: "linear-gradient(180deg, #BDC6DA 0%, #A2AEC7 100%)",
  borderRight: "1px solid #8E9AB4",
  borderBottom: "1px solid #7E8AA4",
  color: "#1B2230",
  fontSize: 10,
  fontWeight: 600,
  padding: "3px 6px",
  textAlign: "left",
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
};

/** Slate-blue Configura CET DataGrid row index gutter cell */
const gridGutterStyle: React.CSSProperties = {
  backgroundColor: "#B3BDD4",
  borderRight: "1px solid #8E9AB4",
  borderBottom: "1px solid #9AA6BF",
  color: "#1F2937",
  fontSize: 10,
  textAlign: "center",
  padding: "2px 4px",
};

/** Small CET feature row icon (appears next to row index in Features grid) */
const FeatureRowIcon: React.FC = () => (
  <svg width="11" height="11" viewBox="0 0 12 12" style={{ display: "inline-block", verticalAlign: "middle" }}>
    <rect x="1" y="1" width="10" height="10" rx="1" fill="#F8FAFC" stroke="#64748B" strokeWidth="1" />
    <line x1="3" y1="4" x2="9" y2="4" stroke="#475569" strokeWidth="1" />
    <line x1="3" y1="6.5" x2="7.5" y2="6.5" stroke="#475569" strokeWidth="1" />
    <line x1="3" y1="9" x2="8.5" y2="9" stroke="#475569" strokeWidth="1" />
  </svg>
);

/** Crisp monochrome light-theme bottleneck callout popup anchored top-right */
const BottleneckPopup: React.FC<{
  badge: string;
  title: string;
  description: string;
  progress: number;
}> = ({ badge, title, description, progress }) => {
  const opacity = interpolate(progress, [0, 0.14, 0.88, 1], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const translateY = interpolate(progress, [0, 0.16], [-10, 0], {
    easing: easeOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scale = interpolate(progress, [0, 0.16], [0.96, 1], {
    easing: easeOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  if (opacity <= 0.01) return null;

  return (
    <div
      style={{
        position: "absolute",
        right: 28,
        top: 28,
        width: 560,
        backgroundColor: "rgba(255, 255, 255, 0.96)",
        border: "1.5px solid #D4D4D8",
        borderLeft: "5px solid #18181B",
        borderRadius: 16,
        padding: "20px 24px",
        boxShadow: "0 20px 52px rgba(0, 0, 0, 0.14)",
        color: "#18181B",
        zIndex: 110,
        pointerEvents: "none",
        opacity,
        transform: `translateY(${translateY}px) scale(${scale})`,
        transformOrigin: "right top",
        backdropFilter: "blur(10px)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
        <span
          style={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            backgroundColor: "#18181B",
            flexShrink: 0,
          }}
        />
        <span
          style={{
            fontSize: 13,
            fontWeight: 500,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            padding: "4px 12px",
            borderRadius: 999,
            backgroundColor: "#F4F4F5",
            border: "1px solid #E4E4E7",
            color: "#3F3F46",
          }}
        >
          {badge}
        </span>
      </div>
      <div style={{ fontSize: 22, fontWeight: 500, letterSpacing: "-0.02em", color: "#111111", lineHeight: 1.24, marginBottom: 8 }}>
        {title}
      </div>
      <div style={{ fontSize: 16, fontWeight: 400, color: "#52525B", lineHeight: 1.48 }}>
        {description}
      </div>
    </div>
  );
};

export const CetLegacyPainScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const safeDuration = Math.max(120, durationInFrames);
  const f = (frame / safeDuration) * BASE;

  const sceneOpacity = interpolate(f, [0, 10, 466, 480], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const containerScale = interpolate(f, [0, 14], [0.97, 1], {
    easing: easeOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Timeline (BASE = 480):
  // 0..28:    Full CET Catalogue Creator (Geometry empty, < No Name > [ null ])
  // 28..82:   Zoom into File menu (1.9x) -> hover Export To SIF -> click WBD.db3
  // 82..224:  SLOW PAINFUL LOADING (~4.7s) with rotating wait wheel, ToolTip bug & ticking 00:01->00:23 timer
  // 224..302: Zoom out -> Products tab (slate-blue grid) -> click ELO6067-EJA
  // 302..368: Geometry tab populated (red X list + Product View tree + 3D cube) -> right-click ELO-CTGL
  // 368..480: Features tab -> edit Options CA ($49.00 -> 55) -> freezes AGAIN with rotating wait wheel

  const zoomFactor =
    f < 28
      ? 1
      : f < 46
      ? interpolate(f, [28, 46], [1, 1.9], { easing: ease, extrapolateLeft: "clamp", extrapolateRight: "clamp" })
      : f < 224
      ? 1.9
      : f < 242
      ? interpolate(f, [224, 242], [1.9, 1], { easing: ease, extrapolateLeft: "clamp", extrapolateRight: "clamp" })
      : 1;

  // Authentic legacy UI lag windows (tab switches & heavy repaints hang before rendering)
  const isProductsTabLag = f >= 244 && f < 257;
  const isGeometryTabLag = f >= 302 && f < 316;
  const isContextMenuLag = f >= 342 && f < 349;
  const isFeaturesTabLag = f >= 364 && f < 379;
  const isCellFocusLag = f >= 397 && f < 403;
  const isUiLagging =
    isProductsTabLag || isGeometryTabLag || isContextMenuLag || isFeaturesTabLag || isCellFocusLag;

  const activeMainTab: (typeof MAIN_TABS)[number] =
    f < 252 ? "Geometry" : f < 310 ? "Products" : f < 374 ? "Geometry" : "Features";

  const fileMenuOpen = f >= 40 && f < 82;
  const wbdClicked = f >= 80;
  const isDbLoading = f >= 82 && f < 224;
  const wbdLoaded = f >= 224;
  const showTooltipBug = f >= 134 && f < 218;
  const productSelectedInGeo = f >= 310;
  const contextMenuOpen = f >= 349 && f < 368;
  const isFrozen = f >= 420;

  // Chunky, sluggish table/tree repaint counts (simulating pegged Windows UI thread)
  const visibleProductRows =
    f < 253
      ? 0
      : Math.min(PRODUCT_ROWS.length, Math.floor((f - 252) / 1.4) * 5 + 4);
  const visibleAddProds =
    f < 312
      ? 0
      : Math.min(ADD_PRODS_LIST.length, Math.floor((f - 311) / 1.5) * 3 + 2);
  const visibleProductTreeNodes =
    f < 313
      ? 0
      : Math.min(PRODUCT_VIEW_TREE.length, Math.floor((f - 312) / 1.3) * 3 + 2);
  const show3DCube = productSelectedInGeo && f >= 321;
  const visibleFeatureRows =
    f < 376
      ? 0
      : Math.min(FEATURE_ROWS.length, Math.floor((f - 375) / 1.2) * 5 + 4);
  const visibleOptionRows =
    f < 381
      ? 0
      : Math.min(OPTION_ROWS.length, Math.floor((f - 380) / 1.4) * 2 + 2);

  // Simulated elapsed seconds during slow load (00:01 -> 00:23) and save freeze (00:01 -> 00:19)
  const loadElapsedSec = Math.min(
    23,
    Math.max(1, Math.floor(interpolate(f, [82, 222], [1, 23], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })))
  );
  const saveElapsedSec = Math.min(
    19,
    Math.max(1, Math.floor(interpolate(f, [420, 474], [1, 19], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })))
  );

  const headerProjectText = isFrozen
    ? "WB MANUFACTURING - WB Manufacturing [ WBD.db3 ] (Not Responding)"
    : isDbLoading && f >= 148
    ? "< No Name > [ null ] (Not Responding)"
    : isUiLagging && f >= 244
    ? "WB MANUFACTURING - WB Manufacturing [ WBD.db3 ] (Busy...)"
    : wbdLoaded
    ? "WB MANUFACTURING - WB Manufacturing [ WBD.db3 ]"
    : "< No Name > [ null ]";

  const statusBarText = isFrozen
    ? `Saving option CA ($55.00) to WBD.db3... UI Thread blocked (00:${String(saveElapsedSec).padStart(2, "0")}s)`
    : isDbLoading
    ? `Loading local SQLite catalogue WBD.db3 (148 MB)... Parsing tables (00:${String(loadElapsedSec).padStart(2, "0")}s)`
    : isProductsTabLag
    ? "Querying Products table (4,218 SKUs)... Repainting grid..."
    : isGeometryTabLag
    ? "Loading Product View & 3D Geometry cache for ELO6067-EJA..."
    : isFeaturesTabLag
    ? "Resolving Feature ELO-CTGL & Options rows... Please wait..."
    : isCellFocusLag
    ? "Locking cell Price [P1] [USD] for manual edit..."
    : wbdLoaded
    ? "WBD.db3 · 4,218 Products · 1,194 Features · RAM: 1,842 MB"
    : "Ready · No catalogue loaded";

  // Precise cursor path (exact 1720x930 inner window coords so cursor tip hits each target center)
  let cursorX = 760;
  let cursorY = 440;
  let cursorClick = false;

  if (f < 40) {
    // Move to "File" menu button (x=24, y=36)
    const p = interpolate(f, [12, 38], [0, 1], { easing: ease, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    cursorX = interpolate(p, [0, 1], [620, 24]);
    cursorY = interpolate(p, [0, 1], [360, 36]);
    cursorClick = f >= 38 && f < 42;
  } else if (f < 82) {
    if (f < 58) {
      // Hover "Export To SIF (BETA) ..." (x=90, y=219)
      const p = interpolate(f, [42, 56], [0, 1], { easing: ease, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      cursorX = interpolate(p, [0, 1], [24, 90]);
      cursorY = interpolate(p, [0, 1], [36, 219]);
    } else {
      // Click "WBD.db3" (x=80, y=272)
      const p = interpolate(f, [58, 76], [0, 1], { easing: ease, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      cursorX = interpolate(p, [0, 1], [90, 80]);
      cursorY = interpolate(p, [0, 1], [219, 272]);
      cursorClick = f >= 76 && f < 82;
    }
  } else if (f < 224) {
    // Cursor moves onto the stuck Text/Show fields while waiting for WBD.db3 to load
    const p1 = interpolate(f, [84, 118], [0, 1], { easing: ease, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const driftX = interpolate(f, [120, 220], [0, 26], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    cursorX = interpolate(p1, [0, 1], [80, 390]) + driftX;
    cursorY = interpolate(p1, [0, 1], [272, 304]);
  } else if (f < 257) {
    // Click "Products" main tab (x=192, y=62) and wait while tab lags
    const p = interpolate(f, [224, 243], [0, 1], { easing: ease, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    cursorX = interpolate(p, [0, 1], [416, 192]);
    cursorY = interpolate(p, [0, 1], [304, 62]);
    cursorClick = f >= 243 && f < 247;
  } else if (f < 316) {
    if (f < 284) {
      // Click Row 5 "ELO6067-EJA" Code cell (x=105, y=287)
      const p = interpolate(f, [259, 278], [0, 1], { easing: ease, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      cursorX = interpolate(p, [0, 1], [192, 105]);
      cursorY = interpolate(p, [0, 1], [62, 287]);
      cursorClick = f >= 278 && f < 282;
    } else {
      // Click "Geometry" main tab (x=414, y=62) and wait while Geometry lags
      const p = interpolate(f, [285, 301], [0, 1], { easing: ease, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      cursorX = interpolate(p, [0, 1], [105, 414]);
      cursorY = interpolate(p, [0, 1], [287, 62]);
      cursorClick = f >= 301 && f < 305;
    }
  } else if (f < 379) {
    if (f < 349) {
      // Right-click "ELO-CTGL - Glide & Caster Options" in Product View tree (x=148, y=825)
      const p = interpolate(f, [318, 340], [0, 1], { easing: ease, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      cursorX = interpolate(p, [0, 1], [414, 148]);
      cursorY = interpolate(p, [0, 1], [62, 825]);
      cursorClick = f >= 340 && f < 344;
    } else {
      // Click "Show option in 'Features'" in context menu (x=215, y=823) and wait while Features lags
      const p = interpolate(f, [350, 362], [0, 1], { easing: ease, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      cursorX = interpolate(p, [0, 1], [148, 215]);
      cursorY = interpolate(p, [0, 1], [825, 823]);
      cursorClick = f >= 362 && f < 366;
    }
  } else {
    // Click Row 2 "CA" -> Price [P1] [USD] cell "$49.00" (x=708, y=619)
    const p = interpolate(f, [381, 396], [0, 1], { easing: ease, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    cursorX = interpolate(p, [0, 1], [215, 708]);
    cursorY = interpolate(p, [0, 1], [823, 619]);
    cursorClick = f >= 396 && f < 400;
  }

  // Slight cursor stutter during heavy load/lag so even mouse feels bogged down
  if (isDbLoading || isUiLagging) {
    cursorX = Math.round(cursorX / 6) * 6;
    cursorY = Math.round(cursorY / 6) * 6;
  }

  // Laggy price editing animation in Features -> Options row 2 CA ("$49.00" -> "$55.00")
  const priceEditing = f >= 402 && f < 420;
  const typedPrice = f < 407 ? "$49.00" : f < 413 ? "5" : f < 418 ? "55" : "$55.00";

  // Active bottleneck popup state (anchored top-right in light monochrome theme)
  const activePopup =
    f >= 62 && f < 136
      ? {
          badge: "Bottleneck · 1 / 5",
          title: "Manual local database open (.db3)",
          description:
            "Editing a single SKU requires manually opening the entire WBD.db3 file from File.",
          progress: (f - 62) / (136 - 62),
        }
      : f >= 136 && f < 224
      ? {
          badge: `Load freeze · 00:${String(loadElapsedSec).padStart(2, "0")} s`,
          title: "UI frozen waiting for catalogue",
          description:
            "CET loads the entire database into memory, leaving the window unresponsive before any edit.",
          progress: (f - 136) / (224 - 136),
        }
      : f >= 272 && f < 304
      ? {
          badge: "Bottleneck · 2 / 5",
          title: "Row-by-row search across thousands of SKUs",
          description:
            "Finding ELO6067-EJA in the Products grid is manual; no bulk edit or automation exists.",
          progress: (f - 272) / (304 - 272),
        }
      : f >= 336 && f < 368
      ? {
          badge: "Bottleneck · 3 / 5",
          title: "Hidden dependencies in Product View",
          description:
            "Option pricing can't be edited here: locate ELO-CTGL, right-click, and jump to Features.",
          progress: (f - 336) / (368 - 336),
        }
      : f >= 394 && f < 418
      ? {
          badge: "Bottleneck · 4 / 5",
          title: "Manual cell-by-cell edit (1 option)",
          description:
            "Changing CA from $49.00 to $55.00 required crossing 4 views and multiple clicks for one cell.",
          progress: (f - 394) / (418 - 394),
        }
      : f >= 418 && f < 478
      ? {
          badge: `Bottleneck · 5 / 5 · 00:${String(saveElapsedSec).padStart(2, "0")} s`,
          title: "Platform freezes on save",
          description:
            "Repeating this flow across hundreds of products turns a routine update into hours of downtime.",
          progress: (f - 418) / (478 - 418),
        }
      : null;

  const stepLabel =
    f < 28
      ? "CET Catalogue Creator · Legacy UI"
      : f < 82
      ? "1 / 4 · Open WBD.db3 database manually from File"
      : isDbLoading
      ? `1 / 4 · Loading WBD.db3... 00:${String(loadElapsedSec).padStart(2, "0")} s (waiting for response)`
      : f < 304
      ? "2 / 4 · Search SKU among thousands of rows in Products"
      : f < 368
      ? "3 / 4 · Locate option in Product View → Show in Features"
      : isFrozen
      ? `4 / 4 · Saving 1 single option... 00:${String(saveElapsedSec).padStart(2, "0")} s (Not Responding)`
      : "4 / 4 · Manually edit Price [P1] [USD] cell";

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#EFEFF2",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: FONT_WIN,
        opacity: sceneOpacity,
      }}
    >
      {/* Main Desktop Window Container */}
      <div
        style={{
          width: 1720,
          height: 930,
          backgroundColor: "#E5E5E5",
          color: "#1F2937",
          borderRadius: 6,
          border: "1px solid #BDBDBD",
          boxShadow: "0 26px 80px rgba(15, 23, 42, 0.18)",
          overflow: "hidden",
          position: "relative",
          transform: `scale(${containerScale})`,
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            backgroundColor: "#E5E5E5",
            transform: `scale(${zoomFactor})`,
            transformOrigin: "0% 0%",
            position: "relative",
          }}
        >
          {/* 1. Windows Title Bar */}
          <div
            style={{
              height: 24,
              backgroundColor: "#FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0 8px",
              fontSize: 11,
              color: "#222222",
              flexShrink: 0,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <svg width="14" height="14" viewBox="0 0 16 16">
                <polygon points="8,1 14,4.5 14,11.5 8,15 2,11.5 2,4.5" fill="#FACC15" stroke="#CA8A04" strokeWidth="1" />
                <text x="8" y="11" textAnchor="middle" fontSize="8" fontWeight="700" fill="#713F12">
                  C
                </text>
              </svg>
              <span>Catalogue Creator</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 11, color: "#444444" }}>
              <span>—</span>
              <span>□</span>
              <span>×</span>
            </div>
          </div>

          {/* 2. Menu Bar + Project Name + User */}
          <div
            style={{
              height: 24,
              background: "linear-gradient(180deg, #F5F5F5 0%, #E7E7E7 100%)",
              borderBottom: "1px solid #CCCCCC",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0 6px",
              fontSize: 11,
              color: "#222222",
              flexShrink: 0,
              position: "relative",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 2 }}>
              {(["File", "Edit", "Switch", "Tools"] as const).map((menu) => {
                const isActive = menu === "File" && fileMenuOpen;
                return (
                  <div
                    key={menu}
                    style={{
                      padding: "2px 8px",
                      backgroundColor: isActive ? "#FFFFFF" : "transparent",
                      border: isActive ? "1px solid #BDBDBD" : "1px solid transparent",
                      borderBottom: isActive ? "1px solid #FFFFFF" : "1px solid transparent",
                    }}
                  >
                    {menu}
                  </div>
                );
              })}
            </div>

            <div style={{ fontSize: 11, color: isFrozen ? "#991B1B" : "#333333", fontWeight: 500 }}>
              {headerProjectText}
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 10.5, color: "#333333" }}>
              <span>Bryan Carreño</span>
              <span style={{ fontSize: 9 }}>▾</span>
              <span
                style={{
                  width: 15,
                  height: 15,
                  borderRadius: "50%",
                  backgroundColor: "#4B5563",
                  color: "#FFFFFF",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 9,
                }}
              >
                ●
              </span>
            </div>

            {/* Exact File Dropdown Menu (Image 3) */}
            {fileMenuOpen && (
              <div
                style={{
                  position: "absolute",
                  top: 22,
                  left: 6,
                  width: 246,
                  backgroundColor: "#F9F9F9",
                  border: "1px solid #B5B5B5",
                  boxShadow: "2px 6px 14px rgba(0,0,0,0.22)",
                  padding: "3px 0",
                  zIndex: 70,
                  fontSize: 11,
                }}
              >
                {FILE_MENU_ITEMS.map((item, idx) => {
                  if (item.type === "sep") {
                    return (
                      <div
                        key={`sep-${idx}`}
                        style={{ height: 1, backgroundColor: "#E0E0E0", margin: "3px 6px" }}
                      />
                    );
                  }
                  if (item.type === "muted") {
                    return (
                      <div
                        key={`muted-${idx}`}
                        style={{
                          padding: "3px 10px 3px 26px",
                          color: "#9CA3AF",
                          fontStyle: "italic",
                          fontSize: 10.5,
                        }}
                      >
                        {item.label}
                      </div>
                    );
                  }
                  const hoveredSif = item.keyId === "sif" && f >= 50 && f < 62;
                  const hoveredWbd = item.keyId === "wbd" && f >= 64;
                  const isHighlighted = hoveredSif || hoveredWbd;
                  return (
                    <div
                      key={item.label}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "3px 8px 3px 6px",
                        backgroundColor: isHighlighted ? "#A8CCE8" : "transparent",
                        color: item.disabled ? "#9CA3AF" : "#1F2937",
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 6, minWidth: 0 }}>
                        <MenuIcon kind={item.icon} />
                        <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                          {item.label}
                        </span>
                      </div>
                      {item.shortcut && (
                        <span style={{ color: item.disabled ? "#9CA3AF" : "#4A7EC7", fontSize: 10, marginLeft: 8 }}>
                          {item.shortcut}
                        </span>
                      )}
                      {item.pin && (
                        <span style={{ color: "#C4C4C4", fontSize: 9, marginLeft: 8 }}>⊸</span>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* 3. Main Module Tabs */}
          <div
            style={{
              height: 24,
              backgroundColor: "#E4E4E4",
              borderBottom: "1px solid #C5C5C5",
              display: "flex",
              alignItems: "flex-end",
              padding: "0 4px",
              gap: 2,
              fontSize: 10.5,
              flexShrink: 0,
            }}
          >
            {MAIN_TABS.map((tab) => {
              const active = tab === activeMainTab;
              return (
                <div
                  key={tab}
                  style={{
                    padding: "3px 8px",
                    backgroundColor: active ? "#FFFFFF" : "#EAEAEA",
                    borderTop: active ? "1px solid #BDBDBD" : "1px solid #CFCFCF",
                    borderLeft: active ? "1px solid #BDBDBD" : "1px solid #CFCFCF",
                    borderRight: active ? "1px solid #BDBDBD" : "1px solid #CFCFCF",
                    borderBottom: active ? "1px solid #FFFFFF" : "none",
                    color: active ? "#111111" : "#333333",
                    marginBottom: active ? -1 : 0,
                  }}
                >
                  {tab}
                </div>
              );
            })}
          </div>

          {/* 4. GEOMETRY TAB (Exact Images 1 & 4) */}
          {activeMainTab === "Geometry" && (
            <div
              style={{
                flex: 1,
                display: "grid",
                gridTemplateColumns: "39.5% 30.2% 30.3%",
                gap: 5,
                padding: 5,
                backgroundColor: "#ECECEC",
                minHeight: 0,
              }}
            >
              {/* LEFT COLUMN */}
              <div style={{ display: "flex", flexDirection: "column", gap: 5, minHeight: 0 }}>
                <CetPanel title="Product List" bodyBg="#E6E6E6" style={{ height: 152 }}>
                  <div style={{ padding: "6px 7px", display: "flex", flexDirection: "column", gap: 5, fontSize: 10.5 }}>
                    <CetButton style={{ height: 22, gap: 6, justifyContent: "space-between", padding: "0 8px" }}>
                      <span style={{ color: "#6B7280", fontSize: 9 }}>▽</span>
                      <span>Advanced Filter</span>
                      <span style={{ width: 9 }} />
                    </CetButton>
                    <label style={{ display: "flex", alignItems: "center", gap: 5 }}>
                      <input type="checkbox" checked readOnly style={{ accentColor: "#2563EB" }} /> Product Code / Part Number
                    </label>
                    <label style={{ display: "flex", alignItems: "center", gap: 5 }}>
                      <input type="checkbox" checked readOnly style={{ accentColor: "#2563EB" }} /> Product Description
                    </label>
                    <div style={{ display: "flex", gap: 4 }}>
                      <div
                        style={{
                          width: 108,
                          height: 19,
                          border: "1px solid #C5C5C5",
                          backgroundColor: "#F5F5F5",
                          padding: "0 5px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                        }}
                      >
                        <span>Contains</span>
                        <span style={{ fontSize: 8 }}>▾</span>
                      </div>
                      <div style={{ flex: 1, height: 19, border: "1px solid #C5C5C5", backgroundColor: "#FFFFFF" }} />
                    </div>
                    <label style={{ display: "flex", alignItems: "center", gap: 5 }}>
                      <input type="checkbox" checked readOnly style={{ accentColor: "#2563EB" }} /> Ignore Case
                    </label>
                    <div
                      style={{
                        height: 20,
                        border: "1px solid #C5C5C5",
                        backgroundColor: "#FFFFFF",
                        padding: "0 6px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        fontSize: 10,
                        color: "#333333",
                      }}
                    >
                      <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                        {productSelectedInGeo
                          ? 'ELO6067-EJA - ELO Plymouth Desk, 3mm Edge Top, 4 Junior Adjustable 1.25" Square Legs, 36"W x 24"D x 21.25 - 26.25"H'
                          : "< No Product Selected >"}
                      </span>
                      <span style={{ fontSize: 8, marginLeft: 4 }}>▾</span>
                    </div>
                  </div>
                </CetPanel>

                {/* Sub-tabs panel (Add. Prods) */}
                <div
                  style={{
                    flex: 1,
                    border: "1px solid #C8C8C8",
                    backgroundColor: "#F2F2F2",
                    display: "flex",
                    flexDirection: "column",
                    minHeight: 0,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      backgroundColor: "#E5E5E5",
                      borderBottom: "1px solid #C8C8C8",
                      padding: "2px 3px 0",
                      gap: 1,
                      fontSize: 9.5,
                      overflow: "hidden",
                    }}
                  >
                    {SUB_TABS.map((tab, idx) => (
                      <div
                        key={tab}
                        style={{
                          padding: "3px 5px",
                          backgroundColor: idx === 0 ? "#FFFFFF" : "#E8E8E8",
                          border: "1px solid #C8C8C8",
                          borderBottom: idx === 0 ? "1px solid #FFFFFF" : "1px solid #C8C8C8",
                          whiteSpace: "nowrap",
                          color: "#222222",
                        }}
                      >
                        {tab}
                      </div>
                    ))}
                  </div>

                  {/* Filter rows */}
                  <div style={{ padding: "5px 6px", display: "flex", flexDirection: "column", gap: 4, fontSize: 10 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <label style={{ display: "flex", alignItems: "center", gap: 4, color: "#666666" }}>
                        <input type="checkbox" readOnly /> Filter
                      </label>
                      <div
                        style={{
                          flex: 1,
                          height: 18,
                          border: "1px solid #CFCFCF",
                          backgroundColor: "#F9F9F9",
                          padding: "0 6px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          color: "#888888",
                        }}
                      >
                        <span>Product Name Must Contain</span>
                        <span style={{ fontSize: 8 }}>▾</span>
                      </div>
                    </div>

                    <div style={{ display: "flex", alignItems: "center", gap: 6, position: "relative" }}>
                      <span style={{ width: 34, textAlign: "right", color: "#555555" }}>Text:</span>
                      <div
                        style={{
                          flex: 1,
                          height: 18,
                          border: "1px solid #C5C5C5",
                          backgroundColor: wbdClicked ? "#FFFFFF" : "#EBEBEB",
                          padding: "0 5px",
                          display: "flex",
                          alignItems: "center",
                          fontSize: 9.5,
                          color: "#222222",
                          overflow: "hidden",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {wbdClicked && !productSelectedInGeo
                          ? "c:\\Users\\bryan\\OneDrive\\Documents\\CET Documents\\Catalogos\\2026\\Septiembre\\W8\\WBD.db3"
                          : ""}
                      </div>
                      {isDbLoading && (
                        <div
                          style={{
                            position: "absolute",
                            right: 12,
                            width: 15,
                            height: 15,
                            borderRadius: "50%",
                            border: "2.4px solid rgba(191,219,254,0.8)",
                            borderTopColor: "#2563EB",
                            transform: `rotate(${(frame * 14) % 360}deg)`,
                          }}
                        />
                      )}
                    </div>

                    <div style={{ display: "flex", alignItems: "center", gap: 6, position: "relative" }}>
                      <span style={{ width: 34, textAlign: "right", color: "#555555" }}>Show:</span>
                      <div
                        style={{
                          flex: 1,
                          height: 18,
                          border: "1px solid #C5C5C5",
                          backgroundColor: "#FFFFFF",
                          padding: "0 6px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                        }}
                      >
                        <span>All</span>
                        <span style={{ fontSize: 8 }}>▾</span>
                      </div>
                      {showTooltipBug && (
                        <div
                          style={{
                            position: "absolute",
                            left: 42,
                            top: -19,
                            backgroundColor: "#FEFCE8",
                            border: "1px solid #9CA3AF",
                            padding: "2px 6px",
                            fontSize: 9.5,
                            color: "#374151",
                            boxShadow: "1px 2px 6px rgba(0,0,0,0.16)",
                            zIndex: 55,
                            whiteSpace: "nowrap",
                          }}
                        >
                          ToolTip(133, hidden(self), key=null in DesignerAppWindow)
                        </div>
                      )}
                    </div>
                  </div>

                  {/* White Product List Box */}
                  <div
                    style={{
                      flex: 1,
                      margin: "2px 6px 6px",
                      border: "1px solid #CCCCCC",
                      backgroundColor: "#FFFFFF",
                      overflow: "hidden",
                      padding: productSelectedInGeo ? "4px 6px" : 0,
                      fontSize: 9.5,
                      color: "#222222",
                    }}
                  >
                    {productSelectedInGeo &&
                      ADD_PRODS_LIST.slice(0, visibleAddProds).map((line, i) => (
                        <div
                          key={line}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 5,
                            height: 17,
                            backgroundColor: i === 4 ? "#EFF6FF" : "transparent",
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                          }}
                        >
                          <span style={{ color: "#B91C1C", fontWeight: 700, fontSize: 10 }}>✕</span>
                          <span style={{ overflow: "hidden", textOverflow: "ellipsis" }}>{line}</span>
                        </div>
                      ))}
                  </div>
                </div>

                {/* Product View (Bottom Left) */}
                <CetPanel title="Product View" bodyBg="#FFFFFF" style={{ height: 248 }}>
                  <div style={{ padding: "6px 8px", fontSize: 10, color: "#222222", position: "relative" }}>
                    {!productSelectedInGeo ? (
                      <div style={{ color: "#555555" }}>&lt; No Products &gt;</div>
                    ) : (
                      PRODUCT_VIEW_TREE.slice(0, visibleProductTreeNodes).map((node) => {
                        const isCtgl = node.keyId === "ctgl";
                        return (
                          <div
                            key={node.label}
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: 4,
                              height: 16.5,
                              paddingLeft: node.indent * 14,
                              backgroundColor: isCtgl && f >= 336 ? "#DBEAFE" : "transparent",
                              whiteSpace: "nowrap",
                              overflow: "hidden",
                            }}
                          >
                            <span style={{ width: 10, color: "#666666", fontSize: 9, textAlign: "center" }}>
                              {node.expand ? `[${node.expand}]` : ""}
                            </span>
                            <span
                              style={{
                                width: 12,
                                height: 12,
                                fontSize: 8.5,
                                fontWeight: 700,
                                display: "inline-flex",
                                alignItems: "center",
                                justifyContent: "center",
                                color:
                                  node.badge === "F"
                                    ? "#4B5563"
                                    : node.badge === "N"
                                    ? "#0D9488"
                                    : "#111827",
                                border: node.badge === "N" ? "1px solid #0D9488" : "none",
                              }}
                            >
                              {node.badge}
                            </span>
                            <span style={{ overflow: "hidden", textOverflow: "ellipsis" }}>{node.label}</span>
                          </div>
                        );
                      })
                    )}

                    {/* Right-click context menu on ELO-CTGL */}
                    {contextMenuOpen && (
                      <div
                        style={{
                          position: "absolute",
                          left: 142,
                          top: 112,
                          width: 175,
                          backgroundColor: "#F9F9F9",
                          border: "1px solid #A3A3A3",
                          boxShadow: "2px 4px 12px rgba(0,0,0,0.2)",
                          padding: "2px 0",
                          fontSize: 10.5,
                          zIndex: 60,
                        }}
                      >
                        <div style={{ padding: "3px 10px", color: "#6B7280" }}>CloseFeature</div>
                        <div
                          style={{
                            padding: "3px 10px",
                            backgroundColor: "#A8CCE8",
                            color: "#111111",
                            fontWeight: 500,
                          }}
                        >
                          Show option in &apos;Features&apos;
                        </div>
                        <div style={{ padding: "3px 10px", color: "#333333" }}>Show item in &apos;Navigator&apos;</div>
                        <div style={{ height: 1, backgroundColor: "#E0E0E0", margin: "2px 4px" }} />
                        <div style={{ padding: "3px 10px", color: "#333333" }}>Expand All Below</div>
                      </div>
                    )}
                  </div>
                </CetPanel>
              </div>

              {/* CENTER COLUMN */}
              <div style={{ display: "flex", flexDirection: "column", gap: 5, minHeight: 0 }}>
                <CetPanel title="Toolbox" bodyBg="#E6E6E6" style={{ height: 152 }}>
                  <div
                    style={{
                      padding: 6,
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr 1fr",
                      gridTemplateRows: "1fr 1fr",
                      gap: 5,
                      height: "100%",
                      boxSizing: "border-box",
                    }}
                  >
                    <CetButton style={{ gap: 5, padding: "0 6px" }}>
                      <span style={{ color: "#16A34A", fontWeight: 900, fontSize: 14 }}>+</span>
                      <span>Create Application Area</span>
                    </CetButton>
                    <CetButton style={{ gap: 5, padding: "0 6px", textAlign: "center" }}>
                      <span style={{ color: "#16A34A", fontWeight: 900, fontSize: 14 }}>+</span>
                      <span>Create External Reference Key</span>
                    </CetButton>
                    <CetButton style={{ gap: 5, padding: "0 6px" }}>
                      <span style={{ color: "#16A34A", fontWeight: 900, fontSize: 14 }}>+</span>
                      <span>Create New Connector</span>
                    </CetButton>
                    <CetButton style={{ color: "#737373", padding: "0 6px" }}>Clone Application Area</CetButton>
                    <div />
                    <CetButton>Refresh All</CetButton>
                  </div>
                </CetPanel>

                <CetPanel title="Edit Global" bodyBg="#E6E6E6" style={{ flex: 1 }} />
                <CetPanel title="Edit Geometry" bodyBg="#E6E6E6" style={{ height: 248 }} />
              </div>

              {/* RIGHT COLUMN */}
              <div style={{ display: "flex", flexDirection: "column", gap: 5, minHeight: 0 }}>
                <CetPanel title="Place Product" bodyBg="#E6E6E6" style={{ height: 152 }}>
                  <div style={{ padding: "6px 8px", display: "flex", flexDirection: "column", height: "100%", boxSizing: "border-box" }}>
                    <div style={{ fontSize: 10, color: "#333333", marginBottom: 3 }}>Used Product Catalogue:</div>
                    <div
                      style={{
                        height: 19,
                        border: "1px solid #C5C5C5",
                        backgroundColor: "#FFFFFF",
                        padding: "0 6px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        fontSize: 10,
                      }}
                    >
                      <span>{wbdLoaded ? "✓ WBD-1 (Active)" : "< No Product Catalogue Selected >"}</span>
                      <span style={{ fontSize: 8 }}>▾</span>
                    </div>
                    <div style={{ flex: 1, display: "flex", alignItems: "flex-end", justifyContent: "flex-end", paddingRight: 4, paddingBottom: 2 }}>
                      <CetPinwheel size={78} />
                    </div>
                  </div>
                </CetPanel>

                <CetPanel title="3D View" bodyBg="#FFFFFF" style={{ flex: 1 }}>
                  {show3DCube && (
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Cet3DCube />
                    </div>
                  )}
                  {productSelectedInGeo && !show3DCube && (
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#9CA3AF",
                        fontSize: 10.5,
                      }}
                    >
                      Loading 3D geometry...
                    </div>
                  )}
                  <div
                    style={{
                      position: "absolute",
                      bottom: 5,
                      left: 8,
                      right: 8,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      fontSize: 10,
                      color: "#333333",
                    }}
                  >
                    <span>
                      {productSelectedInGeo ? "Current Polygon Count: 0 [Medium]" : "Current Polygon Count: 0"}
                    </span>
                    <div style={{ display: "flex", gap: 3 }}>
                      {["⊿", "📷", "👁", "▾", "🔍", "⊞"].map((ic, i) => (
                        <span
                          key={i}
                          style={{
                            width: 18,
                            height: 16,
                            border: "1px solid #CCCCCC",
                            backgroundColor: "#F3F3F3",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: 9,
                          }}
                        >
                          {ic}
                        </span>
                      ))}
                    </div>
                  </div>
                </CetPanel>

                <CetPanel title="2D View" bodyBg="#FFFFFF" style={{ height: 248 }}>
                  <div
                    style={{
                      position: "absolute",
                      bottom: 5,
                      left: 8,
                      right: 8,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      fontSize: 10,
                      color: "#333333",
                    }}
                  >
                    <span>Current Line Count: 0</span>
                    <span
                      style={{
                        width: 18,
                        height: 16,
                        border: "1px solid #CCCCCC",
                        backgroundColor: "#F3F3F3",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 9,
                      }}
                    >
                      🔍
                    </span>
                  </div>
                </CetPanel>
              </div>
            </div>
          )}

          {/* 5. PRODUCTS TAB (Exact Image 2!) */}
          {activeMainTab === "Products" && (
            <div style={{ flex: 1, display: "flex", flexDirection: "column", backgroundColor: "#E6E6E6", padding: 5, gap: 5, minHeight: 0 }}>
              {/* Products Toolbox */}
              <div style={{ border: "1px solid #C8C8C8", backgroundColor: "#E6E6E6" }}>
                  <div
                  style={{
                    height: 21,
                    padding: "0 8px",
                    backgroundColor: "#F6F6F6",
                    borderBottom: "1px solid #D4D4D4",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    fontSize: 10.5,
                    fontWeight: 600,
                    color: "#222222",
                  }}
                >
                  <span>▾ Products Toolbox</span>
                  <span style={{ width: 14, height: 14, border: "1px solid #C8C8C8", textAlign: "center", fontSize: 9, color: "#555555", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>?</span>
                </div>
                <div style={{ padding: "8px 10px", display: "flex", alignItems: "center", gap: 8 }}>
                  <CetButton style={{ height: 24, padding: "0 12px", gap: 8 }}>
                    <span>Visible Columns</span>
                    <span style={{ fontSize: 8 }}>▾</span>
                  </CetButton>
                  <CetButton style={{ height: 24, padding: "0 12px", gap: 8 }}>
                    <span>Custom Columns</span>
                    <span style={{ fontSize: 8 }}>▾</span>
                  </CetButton>
                  <CetButton style={{ height: 24, padding: "0 14px", gap: 10 }}>
                    <span style={{ color: "#6B7280", fontSize: 9 }}>▽</span>
                    <span>Filter by Option Price Code</span>
                    <span style={{ fontSize: 8 }}>▾</span>
                  </CetButton>
                  <CetButton style={{ height: 24, padding: "0 14px", gap: 10 }}>
                    <span style={{ color: "#6B7280", fontSize: 9 }}>▽</span>
                    <span>Filter by Product Catalogue</span>
                    <span style={{ fontSize: 8 }}>▾</span>
                  </CetButton>
                  <CetButton style={{ height: 24, padding: "0 14px", gap: 10 }}>
                    <span style={{ color: "#6B7280", fontSize: 9 }}>▽</span>
                    <span>Filter by Material Quantity</span>
                    <span style={{ fontSize: 8 }}>▾</span>
                  </CetButton>
                </div>
              </div>

              {/* Products Grid Panel */}
              <CetPanel title="Products" bodyBg="#FFFFFF" style={{ flex: 1 }}>
                <table style={{ width: "100%", borderCollapse: "collapse", tableLayout: "fixed" }}>
                  <thead>
                    <tr>
                      <th style={{ ...gridHeaderStyle, width: 32 }} />
                      <th style={{ ...gridHeaderStyle, width: 135 }}>Code</th>
                      <th style={{ ...gridHeaderStyle, width: 290 }}>Description [en-US]</th>
                      <th style={{ ...gridHeaderStyle, width: 118 }}>Price [P1] [USD] ▾</th>
                      <th style={{ ...gridHeaderStyle, width: 88 }}>Pkg. Count ▾</th>
                      <th style={{ ...gridHeaderStyle, width: 105 }}>Omit on Order ▾</th>
                      <th style={{ ...gridHeaderStyle, width: 120 }}>Omit Product Code ▾</th>
                      <th style={{ ...gridHeaderStyle, width: 88 }}>Height [in] ▾</th>
                      <th style={{ ...gridHeaderStyle, width: 260 }}>Models</th>
                      <th style={{ ...gridHeaderStyle }}>Material Applications ▾</th>
                    </tr>
                  </thead>
                  <tbody>
                    {PRODUCT_ROWS.slice(0, visibleProductRows).map((row, idx) => {
                      const isRow5 = idx === 4;
                      const isFocused = isRow5 && f >= 274;
                      return (
                        <tr
                          key={row[1]}
                          style={{
                            height: 22,
                            backgroundColor: idx % 2 === 0 ? "#FFFFFF" : "#F3F4F6",
                            fontSize: 10,
                            color: "#222222",
                          }}
                        >
                          <td style={gridGutterStyle}>{row[0]}</td>
                          <td
                            style={{
                              padding: "2px 6px",
                              borderRight: "1px solid #E5E7EB",
                              borderBottom: "1px solid #E5E7EB",
                              backgroundColor: isFocused ? "#D1D5DB" : undefined,
                              outline: isFocused ? "1.5px solid #1F2937" : undefined,
                              fontWeight: isFocused ? 600 : 400,
                            }}
                          >
                            {row[1]}
                          </td>
                          <td
                            style={{
                              padding: "2px 6px",
                              borderRight: "1px solid #E5E7EB",
                              borderBottom: "1px solid #E5E7EB",
                              whiteSpace: "nowrap",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                            }}
                          >
                            {row[2]}
                          </td>
                          <td style={{ padding: "2px 6px", borderRight: "1px solid #E5E7EB", borderBottom: "1px solid #E5E7EB" }}>
                            {row[3]}
                          </td>
                          <td style={{ padding: "2px 6px", borderRight: "1px solid #E5E7EB", borderBottom: "1px solid #E5E7EB" }} />
                          <td style={{ padding: "2px 6px", borderRight: "1px solid #E5E7EB", borderBottom: "1px solid #E5E7EB", textAlign: "center" }}>
                            <input type="checkbox" checked={row[4]} readOnly />
                          </td>
                          <td style={{ padding: "2px 6px", borderRight: "1px solid #E5E7EB", borderBottom: "1px solid #E5E7EB" }} />
                          <td style={{ padding: "2px 6px", borderRight: "1px solid #E5E7EB", borderBottom: "1px solid #E5E7EB" }}>
                            {row[5]}
                          </td>
                          <td
                            style={{
                              padding: "2px 6px",
                              borderRight: "1px solid #E5E7EB",
                              borderBottom: "1px solid #E5E7EB",
                              color: "#374151",
                            }}
                          >
                            {row[6]}
                          </td>
                          <td
                            style={{
                              padding: "2px 6px",
                              borderBottom: "1px solid #E5E7EB",
                              color: "#374151",
                              whiteSpace: "nowrap",
                              overflow: "hidden",
                            }}
                          >
                            {row[7]}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </CetPanel>
            </div>
          )}

          {/* 6. FEATURES TAB (Exact CET Catalogue Creator Features View) */}
          {activeMainTab === "Features" && (
            <div style={{ flex: 1, display: "flex", flexDirection: "column", backgroundColor: "#E6E6E6", padding: 5, gap: 5, minHeight: 0, color: "#1F2937" }}>
              {/* Features Toolbox */}
              <div style={{ border: "1px solid #C8C8C8", backgroundColor: "#E6E6E6" }}>
                <div
                  style={{
                    height: 21,
                    padding: "0 8px",
                    backgroundColor: "#F6F6F6",
                    borderBottom: "1px solid #D4D4D4",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    fontSize: 10.5,
                    fontWeight: 600,
                    color: "#222222",
                  }}
                >
                  <span>▾ Features Toolbox</span>
                  <span
                    style={{
                      width: 14,
                      height: 14,
                      border: "1px solid #C8C8C8",
                      backgroundColor: "#F3F3F3",
                      color: "#555555",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 9,
                      fontWeight: 600,
                    }}
                  >
                    ?
                  </span>
                </div>
                <div style={{ padding: "6px 10px", display: "flex", alignItems: "center", gap: 8 }}>
                  <CetButton style={{ height: 22, padding: "0 12px", gap: 8 }}>
                    <span>Visible Columns</span>
                    <span style={{ fontSize: 8 }}>▾</span>
                  </CetButton>
                  <CetButton style={{ height: 22, padding: "0 12px" }}>Set Default Options</CetButton>
                </div>
              </div>

              {/* Upper Features Table */}
              <CetPanel title="Features" bodyBg="#FFFFFF" style={{ height: 392 }}>
                <table style={{ width: "100%", borderCollapse: "collapse", tableLayout: "fixed" }}>
                  <thead>
                    <tr>
                      <th style={{ ...gridHeaderStyle, width: 32 }} />
                      <th style={{ ...gridHeaderStyle, width: 20, padding: "2px" }} />
                      <th style={{ ...gridHeaderStyle, width: 215 }}>Code</th>
                      <th style={{ ...gridHeaderStyle, width: 220 }}>Description [en-US]</th>
                      <th style={{ ...gridHeaderStyle, width: 112 }}>Default Option ▾</th>
                      <th style={{ ...gridHeaderStyle, width: 120 }}>Domain Difference ▾</th>
                      <th style={{ ...gridHeaderStyle, width: 96 }}>Group Code ▾</th>
                      <th style={{ ...gridHeaderStyle, width: 118 }}>Sync Group Code ▾</th>
                      <th style={{ ...gridHeaderStyle, width: 100 }}>Sync Method ▾</th>
                      <th style={{ ...gridHeaderStyle, width: 102 }}>Functional Sel. ▾</th>
                      <th style={{ ...gridHeaderStyle, width: 82 }}>SKU Sel. ▾</th>
                      <th style={{ ...gridHeaderStyle, width: 102 }}>SKU Delimiter ▾</th>
                      <th style={{ ...gridHeaderStyle }}>Optional Sel. ▾</th>
                    </tr>
                  </thead>
                  <tbody>
                    {FEATURE_ROWS.slice(0, visibleFeatureRows).map((row, idx) => {
                      const isSelected = row[0] === "206";
                      return (
                        <tr
                          key={row[0]}
                          style={{
                            height: 18.2,
                            backgroundColor: isSelected ? "#C7CDD8" : idx % 2 === 0 ? "#FFFFFF" : "#F3F4F6",
                            fontSize: 9.5,
                            color: "#1F2937",
                          }}
                        >
                          <td style={{ ...gridGutterStyle, fontSize: 9.5, padding: "1px 3px" }}>{row[0]}</td>
                          <td style={{ padding: "1px 3px", borderRight: "1px solid #E5E7EB", borderBottom: "1px solid #E5E7EB", textAlign: "center" }}>
                            <FeatureRowIcon />
                          </td>
                          <td style={{ padding: "1px 6px", borderRight: "1px solid #E5E7EB", borderBottom: "1px solid #E5E7EB", fontWeight: isSelected ? 600 : 400, color: "#111827", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                            {row[1]}
                          </td>
                          <td style={{ padding: "1px 6px", borderRight: "1px solid #E5E7EB", borderBottom: "1px solid #E5E7EB", color: "#1F2937", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                            {row[2]}
                          </td>
                          <td style={{ padding: "1px 6px", borderRight: "1px solid #E5E7EB", borderBottom: "1px solid #E5E7EB", color: "#1F2937" }}>
                            {row[3]}
                          </td>
                          <td style={{ padding: "1px 6px", borderRight: "1px solid #E5E7EB", borderBottom: "1px solid #E5E7EB", color: "#1F2937" }}>
                            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                              <span>{row[4]}</span>
                              <span style={{ color: "#374151", fontWeight: 700, fontSize: 10 }}>?</span>
                            </div>
                          </td>
                          <td style={{ padding: "1px 6px", borderRight: "1px solid #E5E7EB", borderBottom: "1px solid #E5E7EB", color: "#1F2937" }}>
                            {row[5]}
                          </td>
                          <td style={{ padding: "1px 6px", borderRight: "1px solid #E5E7EB", borderBottom: "1px solid #E5E7EB" }} />
                          <td style={{ padding: "1px 6px", borderRight: "1px solid #E5E7EB", borderBottom: "1px solid #E5E7EB" }} />
                          <td style={{ padding: "1px 6px", borderRight: "1px solid #E5E7EB", borderBottom: "1px solid #E5E7EB", textAlign: "center" }}>
                            <input type="checkbox" readOnly style={{ width: 11, height: 11, verticalAlign: "middle" }} />
                          </td>
                          <td style={{ padding: "1px 6px", borderRight: "1px solid #E5E7EB", borderBottom: "1px solid #E5E7EB", textAlign: "center" }}>
                            <input type="checkbox" readOnly style={{ width: 11, height: 11, verticalAlign: "middle" }} />
                          </td>
                          <td style={{ padding: "1px 6px", borderRight: "1px solid #E5E7EB", borderBottom: "1px solid #E5E7EB" }} />
                          <td style={{ padding: "1px 6px", borderBottom: "1px solid #E5E7EB", textAlign: "center" }}>
                            <input type="checkbox" readOnly style={{ width: 11, height: 11, verticalAlign: "middle" }} />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </CetPanel>

              {/* Lower Split: Feature View + Options */}
              <div style={{ flex: 1, display: "grid", gridTemplateColumns: "310px 1fr", gap: 5, minHeight: 0 }}>
                <CetPanel title="Feature View" bodyBg="#FFFFFF">
                  <div style={{ padding: "7px 8px", fontSize: 10, color: "#1F2937", display: "flex", flexDirection: "column", gap: 3.5 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 4, fontWeight: 600, color: "#111827", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                      <span style={{ color: "#6B7280", fontSize: 9 }}>⊟</span>
                      <span style={{ width: 12, height: 12, borderRadius: 2, backgroundColor: "#E0E7FF", border: "1px solid #818CF8", color: "#3730A3", fontSize: 8.5, fontWeight: 700, display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>F</span>
                      <span style={{ overflow: "hidden", textOverflow: "ellipsis" }}>ELO-CTGL - Glide &amp; Caster Options</span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 5, paddingLeft: 14, color: "#4B5563" }}>
                      <span style={{ fontWeight: 800, color: "#111827", fontSize: 9.5, width: 12, textAlign: "center" }}>M</span>
                      <span>&lt;No Material&gt;</span>
                    </div>
                    {[
                      { code: "NMG", text: '1.375" Non-marring Glides', checked: true, active: false },
                      { code: "CA", text: "Dual Wheel Locking Casters", checked: false, active: true },
                      { code: "2CA", text: "Wheelbarrow With Dual Wheel...", checked: false, active: false },
                      { code: "SG", text: "Steel Glides", checked: false, active: false },
                      { code: "HG", text: "Grand Hank Glides", checked: false, active: false },
                      { code: "FG", text: '1.25" Soft Touch Glides', checked: false, active: false },
                    ].map((opt) => (
                      <div
                        key={opt.code}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 4,
                          padding: "1.5px 4px 1.5px 10px",
                          backgroundColor: opt.active ? "#E2E8F0" : "transparent",
                          color: "#1F2937",
                          fontWeight: opt.active ? 600 : 400,
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                        }}
                      >
                        <span style={{ color: "#9CA3AF", fontSize: 8.5 }}>⊞</span>
                        <span style={{ width: 12, height: 12, borderRadius: "50%", border: "1.2px solid #991B1B", color: "#991B1B", fontSize: 8, fontWeight: 700, display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                          O
                        </span>
                        {opt.checked && (
                          <span style={{ color: "#16A34A", fontWeight: 800, fontSize: 10 }}>✓</span>
                        )}
                        <span style={{ overflow: "hidden", textOverflow: "ellipsis" }}>
                          {opt.code} - {opt.text}
                        </span>
                      </div>
                    ))}
                  </div>
                </CetPanel>

                <CetPanel title="Options" bodyBg="#F2F2F2">
                  <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
                    <div style={{ flex: 1, backgroundColor: "#FFFFFF", overflow: "hidden" }}>
                      <table style={{ width: "100%", borderCollapse: "collapse", tableLayout: "fixed" }}>
                        <thead>
                          <tr>
                            <th style={{ ...gridHeaderStyle, width: 28 }} />
                            <th style={{ ...gridHeaderStyle, width: 92 }}>Code</th>
                            <th style={{ ...gridHeaderStyle, width: 210 }}>Description [en-US]</th>
                            <th style={{ ...gridHeaderStyle, width: 130 }}>Price [P1] [USD] ▾</th>
                            <th style={{ ...gridHeaderStyle, width: 112 }}>Price Codes [P1] ▾</th>
                            <th style={{ ...gridHeaderStyle, width: 76 }}>SKU Sel. ▾</th>
                            <th style={{ ...gridHeaderStyle, width: 96 }}>SKU Delimiter ▾</th>
                            <th style={{ ...gridHeaderStyle, width: 82 }}>Undefined ▾</th>
                            <th style={{ ...gridHeaderStyle, width: 88 }}>Expandable ▾</th>
                            <th style={{ ...gridHeaderStyle, width: 110 }}>Discrete Numbers ▾</th>
                            <th style={{ ...gridHeaderStyle, width: 106 }}>Code Range Min. ▾</th>
                            <th style={{ ...gridHeaderStyle, width: 108 }}>Code Range Max. ▾</th>
                            <th style={{ ...gridHeaderStyle }}>Code Range Inc. ▾</th>
                          </tr>
                        </thead>
                        <tbody>
                          {OPTION_ROWS.slice(0, visibleOptionRows).map((row, idx) => {
                            const isTarget = idx === 1; // CA - Dual Wheel Locking Casters
                            const priceDisplay = isTarget
                              ? f >= 398
                                ? typedPrice
                                : row[3]
                              : row[3];
                            return (
                              <tr
                                key={row[0]}
                                style={{
                                  height: 22,
                                  backgroundColor: idx % 2 === 0 ? "#FFFFFF" : "#F3F4F6",
                                  fontSize: 10,
                                  color: "#1F2937",
                                }}
                              >
                                <td style={gridGutterStyle}>{row[0]}</td>
                                <td style={{ padding: "2px 6px", borderRight: "1px solid #E5E7EB", borderBottom: "1px solid #E5E7EB", color: "#111827", fontWeight: 500 }}>
                                  {row[1]}
                                </td>
                                <td style={{ padding: "2px 6px", borderRight: "1px solid #E5E7EB", borderBottom: "1px solid #E5E7EB", color: "#1F2937", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                                  {row[2]}
                                </td>
                                <td
                                  style={{
                                    padding: "2px 6px",
                                    borderRight: "1px solid #E5E7EB",
                                    borderBottom: "1px solid #E5E7EB",
                                    color: "#111827",
                                    backgroundColor: isTarget
                                      ? priceEditing
                                        ? "#FFFFFF"
                                        : "#D1D5DB"
                                      : undefined,
                                    outline: isTarget
                                      ? priceEditing
                                        ? "2px solid #2563EB"
                                        : "1.5px solid #1F2937"
                                      : undefined,
                                    fontWeight: isTarget ? 600 : 400,
                                  }}
                                >
                                  {priceDisplay}
                                </td>
                                <td style={{ padding: "0 4px", borderRight: "1px solid #E5E7EB", borderBottom: "1px solid #E5E7EB", textAlign: "right", color: "#4B5563" }}>
                                  <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 14, height: 15, backgroundColor: "#F3F4F6", border: "1px solid #D1D5DB", fontSize: 8 }}>▾</span>
                                </td>
                                <td style={{ padding: "2px 6px", borderRight: "1px solid #E5E7EB", borderBottom: "1px solid #E5E7EB", textAlign: "center" }}>
                                  <input type="checkbox" readOnly style={{ width: 11, height: 11, verticalAlign: "middle" }} />
                                </td>
                                <td style={{ padding: "2px 6px", borderRight: "1px solid #E5E7EB", borderBottom: "1px solid #E5E7EB" }} />
                                <td style={{ padding: "2px 6px", borderRight: "1px solid #E5E7EB", borderBottom: "1px solid #E5E7EB", textAlign: "center" }}>
                                  <input type="checkbox" readOnly style={{ width: 11, height: 11, verticalAlign: "middle" }} />
                                </td>
                                <td style={{ padding: "2px 6px", borderRight: "1px solid #E5E7EB", borderBottom: "1px solid #E5E7EB" }} />
                                <td style={{ padding: "2px 6px", borderRight: "1px solid #E5E7EB", borderBottom: "1px solid #E5E7EB" }} />
                                <td style={{ padding: "2px 6px", borderRight: "1px solid #E5E7EB", borderBottom: "1px solid #E5E7EB" }} />
                                <td style={{ padding: "2px 6px", borderRight: "1px solid #E5E7EB", borderBottom: "1px solid #E5E7EB" }} />
                                <td style={{ padding: "2px 6px", borderBottom: "1px solid #E5E7EB" }} />
                              </tr>
                            );
                          })}
                          {/* Empty trailing rows with full column gridlines just like CET Options */}
                          {[7, 8, 9, 10, 11, 12, 13, 14].map((n) => (
                            <tr key={n} style={{ height: 21, backgroundColor: n % 2 === 0 ? "#F3F4F6" : "#FFFFFF" }}>
                              <td style={gridGutterStyle} />
                              {Array.from({ length: 12 }).map((_, cIdx) => (
                                <td
                                  key={cIdx}
                                  style={{
                                    borderRight: cIdx < 11 ? "1px solid #E5E7EB" : undefined,
                                    borderBottom: "1px solid #E5E7EB",
                                  }}
                                />
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {/* Options Footer Bar */}
                    <div
                      style={{
                        height: 44,
                        padding: "0 12px",
                        backgroundColor: "#EAEAEA",
                        borderTop: "1px solid #CCCCCC",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        fontSize: 10,
                      }}
                    >
                      <div style={{ display: "flex", flexDirection: "column", gap: 3, color: "#444444" }}>
                        <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                          <span style={{ width: 22, height: 11, borderRadius: 999, backgroundColor: "#D1D5DB", border: "1px solid #9CA3AF", display: "inline-flex", alignItems: "center", padding: 1 }}>
                            <span style={{ width: 8, height: 8, borderRadius: "50%", backgroundColor: "#FFFFFF" }} />
                          </span>
                          <span>Cascade changes to all options with same code</span>
                        </span>
                        <span style={{ color: "#9CA3AF", paddingLeft: 28 }}>☐ Apply to filtered Features only</span>
                      </div>
                      <div style={{ display: "flex", gap: 8 }}>
                        <CetButton style={{ height: 26, width: 155 }}>Copy Option(s)</CetButton>
                        <CetButton style={{ height: 26, width: 155 }}>Paste Options(s)</CetButton>
                        <CetButton style={{ height: 26, width: 155, justifyContent: "space-between", padding: "0 12px" }}>
                          <span>Visible Columns</span>
                          <span style={{ fontSize: 8 }}>▾</span>
                        </CetButton>
                      </div>
                    </div>
                  </div>
                </CetPanel>
              </div>
            </div>
          )}

          {/* Classic Windows Bottom Status Bar showing heavy memory & lag state */}
          <div
            style={{
              height: 20,
              backgroundColor: "#EFEFEF",
              borderTop: "1px solid #C8C8C8",
              padding: "0 10px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              fontSize: 10,
              color: isFrozen || isDbLoading || isUiLagging ? "#B91C1C" : "#4B5563",
              flexShrink: 0,
            }}
          >
            <span>{statusBarText}</span>
            <span style={{ color: "#6B7280" }}>
              {isFrozen || isDbLoading || isUiLagging ? "CPU: 98% · UI Thread Busy" : "CET Catalogue Creator v14.5"}
            </span>
          </div>

          {/* Windows (Not Responding) / Heavy Tab-Switch Whiteout Overlay */}
          {(isFrozen || (isDbLoading && f >= 148) || isProductsTabLag || isGeometryTabLag || isFeaturesTabLag) && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                backgroundColor: isFrozen
                  ? "rgba(255, 255, 255, 0.46)"
                  : isDbLoading
                  ? "rgba(255, 255, 255, 0.28)"
                  : "rgba(255, 255, 255, 0.34)",
                zIndex: 80,
                pointerEvents: "none",
              }}
            />
          )}

          {/* Windows Cursor / Rotating Wait Spinner */}
          <WinCursor
            x={cursorX}
            y={cursorY}
            frame={frame}
            clicking={cursorClick}
            wait={isFrozen || isDbLoading || isUiLagging}
            waitOnly={isFrozen || (isDbLoading && f >= 94) || isProductsTabLag || isGeometryTabLag || isFeaturesTabLag}
          />
        </div>

        {/* Step-by-step Bottleneck Callout Popup (top-right, monochrome light theme) */}
        {activePopup && (
          <BottleneckPopup
            badge={activePopup.badge}
            title={activePopup.title}
            description={activePopup.description}
            progress={activePopup.progress}
          />
        )}
      </div>

      {/* Discreet Step Pill Below Window */}
      <div
        style={{
          position: "absolute",
          bottom: 18,
          left: "50%",
          transform: "translateX(-50%)",
          padding: "8px 22px",
          borderRadius: 999,
          backgroundColor: isFrozen || isDbLoading ? "#FEF2F2" : "#FFFFFF",
          border: isFrozen || isDbLoading ? "1.5px solid #FCA5A5" : "1.5px solid #D4D4D8",
          boxShadow: "0 8px 24px rgba(0,0,0,0.1)",
          fontSize: 15,
          fontWeight: 500,
          color: isFrozen || isDbLoading ? "#B91C1C" : "#18181B",
          display: "flex",
          alignItems: "center",
          gap: 10,
        }}
      >
        {(isDbLoading || isFrozen) && (
          <span
            style={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              border: "2px solid #FECACA",
              borderTopColor: "#DC2626",
              display: "inline-block",
              transform: `rotate(${(frame * 14) % 360}deg)`,
            }}
          />
        )}
        <span>{stepLabel}</span>
      </div>
    </AbsoluteFill>
  );
};
