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

const BASE = 960;
const easeInOut = Easing.bezier(0.45, 0, 0.2, 1);
const FONT_SANS = 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
const FONT_MONO = '"SFMono-Regular", ui-monospace, Menlo, Monaco, Consolas, monospace';

interface MatrixRow {
  sku: string;
  basePrice: number;
  priceDisplay: string;
  origPriceDisplay?: string;
  weight: string;
  category: string;
  name: string;
  fg: string;
  fgOrig?: string;
  sg: string;
  sgOrig?: string;
}

// Initial full-catalog preview rows (top 28 visible)
const INITIAL_ROWS: MatrixRow[] = [
  { sku: "BKT1521", basePrice: 209, priceDisplay: "$209", weight: "N/A", category: "extensionAccessories", name: 'Locker Bench Wall Mount Brackets, 24" Deep Seat (Pair)', fg: "", sg: "" },
  { sku: "CHR12-4", basePrice: 213, priceDisplay: "$213", weight: "N/A", category: "aoSeating", name: "Stackable chair, 4-legged, nylon glides", fg: "11", sg: "11" },
  { sku: "CHR14-4", basePrice: 216, priceDisplay: "$216", weight: "N/A", category: "aoSeating", name: "Stackable chair, 4-legged, nylon glides", fg: "11", sg: "11" },
  { sku: "CHR14-C", basePrice: 252, priceDisplay: "$252", weight: "N/A", category: "aoSeating", name: "Stackable chair, cantilever, plastic feet with nylon glides", fg: "12", sg: "12" },
  { sku: "CHR16-4", basePrice: 243, priceDisplay: "$243", weight: "N/A", category: "aoSeating", name: "Stackable chair, 4-legged, nylon glides", fg: "11", sg: "11" },
  { sku: "CHR16-C", basePrice: 292, priceDisplay: "$292", weight: "N/A", category: "aoSeating", name: "Stackable chair, cantilever, plastic feet with nylon glides", fg: "12", sg: "12" },
  { sku: "CHR18-4", basePrice: 244, priceDisplay: "$244", weight: "N/A", category: "aoSeating", name: "Stackable chair, 4-legged, nylon glides", fg: "11", sg: "11" },
  { sku: "CHR18-C", basePrice: 294, priceDisplay: "$294", weight: "N/A", category: "aoSeating", name: "Stackable chair, cantilever, plastic feet with nylon glides", fg: "12", sg: "12" },
  { sku: "CHR21-5", basePrice: 576, priceDisplay: "$576", weight: "N/A", category: "aoSeating", name: "5-Star Base, Without Foot Ring, Casters", fg: "11", sg: "11" },
  { sku: "CHR24-4F", basePrice: 328, priceDisplay: "$328", weight: "N/A", category: "aoSeating", name: "4-Legged Café Base, Nylon Glides", fg: "11", sg: "11" },
  { sku: "CHR30-4F", basePrice: 351, priceDisplay: "$351", weight: "N/A", category: "aoSeating", name: "4-Legged Café Base, Nylon Glides", fg: "11", sg: "11" },
  { sku: "CHR31-5F", basePrice: 675, priceDisplay: "$675", weight: "N/A", category: "aoSeating", name: "5-Star Base, With Chrome Foot Ring, Casters", fg: "11", sg: "11" },
  { sku: "FAB-7230M", basePrice: 4811, priceDisplay: "$4811", weight: "N/A", category: "aoSeating", name: "Medical Treatment Bench, Foam Vinyl Covered Cushion, Maple Frame", fg: "", sg: "" },
  { sku: "HS18", basePrice: 289, priceDisplay: "$289", weight: "N/A", category: "aoSeating", name: "HangOut Stool, Square Steel Seat, Non-Maring Feet, Fixed Height, Smooth Silver Finish Footring", fg: "", sg: "" },
  { sku: "HS24", basePrice: 320, priceDisplay: "$320", weight: "N/A", category: "aoSeating", name: "HangOut Stool, Square Steel Seat, Non-Maring Feet, Fixed Height, Smooth Silver Finish Footring", fg: "", sg: "" },
  { sku: "HS30", basePrice: 372, priceDisplay: "$372", weight: "N/A", category: "aoSeating", name: "HangOut Stool, Square Steel Seat, Non-Maring Feet, Fixed Height, Smooth Silver Finish Footring", fg: "", sg: "" },
  { sku: "PNS-PT-SBHA", basePrice: 1412, priceDisplay: "$1412", weight: "N/A", category: "aoSeating", name: "Elevate Stool, Counter and bar height Adj., Black foot ring", fg: "", sg: "" },
  { sku: "PNS-PT-SCHA", basePrice: 998, priceDisplay: "$998", weight: "N/A", category: "aoSeating", name: "Elevate Stool, Table height Adj.", fg: "", sg: "" },
  { sku: "STL7186-AF4", basePrice: 500, priceDisplay: "$500", weight: "N/A", category: "aoSeating", name: '4 Legged Fixed Ht Stool. 18"H', fg: "", sg: "" },
  { sku: "STL7186-AF4-BZ", basePrice: 645, priceDisplay: "$645", weight: "N/A", category: "aoSeating", name: '4 Legged Fixed w/Backrest Ht Stool. 18"H', fg: "", sg: "" },
  { sku: "STL7186-AH5", basePrice: 523, priceDisplay: "$523", weight: "N/A", category: "aoSeating", name: '5 Legged Fixed Ht Stool. 18"H', fg: "", sg: "" },
  { sku: "STL7186-AH5-BZ", basePrice: 667, priceDisplay: "$667", weight: "N/A", category: "aoSeating", name: '5 Legged Fixed w/Backrest Ht Stool. 18"H', fg: "", sg: "" },
  { sku: "STL7186-AJ4", basePrice: 535, priceDisplay: "$535", weight: "N/A", category: "aoSeating", name: '4 Legged Fixed Counter Ht Stool, 24"H', fg: "", sg: "" },
  { sku: "STL7186-AJ4-BZ", basePrice: 687, priceDisplay: "$687", weight: "N/A", category: "aoSeating", name: '4 Legged Fixed Counter w/Backrest Ht Stool. 24"H', fg: "", sg: "" },
  { sku: "STL7186-AL5", basePrice: 561, priceDisplay: "$561", weight: "N/A", category: "aoSeating", name: '5 Legged Fixed Counter Ht Stool. 24"H', fg: "", sg: "" },
  { sku: "STL7186-AL5-BZ", basePrice: 713, priceDisplay: "$713", weight: "N/A", category: "aoSeating", name: '5 Legged Fixed Counter w/Backrest Ht Stool. 24"H', fg: "", sg: "" },
];

// Turn 1: 11 exact rows with -FG (before +8%)
const FG_ROWS_BASE: MatrixRow[] = [
  { sku: "CHR12-4", basePrice: 213, priceDisplay: "$213", weight: "N/A", category: "aoSeating", name: "Stackable chair, 4-legged, nylon glides", fg: "11", sg: "11" },
  { sku: "CHR14-4", basePrice: 216, priceDisplay: "$216", weight: "N/A", category: "aoSeating", name: "Stackable chair, 4-legged, nylon glides", fg: "11", sg: "11" },
  { sku: "CHR14-C", basePrice: 252, priceDisplay: "$252", weight: "N/A", category: "aoSeating", name: "Stackable chair, cantilever, plastic feet with nylon glides", fg: "12", sg: "12" },
  { sku: "CHR16-4", basePrice: 243, priceDisplay: "$243", weight: "N/A", category: "aoSeating", name: "Stackable chair, 4-legged, nylon glides", fg: "11", sg: "11" },
  { sku: "CHR16-C", basePrice: 292, priceDisplay: "$292", weight: "N/A", category: "aoSeating", name: "Stackable chair, cantilever, plastic feet with nylon glides", fg: "12", sg: "12" },
  { sku: "CHR18-4", basePrice: 244, priceDisplay: "$244", weight: "N/A", category: "aoSeating", name: "Stackable chair, 4-legged, nylon glides", fg: "11", sg: "11" },
  { sku: "CHR18-C", basePrice: 294, priceDisplay: "$294", weight: "N/A", category: "aoSeating", name: "Stackable chair, cantilever, plastic feet with nylon glides", fg: "12", sg: "12" },
  { sku: "CHR21-5", basePrice: 576, priceDisplay: "$576", weight: "N/A", category: "aoSeating", name: "5-Star Base, Without Foot Ring, Casters", fg: "11", sg: "11" },
  { sku: "CHR24-4F", basePrice: 328, priceDisplay: "$328", weight: "N/A", category: "aoSeating", name: "4-Legged Café Base, Nylon Glides", fg: "11", sg: "11" },
  { sku: "CHR30-4F", basePrice: 351, priceDisplay: "$351", weight: "N/A", category: "aoSeating", name: "4-Legged Café Base, Nylon Glides", fg: "11", sg: "11" },
  { sku: "CHR31-5F", basePrice: 675, priceDisplay: "$675", weight: "N/A", category: "aoSeating", name: "5-Star Base, With Chrome Foot Ring, Casters", fg: "11", sg: "11" },
];

// Turn 2: 11 exact rows after +8%
const FG_ROWS_PLUS8: MatrixRow[] = [
  { sku: "CHR12-4", basePrice: 230.04, priceDisplay: "$230,04", origPriceDisplay: "$213", weight: "N/A", category: "aoSeating", name: "Stackable chair, 4-legged, nylon glides", fg: "11.88", fgOrig: "11", sg: "11.88", sgOrig: "11" },
  { sku: "CHR14-4", basePrice: 233.28, priceDisplay: "$233,28", origPriceDisplay: "$216", weight: "N/A", category: "aoSeating", name: "Stackable chair, 4-legged, nylon glides", fg: "11.88", fgOrig: "11", sg: "11.88", sgOrig: "11" },
  { sku: "CHR14-C", basePrice: 272.16, priceDisplay: "$272,16", origPriceDisplay: "$252", weight: "N/A", category: "aoSeating", name: "Stackable chair, cantilever, plastic feet with nylon glides", fg: "12.96", fgOrig: "12", sg: "12.96", sgOrig: "12" },
  { sku: "CHR16-4", basePrice: 262.44, priceDisplay: "$262,44", origPriceDisplay: "$243", weight: "N/A", category: "aoSeating", name: "Stackable chair, 4-legged, nylon glides", fg: "11.88", fgOrig: "11", sg: "11.88", sgOrig: "11" },
  { sku: "CHR16-C", basePrice: 315.36, priceDisplay: "$315,36", origPriceDisplay: "$292", weight: "N/A", category: "aoSeating", name: "Stackable chair, cantilever, plastic feet with nylon glides", fg: "12.96", fgOrig: "12", sg: "12.96", sgOrig: "12" },
  { sku: "CHR18-4", basePrice: 263.52, priceDisplay: "$263,52", origPriceDisplay: "$244", weight: "N/A", category: "aoSeating", name: "Stackable chair, 4-legged, nylon glides", fg: "11.88", fgOrig: "11", sg: "11.88", sgOrig: "11" },
  { sku: "CHR18-C", basePrice: 317.52, priceDisplay: "$317,52", origPriceDisplay: "$294", weight: "N/A", category: "aoSeating", name: "Stackable chair, cantilever, plastic feet with nylon glides", fg: "12.96", fgOrig: "12", sg: "12.96", sgOrig: "12" },
  { sku: "CHR21-5", basePrice: 622.08, priceDisplay: "$622,08", origPriceDisplay: "$576", weight: "N/A", category: "aoSeating", name: "5-Star Base, Without Foot Ring, Casters", fg: "11.88", fgOrig: "11", sg: "11.88", sgOrig: "11" },
  { sku: "CHR24-4F", basePrice: 354.24, priceDisplay: "$354,24", origPriceDisplay: "$328", weight: "N/A", category: "aoSeating", name: "4-Legged Café Base, Nylon Glides", fg: "11.88", fgOrig: "11", sg: "11.88", sgOrig: "11" },
  { sku: "CHR30-4F", basePrice: 379.08, priceDisplay: "$379,08", origPriceDisplay: "$351", weight: "N/A", category: "aoSeating", name: "4-Legged Café Base, Nylon Glides", fg: "11.88", fgOrig: "11", sg: "11.88", sgOrig: "11" },
  { sku: "CHR31-5F", basePrice: 729, priceDisplay: "$729", origPriceDisplay: "$675", weight: "N/A", category: "aoSeating", name: "5-Star Base, With Chrome Foot Ring, Casters", fg: "11.88", fgOrig: "11", sg: "11.88", sgOrig: "11" },
];

// Turn 3: Exact rows > $600 USD from le_18.jpg (before +$3)
const OVER600_ROWS_BASE: MatrixRow[] = [
  { sku: "CHR21-5", basePrice: 622.08, priceDisplay: "$622,08", origPriceDisplay: "$576", weight: "N/A", category: "aoSeating", name: "5-Star Base, Without Foot Ring, Casters", fg: "11.88", fgOrig: "11", sg: "11.88", sgOrig: "11" },
  { sku: "CHR31-5F", basePrice: 729, priceDisplay: "$729", origPriceDisplay: "$675", weight: "N/A", category: "aoSeating", name: "5-Star Base, With Chrome Foot Ring, Casters", fg: "11.88", fgOrig: "11", sg: "11.88", sgOrig: "11" },
  { sku: "FAB-7230M", basePrice: 4811, priceDisplay: "$4811", weight: "N/A", category: "aoSeating", name: "Medical Treatment Bench, Foam Vinyl Covered Cushion, Maple Frame", fg: "", sg: "" },
  { sku: "PNS-PT-SBHA", basePrice: 1412, priceDisplay: "$1412", weight: "N/A", category: "aoSeating", name: "Elevate Stool, Counter and bar height Adj., Black foot ring", fg: "", sg: "" },
  { sku: "PNS-PT-SCHA", basePrice: 998, priceDisplay: "$998", weight: "N/A", category: "aoSeating", name: "Elevate Stool, Table height Adj.", fg: "", sg: "" },
  { sku: "STL7186-AF4-BZ", basePrice: 645, priceDisplay: "$645", weight: "N/A", category: "aoSeating", name: '4 Legged Fixed w/Backrest Ht Stool. 18"H', fg: "", sg: "" },
  { sku: "STL7186-AH5-BZ", basePrice: 667, priceDisplay: "$667", weight: "N/A", category: "aoSeating", name: '5 Legged Fixed w/Backrest Ht Stool. 18"H', fg: "", sg: "" },
  { sku: "STL7186-AJ4-BZ", basePrice: 687, priceDisplay: "$687", weight: "N/A", category: "aoSeating", name: '4 Legged Fixed Counter w/Backrest Ht Stool. 24"H', fg: "", sg: "" },
  { sku: "STL7186-AL5-BZ", basePrice: 713, priceDisplay: "$713", weight: "N/A", category: "aoSeating", name: '5 Legged Fixed Counter w/Backrest Ht Stool. 24"H', fg: "", sg: "" },
  { sku: "STL7186-AM4", basePrice: 670, priceDisplay: "$670", weight: "N/A", category: "aoSeating", name: '4 Legged Counter-Bar Adj Ht Stool. 22"-32"H', fg: "", sg: "" },
  { sku: "STL7186-AM4-BZ", basePrice: 821, priceDisplay: "$821", weight: "N/A", category: "aoSeating", name: '4 Legged Counter-Bar w/Backrest Adj Ht Stool. 22"-32"H', fg: "", sg: "" },
  { sku: "STL7186-AP5", basePrice: 703, priceDisplay: "$703", weight: "N/A", category: "aoSeating", name: '5 Legged Counter-Bar Adj Ht Stool. 22"-32"H', fg: "", sg: "" },
  { sku: "STL7186-AP5-BZ", basePrice: 855, priceDisplay: "$855", weight: "N/A", category: "aoSeating", name: '5 Legged Counter-Bar w/Backrest Adj Ht Stool. 22"-32"H', fg: "", sg: "" },
  { sku: "STL7186-AQ4-BZ", basePrice: 711, priceDisplay: "$711", weight: "N/A", category: "aoSeating", name: '4 Legged Counter w/Backrest Adj Ht Stool. 18"-28"H', fg: "", sg: "" },
  { sku: "STL7186-AR5", basePrice: 642, priceDisplay: "$642", weight: "N/A", category: "aoSeating", name: '5 Legged Adj Ht Stool, 18"-28"H', fg: "", sg: "" },
  { sku: "STL7186-AR5-BZ", basePrice: 794, priceDisplay: "$794", weight: "N/A", category: "aoSeating", name: '5 Legged Counter w/Backrest Adj Ht Stool. 18"-28"H', fg: "", sg: "" },
  { sku: "STL9186-AL5-BZ", basePrice: 604, priceDisplay: "$604", weight: "N/A", category: "aoSeating", name: '5 Legged Hdwood Fixed Counter w/Backrest Ht Stool. 24"H', fg: "", sg: "" },
  { sku: "STL9186-AM4-BZ", basePrice: 724, priceDisplay: "$724", weight: "N/A", category: "aoSeating", name: '4 Legged Hdwood Counter-Bar w/Backrest Adj Ht Stool. 22"-32"H', fg: "", sg: "" },
  { sku: "STL9186-AP5", basePrice: 629, priceDisplay: "$629", weight: "N/A", category: "aoSeating", name: '5 Legged Hdwood Counter-Bar Adj Ht Stool. 22"-32"H', fg: "", sg: "" },
  { sku: "STL9186-AP5-BZ", basePrice: 761, priceDisplay: "$761", weight: "N/A", category: "aoSeating", name: '5 Legged Hdwood Counter-Bar w/Backrest Adj Ht Stool. 22"-32"H', fg: "", sg: "" },
  { sku: "STL9186-AQ4-BZ", basePrice: 602, priceDisplay: "$602", weight: "N/A", category: "aoSeating", name: '4 Legged Hdwood Counter w/Backrest Adj Ht Stool. 18"-28"H', fg: "", sg: "" },
  { sku: "STL9186-AR5-BZ", basePrice: 693, priceDisplay: "$693", weight: "N/A", category: "aoSeating", name: '5 Legged Hdwood Counter w/Backrest Adj Ht Stool. 18"-28"H', fg: "", sg: "" },
  { sku: "STLUR186-AF4-BZ", basePrice: 672, priceDisplay: "$672", weight: "N/A", category: "aoSeating", name: '4 Legged Ut Fixed w/Backrest Ht Stool. 18"H', fg: "", sg: "" },
  { sku: "STLUR186-AH5-BZ", basePrice: 698, priceDisplay: "$698", weight: "N/A", category: "aoSeating", name: '5 Legged Ut Fixed w/Backrest Ht Stool. 18"H', fg: "", sg: "" },
  { sku: "STLUR186-AJ4-BZ", basePrice: 716, priceDisplay: "$716", weight: "N/A", category: "aoSeating", name: '4 Legged Ut Fixed Counter w/Backrest Ht Stool. 24"H', fg: "", sg: "" },
  { sku: "STLUR186-AL5-BZ", basePrice: 746, priceDisplay: "$746", weight: "N/A", category: "aoSeating", name: '5 Legged Ut Fixed Counter w/Backrest Ht Stool. 24"H', fg: "", sg: "" },
  { sku: "STLUR186-AM4", basePrice: 690, priceDisplay: "$690", weight: "N/A", category: "aoSeating", name: '4 Legged Ut Counter-Bar Adj Ht Stool. 22"-32"H', fg: "", sg: "" },
  { sku: "STLUR186-AM4-BZ", basePrice: 868, priceDisplay: "$868", weight: "N/A", category: "aoSeating", name: '4 Legged Ut Counter-Bar w/Backrest Adj Ht Stool. 22"-32"H', fg: "", sg: "" },
];

// Turn 4: Exact rows > $600 USD after +$3 (from le_24.jpg)
const OVER600_ROWS_PLUS3: MatrixRow[] = OVER600_ROWS_BASE.map((row) => {
  if (row.sku === "CHR21-5") {
    return { ...row, priceDisplay: "$625,08", origPriceDisplay: "$576" };
  }
  if (row.sku === "CHR31-5F") {
    return { ...row, priceDisplay: "$732", origPriceDisplay: "$675" };
  }
  return {
    ...row,
    priceDisplay: `$${row.basePrice + 3}`,
    origPriceDisplay: row.priceDisplay,
  };
});

const SparklesIcon: React.FC<{ color?: string; size?: number }> = ({
  color = "#A1A1AA",
  size = 18,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z" />
    <path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z" />
  </svg>
);

const typedText = (full: string, f: number, start: number, end: number) => {
  if (f < start) return "";
  if (f >= end) return full;
  const chars = Math.floor(interpolate(f, [start, end], [0, full.length], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  return full.slice(0, chars);
};

export const AlysaLiveEditFlowScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const safeDuration = Math.max(120, durationInFrames);
  const f = (frame / safeDuration) * BASE;

  const sceneOpacity = interpolate(f, [0, 12, BASE - 16, BASE], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Exact timeline milestones across the 4 live turns
  const P1 = "filter only the products with -FG";
  const P2 = "now increase these filtered products by 8%";
  const P3 = "show me the products over 600 usd";
  const P4 = "add 3 dollars to these filtered products";

  const t1Sent = f >= 70;
  const t1Done = f >= 98;
  const t1TableApplied = f >= 162;

  const t2Sent = f >= 312;
  const t2Done = f >= 342;
  const t2TableApplied = f >= 416;

  const t3Sent = f >= 562;
  const t3Done = f >= 590;
  const t3TableApplied = f >= 652;

  const t4Sent = f >= 786;
  const t4Done = f >= 814;
  const t4TableApplied = f >= 880;

  // Currently typed text in the bottom input box (relaxed, clearly readable while zoomed into input!)
  let inputText = "";
  let isTyping = false;
  if (f >= 24 && f < 70) {
    inputText = typedText(P1, f, 24, 64);
    isTyping = true;
  } else if (f >= 264 && f < 312) {
    inputText = typedText(P2, f, 264, 306);
    isTyping = true;
  } else if (f >= 522 && f < 562) {
    inputText = typedText(P3, f, 522, 556);
    isTyping = true;
  } else if (f >= 742 && f < 786) {
    inputText = typedText(P4, f, 742, 780);
    isTyping = true;
  }

  const isLoading =
    (t1Sent && !t1Done) ||
    (t2Sent && !t2Done) ||
    (t3Sent && !t3Done) ||
    (t4Sent && !t4Done);

  // Table state synchronized with camera pull-out so viewer watches the filter/update happen live in full screen!
  const activeRows: MatrixRow[] = t4TableApplied
    ? OVER600_ROWS_PLUS3
    : t3TableApplied
    ? OVER600_ROWS_BASE
    : t2TableApplied
    ? FG_ROWS_PLUS8
    : t1TableApplied
    ? FG_ROWS_BASE
    : INITIAL_ROWS;

  const modifiedCount = t4TableApplied ? 44 : t2TableApplied ? 11 : 0;
  const hasDraftButtons = t2TableApplied;
  const isFgActive = t1TableApplied && !t3TableApplied;

  const activeFilterChip = t3TableApplied
    ? "Active filter: advanced_filter (35)"
    : t1TableApplied
    ? "Active filter: advanced_filter (11) · Column: -FG (Felt Glide)"
    : null;

  const footerCols = isFgActive ? "6 (of 9 total)" : "9";
  const footerShowing = t3TableApplied ? "35" : t1TableApplied ? "11" : "68";
  const footerRendered = t3TableApplied ? "1-35 rendered" : t1TableApplied ? "1-11 rendered" : "1-50 rendered";

  // Subtle flash when table updates live in full screen
  const flash1 = interpolate(f, [162, 174, 194], [0, 0.14, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const flash2 = interpolate(f, [416, 428, 452], [0, 0.18, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const flash3 = interpolate(f, [652, 664, 684], [0, 0.14, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const flash4 = interpolate(f, [880, 892, 916], [0, 0.2, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const tableFlash = Math.max(flash1, flash2, flash3, flash4);

  // Smooth chat scroll so each turn's user bubble + full AI reply sits centered in the upper-middle viewport (y ~ 120..620)
  const chatScrollY = interpolate(
    f,
    [0, 290, 345, 540, 595, 765, 820, BASE],
    [0, 0, 420, 420, 795, 795, 1110, 1110],
    { easing: easeInOut, extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // CINEMATIC KEYNOTE CAMERA CHOREOGRAPHY:
  // Wide (1.0x) -> Input Zoom (1.85x) -> AI Reply Zoom (1.56x, panY=+255 framing y=30..722 with 0 clipping!) -> Full Screen (1.0x) -> Matrix Diff Detail (1.28x)
  const camKeys = [
    0, 22, 66, 90, 152, 176, 236, 260, 308, 334, 406, 432, 444, 484, 502, 520,
    558, 582, 642, 666, 718, 740, 782, 806, 870, 896, BASE,
  ];
  const cameraScale = interpolate(
    f,
    camKeys,
    [
      1.0, 1.85, 1.85, 1.56, 1.56, 1.0, 1.0, 1.85, 1.85, 1.56, 1.56, 1.0, 1.28,
      1.28, 1.0, 1.85, 1.85, 1.56, 1.56, 1.0, 1.0, 1.85, 1.85, 1.56, 1.56, 1.0,
      1.0,
    ],
    { easing: easeInOut, extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const cameraPanX = interpolate(
    f,
    camKeys,
    [
      0, -760, -760, -525, -525, 0, 0, -760, -760, -525, -525, 0, 210, 210, 0,
      -760, -760, -525, -525, 0, 0, -760, -760, -525, -525, 0, 0,
    ],
    { easing: easeInOut, extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const cameraPanY = interpolate(
    f,
    camKeys,
    [
      0, -435, -435, 265, 265, 0, 0, -435, -435, 255, 255, 0, 118, 118, 0, -435,
      -435, 255, 255, 0, 0, -435, -435, 235, 235, 0, 0,
    ],
    { easing: easeInOut, extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Spinner rotation for MCP loading
  const spinDeg = (f * 14) % 360;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#060608",
        fontFamily: FONT_SANS,
        color: "#F4F4F5",
        opacity: sceneOpacity,
        overflow: "hidden",
      }}
    >
      {/* CINEMATIC CAMERA RIG (Zooms smoothly between Input -> AI Reply -> Full Screen Matrix -> Price Diffs) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translate(${cameraPanX}px, ${cameraPanY}px) scale(${cameraScale})`,
          transformOrigin: "center center",
        }}
      >
      {/* 1. LEFT SLIM SIDEBAR (Exact GLYNNE monogram + nav icons) */}
      <aside
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: 68,
          backgroundColor: "#09090B",
          borderRight: "1px solid rgba(255, 255, 255, 0.08)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "18px 0 22px",
          zIndex: 30,
          boxSizing: "border-box",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 26 }}>
          <div
            style={{
              width: 38,
              height: 38,
              border: "1.5px solid #FFFFFF",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 10.5,
              fontWeight: 800,
              lineHeight: 1.02,
              letterSpacing: "0.06em",
              color: "#FFFFFF",
            }}
          >
            <span>GLY</span>
            <span>NNE</span>
          </div>

          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#52525B" strokeWidth="1.6">
            <rect x="3" y="3" width="18" height="18" rx="3" />
            <line x1="9" y1="3" x2="9" y2="21" />
            <polyline points="14 9 17 12 14 15" />
          </svg>

          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 24, marginTop: 12 }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#52525B" strokeWidth="1.6">
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
            </svg>
            <SparklesIcon color="#FFFFFF" size={20} />
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#52525B" strokeWidth="1.6">
              <rect x="3" y="3" width="7" height="7" rx="1" />
              <rect x="14" y="3" width="7" height="7" rx="1" />
              <rect x="3" y="14" width="7" height="7" rx="1" />
              <rect x="14" y="14" width="7" height="7" rx="1" />
            </svg>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#52525B" strokeWidth="1.6">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
          </svg>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#52525B" strokeWidth="1.6">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
        </div>
      </aside>

      {/* 2. MAIN SPLIT WORKSPACE */}
      <div
        style={{
          position: "absolute",
          left: 68,
          right: 0,
          top: 0,
          bottom: 0,
          display: "grid",
          gridTemplateColumns: "1fr 486px",
        }}
      >
        {/* ================================================================= */}
        {/* LEFT PANEL: LIVE INTERACTIVE MATRIX                               */}
        {/* ================================================================= */}
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            backgroundColor: "#070709",
            borderRight: "1px solid rgba(255, 255, 255, 0.1)",
            overflow: "hidden",
            minWidth: 0,
          }}
        >
          {/* Dark Topography behind the translucent grid */}
          <div style={{ position: "absolute", inset: 0, opacity: 0.34, pointerEvents: "none" }}>
            <Topography
              lightMode={false}
              color="#63666E"
              lineCount={16}
              lineWidth={0.85}
              elevation={0.8}
              foreground={0.25}
              tilt={74}
              speed={0.06}
              direction="right"
              glow={0}
              depthOfField={0}
              fog={0.3}
              mouseInteraction={false}
              intro={false}
              scale={0.68}
              opacity={0.42}
              markers="none"
              style={{ width: "100%", height: "100%" }}
            />
          </div>

          {/* Top Action Toolbar (2-row responsive wrap when filter chip + draft buttons appear, exact match to le_11 & le_24) */}
          <div
            style={{
              padding: "10px 16px",
              backgroundColor: "rgba(9, 9, 12, 0.95)",
              borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
              display: "flex",
              flexDirection: "column",
              gap: 8,
              position: "relative",
              zIndex: 10,
              flexShrink: 0,
            }}
          >
            {/* Row 1: Search + Todos (68) / Modificados (N) + Active Filter Chip */}
            <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
              <div
                style={{
                  width: 244,
                  height: 30,
                  backgroundColor: "#0D0D10",
                  border: "1px solid rgba(255,255,255,0.12)",
                  borderRadius: 7,
                  padding: "0 11px",
                  display: "flex",
                  alignItems: "center",
                  fontSize: 12,
                  color: "#52525B",
                }}
              >
                Q Search by Model #, description or type
              </div>

              <div
                style={{
                  display: "inline-flex",
                  backgroundColor: "#111114",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 7,
                  padding: 2,
                }}
              >
                <span
                  style={{
                    backgroundColor: "#FFFFFF",
                    color: "#111111",
                    fontSize: 11.5,
                    fontWeight: 700,
                    padding: "4px 11px",
                    borderRadius: 5,
                  }}
                >
                  All (68)
                </span>
                <span
                  style={{
                    color: modifiedCount > 0 ? "#FFFFFF" : "#A1A1AA",
                    fontSize: 11.5,
                    fontWeight: modifiedCount > 0 ? 700 : 500,
                    padding: "4px 11px",
                  }}
                >
                  Modified ({modifiedCount})
                </span>
              </div>

              {activeFilterChip && (
                <div
                  style={{
                    height: 30,
                    padding: "0 12px",
                    backgroundColor: "rgba(255, 255, 255, 0.08)",
                    border: "1px solid rgba(255, 255, 255, 0.18)",
                    borderRadius: 7,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    fontSize: 11.5,
                    fontFamily: FONT_MONO,
                    color: "#E4E4E7",
                  }}
                >
                  <SparklesIcon color="#FFFFFF" size={13} />
                  <span>{activeFilterChip}</span>
                  <span style={{ color: "#71717A", marginLeft: 2 }}>×</span>
                </div>
              )}
            </div>

            {/* Row 2: Action buttons (+ Nuevo Producto | ▷ Ejecutar Comparación | ↓ Export Excel | [Guardar Borrador] | [↺ Restaurar Base] | ← Volver) */}
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div
                style={{
                  height: 30,
                  padding: "0 11px",
                  backgroundColor: "#111114",
                  border: "1px solid rgba(255,255,255,0.14)",
                  borderRadius: 7,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 11.5,
                  color: "#E4E4E7",
                  fontWeight: 500,
                }}
              >
                <span>+</span>
                <span>New Product</span>
              </div>
              <div
                style={{
                  height: 30,
                  padding: "0 11px",
                  backgroundColor: "#111114",
                  border: "1px solid rgba(255,255,255,0.14)",
                  borderRadius: 7,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 11.5,
                  color: "#E4E4E7",
                  fontWeight: 500,
                }}
              >
                <span>▷</span>
                <span>Run Comparison</span>
              </div>
              <div
                style={{
                  height: 30,
                  padding: "0 12px",
                  backgroundColor: "#FFFFFF",
                  color: "#111111",
                  borderRadius: 7,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 11.5,
                  fontWeight: 700,
                }}
              >
                <span>↓</span>
                <span>Export Excel</span>
              </div>

              {hasDraftButtons && (
                <>
                  <div
                    style={{
                      height: 30,
                      padding: "0 11px",
                      backgroundColor: "#111114",
                      border: "1px solid rgba(255,255,255,0.18)",
                      borderRadius: 7,
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                      fontSize: 11.5,
                      color: "#FFFFFF",
                      fontWeight: 500,
                    }}
                  >
                    <span>Save Draft</span>
                  </div>
                  <div
                    style={{
                      height: 30,
                      padding: "0 11px",
                      backgroundColor: "#111114",
                      border: "1px solid rgba(255,255,255,0.14)",
                      borderRadius: 7,
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                      fontSize: 11.5,
                      color: "#D4D4D8",
                      fontWeight: 500,
                    }}
                  >
                    <span>↺</span>
                    <span>Restore Base</span>
                  </div>
                </>
              )}

              <div
                style={{
                  height: 30,
                  padding: "0 11px",
                  backgroundColor: "#111114",
                  border: "1px solid rgba(255,255,255,0.14)",
                  borderRadius: 7,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 11.5,
                  color: "#D4D4D8",
                }}
              >
                <span>←</span>
                <span>Back</span>
              </div>
            </div>
          </div>

          {/* Sticky Table Header */}
          <div
            style={{
              height: 36,
              backgroundColor: "rgba(12, 12, 15, 0.94)",
              borderBottom: "1px solid rgba(255,255,255,0.1)",
              display: "grid",
              gridTemplateColumns: "34px 142px 136px 56px 118px 1fr 154px 128px",
              alignItems: "center",
              padding: "0 10px",
              fontFamily: FONT_MONO,
              fontSize: 10.5,
              fontWeight: 600,
              letterSpacing: "0.05em",
              color: "#A1A1AA",
              position: "relative",
              zIndex: 8,
              flexShrink: 0,
            }}
          >
            <span style={{ textAlign: "center" }}>#</span>
            <span>MODEL #</span>
            <span>LIST PRICE</span>
            <span>WEIGHT</span>
            <span>CLASSIC/ PREMIUM</span>
            <span>MODEL NAME</span>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6, color: isFgActive ? "#FFFFFF" : "#A1A1AA" }}>
              <span>-FG (FELT GLIDE)</span>
              {isFgActive && (
                <span
                  style={{
                    backgroundColor: "#FFFFFF",
                    color: "#09090B",
                    fontSize: 9,
                    fontWeight: 800,
                    padding: "1px 5px",
                    borderRadius: 3,
                    letterSpacing: "0.06em",
                  }}
                >
                  ACTIVE
                </span>
              )}
            </span>
            <span>-SG (STEEL GLIDE)</span>
          </div>

          {/* Rows Viewport */}
          <div style={{ flex: 1, position: "relative", overflow: "hidden", zIndex: 5 }}>
            {activeRows.map((row, idx) => (
              <div
                key={`${row.sku}-${idx}`}
                style={{
                  height: 33,
                  display: "grid",
                  gridTemplateColumns: "34px 142px 136px 56px 118px 1fr 154px 128px",
                  alignItems: "center",
                  padding: "0 10px",
                  borderBottom: "1px solid rgba(255, 255, 255, 0.055)",
                  backgroundColor:
                    idx % 2 === 0
                      ? "rgba(8, 8, 10, 0.56)"
                      : "rgba(14, 14, 18, 0.46)",
                  fontSize: 12,
                }}
              >
                <span style={{ textAlign: "center", color: "#52525B", fontSize: 11 }}>🗑</span>

                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontWeight: 700,
                    color: "#FFFFFF",
                    fontSize: 11.5,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    paddingRight: 10,
                  }}
                >
                  <span>{row.sku}</span>
                  <span style={{ color: "#3F3F46", fontSize: 10 }}>❐</span>
                </span>

                {/* LIST PRICE (with crossed-out original + revert icon when modified) */}
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 11.5,
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "2px 6px",
                    marginRight: 8,
                    borderRadius: 4,
                    backgroundColor: row.origPriceDisplay ? "rgba(255,255,255,0.06)" : "transparent",
                    border: row.origPriceDisplay ? "1px solid rgba(255,255,255,0.12)" : "1px solid transparent",
                  }}
                >
                  <span style={{ fontWeight: 700, color: "#FFFFFF" }}>{row.priceDisplay}</span>
                  {row.origPriceDisplay && (
                    <>
                      <span style={{ color: "#71717A", textDecoration: "line-through", fontSize: 10.5 }}>
                        {row.origPriceDisplay}
                      </span>
                      <span style={{ color: "#71717A", fontSize: 10, marginLeft: "auto" }}>↺</span>
                    </>
                  )}
                </div>

                <span style={{ fontFamily: FONT_MONO, color: "#71717A", fontSize: 11 }}>{row.weight}</span>
                <span style={{ color: "#A1A1AA", fontSize: 11.5 }}>{row.category}</span>

                <span
                  style={{
                    color: "#D4D4D8",
                    fontSize: 11.5,
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    paddingRight: 12,
                  }}
                >
                  {row.name}
                </span>

                {/* -FG (FELT GLIDE) */}
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 11.5,
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "2px 8px",
                    marginRight: 10,
                    borderRadius: 4,
                    backgroundColor: row.fgOrig
                      ? "rgba(255,255,255,0.07)"
                      : isFgActive
                      ? "rgba(255,255,255,0.04)"
                      : "transparent",
                    border: row.fgOrig
                      ? "1px solid rgba(255,255,255,0.14)"
                      : "1px solid transparent",
                  }}
                >
                  <span style={{ fontWeight: row.fgOrig ? 700 : 400, color: row.fgOrig ? "#FFFFFF" : "#D4D4D8" }}>
                    {row.fg}
                  </span>
                  {row.fgOrig && (
                    <>
                      <span style={{ color: "#71717A", textDecoration: "line-through", fontSize: 10.5 }}>
                        {row.fgOrig}
                      </span>
                      <span style={{ color: "#71717A", fontSize: 10, marginLeft: "auto" }}>↺</span>
                    </>
                  )}
                </div>

                {/* -SG (STEEL GLIDE) */}
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 11.5,
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "2px 8px",
                    marginRight: 6,
                    borderRadius: 4,
                    backgroundColor: row.sgOrig ? "rgba(255,255,255,0.06)" : "transparent",
                    border: row.sgOrig ? "1px solid rgba(255,255,255,0.12)" : "1px solid transparent",
                  }}
                >
                  <span style={{ fontWeight: row.sgOrig ? 700 : 400, color: row.sgOrig ? "#FFFFFF" : "#D4D4D8" }}>
                    {row.sg}
                  </span>
                  {row.sgOrig && (
                    <>
                      <span style={{ color: "#71717A", textDecoration: "line-through", fontSize: 10.5 }}>
                        {row.sgOrig}
                      </span>
                      <span style={{ color: "#71717A", fontSize: 10, marginLeft: "auto" }}>↺</span>
                    </>
                  )}
                </div>
              </div>
            ))}

            {/* Subtle sync pulse overlay whenever MCP updates the matrix live */}
            {tableFlash > 0.005 && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  backgroundColor: `rgba(255, 255, 255, ${tableFlash})`,
                  pointerEvents: "none",
                }}
              />
            )}
          </div>

          {/* Bottom Status Bar */}
          <div
            style={{
              height: 36,
              padding: "0 18px",
              backgroundColor: "rgba(9, 9, 12, 0.96)",
              borderTop: "1px solid rgba(255,255,255,0.08)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              fontFamily: FONT_MONO,
              fontSize: 11.5,
              color: "#71717A",
              position: "relative",
              zIndex: 10,
              flexShrink: 0,
            }}
          >
            <span>
              Cols: <strong style={{ color: "#FFFFFF" }}>{footerCols}</strong> · Showing{" "}
              <strong style={{ color: "#FFFFFF" }}>{footerShowing}</strong> of{" "}
              <strong style={{ color: "#FFFFFF" }}>68</strong> rows
            </span>
            <span>{footerRendered}</span>
          </div>
        </div>

        {/* ================================================================= */}
        {/* RIGHT PANEL: ALYSA LIVE CHAT (mcp::csv_edit_matrix + RAG)         */}
        {/* ================================================================= */}
        <div
          style={{
            backgroundColor: "#08080A",
            display: "flex",
            flexDirection: "column",
            padding: "16px 20px 14px",
            boxSizing: "border-box",
            overflow: "hidden",
          }}
        >
          {/* Fixed Header */}
          <div style={{ display: "flex", alignItems: "center", gap: 10, paddingBottom: 12, flexShrink: 0 }}>
            <span style={{ fontSize: 20, fontWeight: 900, color: "#FFFFFF", letterSpacing: "-0.04em" }}>A</span>
            <span style={{ fontSize: 14.5, fontWeight: 700, color: "#FFFFFF" }}>Alysa</span>
            <span style={{ fontFamily: FONT_MONO, fontSize: 11.5, color: "#71717A" }}>
              mcp::csv_edit_matrix + RAG
            </span>
          </div>

          {/* Scrolling Chat Thread */}
          <div style={{ flex: 1, overflow: "hidden", position: "relative" }}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 16,
                transform: `translateY(${-chatScrollY}px)`,
                paddingBottom: 40,
              }}
            >
              {/* Welcome Card (brief top context before scrolling up) */}
              <div
                style={{
                  backgroundColor: "#0D0D10",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 12,
                  padding: "14px 16px",
                  fontSize: 12.5,
                  lineHeight: 1.5,
                  color: "#A1A1AA",
                }}
              >
                Welcome to the <strong style={{ color: "#FFFFFF" }}>Catalog Matrix Live Editor</strong>. Connected via RAG &amp;{" "}
                <span style={{ fontFamily: FONT_MONO, fontSize: 11.5, color: "#D4D4D8" }}>CsvEditMatrixMCP</span> on{" "}
                <span style={{ fontFamily: FONT_MONO, fontSize: 11.5, color: "#D4D4D8" }}>csv_edit_raw</span>.
              </div>

              {/* ---------------- TURN 1 ---------------- */}
              {t1Sent && (
                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <div
                    style={{
                      backgroundColor: "#FFFFFF",
                      color: "#09090B",
                      fontSize: 13,
                      fontWeight: 500,
                      padding: "10px 15px",
                      borderRadius: "14px 14px 4px 14px",
                      maxWidth: "88%",
                    }}
                  >
                    {P1}
                  </div>
                </div>
              )}

              {t1Done && (
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontSize: 15, fontWeight: 900, color: "#FFFFFF" }}>A</span>
                    <span style={{ fontSize: 12.5, fontWeight: 700, color: "#FFFFFF" }}>Alysa</span>
                    <span style={{ fontFamily: FONT_MONO, fontSize: 11, color: "#52525B" }}>12:54</span>
                  </div>
                  <div
                    style={{
                      backgroundColor: "#0D0D10",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: 12,
                      padding: "13px 15px",
                      display: "flex",
                      flexDirection: "column",
                      gap: 10,
                      fontSize: 12.5,
                      lineHeight: 1.52,
                      color: "#D4D4D8",
                    }}
                  >
                    <div
                      style={{
                        alignSelf: "flex-start",
                        fontFamily: FONT_MONO,
                        fontSize: 10.5,
                        color: "#A1A1AA",
                        backgroundColor: "#141418",
                        border: "1px solid rgba(255,255,255,0.1)",
                        padding: "3px 8px",
                        borderRadius: 5,
                      }}
                    >
                      advanced_filter · 11 hits (0.54ms)
                    </div>
                    <div>
                      Isolated <strong style={{ color: "#FFFFFF" }}>11 products</strong> in the matrix (List Price:{" "}
                      <strong style={{ color: "#FFFFFF" }}>$213.00 to $675.00</strong> · avg{" "}
                      <strong style={{ color: "#FFFFFF" }}>$334.91</strong> · Collections: Stackable chair (7), 5-Star Base (2), 4-Legged Café Base (2)). To adjust these products, say e.g. &quot;increase all filtered by 5%&quot; or &quot;raise List Price 5%&quot;, and your filter will stay open.
                    </div>
                    <div
                      style={{
                        alignSelf: "flex-start",
                        backgroundColor: "#18181B",
                        border: "1px solid rgba(255,255,255,0.16)",
                        borderRadius: 7,
                        padding: "5px 11px",
                        fontSize: 11.5,
                        color: "#F4F4F5",
                        fontWeight: 600,
                      }}
                    >
                      ▽ Isolate in table (11 SKUs)
                    </div>
                    <div style={{ fontFamily: FONT_MONO, fontSize: 10.5, color: "#52525B" }}>
                      Ask Alysa: &quot;Increase by 5%&quot;, &quot;Set price to $14&quot; or &quot;+$2 to -FG&quot;
                    </div>
                  </div>
                </div>
              )}

              {/* ---------------- TURN 2 ---------------- */}
              {t2Sent && (
                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <div
                    style={{
                      backgroundColor: "#FFFFFF",
                      color: "#09090B",
                      fontSize: 13,
                      fontWeight: 500,
                      padding: "10px 15px",
                      borderRadius: "14px 14px 4px 14px",
                      maxWidth: "88%",
                    }}
                  >
                    {P2}
                  </div>
                </div>
              )}

              {t2Done && (
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontSize: 15, fontWeight: 900, color: "#FFFFFF" }}>A</span>
                    <span style={{ fontSize: 12.5, fontWeight: 700, color: "#FFFFFF" }}>Alysa</span>
                    <span style={{ fontFamily: FONT_MONO, fontSize: 11, color: "#52525B" }}>12:54</span>
                  </div>
                  <div
                    style={{
                      backgroundColor: "#0D0D10",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: 12,
                      padding: "13px 15px",
                      display: "flex",
                      flexDirection: "column",
                      gap: 9,
                      fontSize: 12,
                      lineHeight: 1.5,
                      color: "#D4D4D8",
                    }}
                  >
                    <div
                      style={{
                        alignSelf: "flex-start",
                        fontFamily: FONT_MONO,
                        fontSize: 10.5,
                        color: "#A1A1AA",
                        backgroundColor: "#141418",
                        border: "1px solid rgba(255,255,255,0.1)",
                        padding: "3px 8px",
                        borderRadius: 5,
                      }}
                    >
                      code_mode_execute_plan · 11 hits (741.75ms)
                    </div>
                    <div>
                      Adjustment applied in <span style={{ fontFamily: FONT_MONO }}>csv_edit_raw</span>:{" "}
                      <strong style={{ color: "#FFFFFF" }}>+8% Across Full Matrix</strong> (1 base &amp; 4 options) on 11 filtered products (33 cells: List Price 11 · Option Price 22).
                    </div>
                    <div style={{ color: "#A1A1AA" }}>
                      $0 cell protection: Preserved 22 cells at $0 untouched (across 11 SKUs) with no markup applied. To modify a $0 product, specify its exact SKU.
                    </div>
                    <div
                      style={{
                        fontFamily: FONT_MONO,
                        fontSize: 11,
                        lineHeight: 1.55,
                        color: "#E4E4E7",
                        backgroundColor: "#09090B",
                        border: "1px solid rgba(255,255,255,0.08)",
                        borderRadius: 8,
                        padding: "8px 10px",
                      }}
                    >
                      <div style={{ color: "#71717A", marginBottom: 3 }}>Verified sample:</div>
                      <div>CHR12-4 [List Price]: $213.00 → $230.04 (+$17.04)</div>
                      <div>CHR12-4 [-FG]: $11.00 → $11.88 (+$0.88)</div>
                      <div>CHR12-4 [-SG]: $11.00 → $11.88 (+$0.88)</div>
                      <div>CHR14-4 [List Price]: $216.00 → $233.28 (+$17.28)</div>
                      <div>CHR14-4 [-FG]: $11.00 → $11.88 (+$0.88)</div>
                    </div>
                    <div style={{ color: "#A1A1AA", fontSize: 11.5 }}>
                      Your active filter stayed open on screen with all changes synced. Type &quot;undo&quot; to revert or &quot;clear filter&quot; to view the full catalog.
                    </div>
                    <div
                      style={{
                        alignSelf: "flex-start",
                        backgroundColor: "#18181B",
                        border: "1px solid rgba(255,255,255,0.16)",
                        borderRadius: 7,
                        padding: "5px 11px",
                        fontSize: 11.5,
                        color: "#F4F4F5",
                        fontWeight: 600,
                      }}
                    >
                      ▽ Isolate in table (11 SKUs)
                    </div>
                  </div>
                </div>
              )}

              {/* ---------------- TURN 3 ---------------- */}
              {t3Sent && (
                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <div
                    style={{
                      backgroundColor: "#FFFFFF",
                      color: "#09090B",
                      fontSize: 13,
                      fontWeight: 500,
                      padding: "10px 15px",
                      borderRadius: "14px 14px 4px 14px",
                      maxWidth: "88%",
                    }}
                  >
                    {P3}
                  </div>
                </div>
              )}

              {t3Done && (
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontSize: 15, fontWeight: 900, color: "#FFFFFF" }}>A</span>
                    <span style={{ fontSize: 12.5, fontWeight: 700, color: "#FFFFFF" }}>Alysa</span>
                    <span style={{ fontFamily: FONT_MONO, fontSize: 11, color: "#52525B" }}>12:55</span>
                  </div>
                  <div
                    style={{
                      backgroundColor: "#0D0D10",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: 12,
                      padding: "13px 15px",
                      display: "flex",
                      flexDirection: "column",
                      gap: 10,
                      fontSize: 12.5,
                      lineHeight: 1.52,
                      color: "#D4D4D8",
                    }}
                  >
                    <div
                      style={{
                        alignSelf: "flex-start",
                        fontFamily: FONT_MONO,
                        fontSize: 10.5,
                        color: "#A1A1AA",
                        backgroundColor: "#141418",
                        border: "1px solid rgba(255,255,255,0.1)",
                        padding: "3px 8px",
                        borderRadius: 5,
                      }}
                    >
                      advanced_filter · 35 hits (0.25ms)
                    </div>
                    <div>
                      Isolated <strong style={{ color: "#FFFFFF" }}>35 products</strong> in the matrix (List Price:{" "}
                      <strong style={{ color: "#FFFFFF" }}>$602.00 to $4,811.00</strong> · avg{" "}
                      <strong style={{ color: "#FFFFFF" }}>$956.40</strong> · Collections: STL (10), 5-Star Base (2), Elevate Stool (2), Medical Treatment Bench (1)).
                    </div>
                    <div style={{ color: "#A1A1AA", fontSize: 12 }}>
                      To adjust these products, say e.g. &quot;increase all filtered by 5%&quot; or &quot;raise List Price 5%&quot;, and your filter will stay open.
                    </div>
                    <div
                      style={{
                        alignSelf: "flex-start",
                        backgroundColor: "#18181B",
                        border: "1px solid rgba(255,255,255,0.16)",
                        borderRadius: 7,
                        padding: "5px 11px",
                        fontSize: 11.5,
                        color: "#F4F4F5",
                        fontWeight: 600,
                      }}
                    >
                      ▽ Isolate in table (35 SKUs)
                    </div>
                  </div>
                </div>
              )}

              {/* ---------------- TURN 4 ---------------- */}
              {t4Sent && (
                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <div
                    style={{
                      backgroundColor: "#FFFFFF",
                      color: "#09090B",
                      fontSize: 13,
                      fontWeight: 500,
                      padding: "10px 15px",
                      borderRadius: "14px 14px 4px 14px",
                      maxWidth: "88%",
                    }}
                  >
                    {P4}
                  </div>
                </div>
              )}

              {t4Done && (
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontSize: 15, fontWeight: 900, color: "#FFFFFF" }}>A</span>
                    <span style={{ fontSize: 12.5, fontWeight: 700, color: "#FFFFFF" }}>Alysa</span>
                    <span style={{ fontFamily: FONT_MONO, fontSize: 11, color: "#52525B" }}>12:55</span>
                  </div>
                  <div
                    style={{
                      backgroundColor: "#0D0D10",
                      border: "1px solid rgba(255,255,255,0.12)",
                      borderRadius: 12,
                      padding: "13px 15px",
                      display: "flex",
                      flexDirection: "column",
                      gap: 9,
                      fontSize: 12,
                      lineHeight: 1.5,
                      color: "#D4D4D8",
                    }}
                  >
                    <div
                      style={{
                        alignSelf: "flex-start",
                        fontFamily: FONT_MONO,
                        fontSize: 10.5,
                        color: "#A1A1AA",
                        backgroundColor: "#141418",
                        border: "1px solid rgba(255,255,255,0.1)",
                        padding: "3px 8px",
                        borderRadius: 5,
                      }}
                    >
                      code_mode_execute_plan · 35 hits (655.36ms)
                    </div>
                    <div>
                      Adjustment applied in <span style={{ fontFamily: FONT_MONO }}>csv_edit_raw</span>:{" "}
                      <strong style={{ color: "#FFFFFF" }}>+$3.00 on List Price</strong> across 35 filtered products.
                    </div>
                    <div
                      style={{
                        fontFamily: FONT_MONO,
                        fontSize: 11,
                        lineHeight: 1.55,
                        color: "#E4E4E7",
                        backgroundColor: "#09090B",
                        border: "1px solid rgba(255,255,255,0.08)",
                        borderRadius: 8,
                        padding: "8px 10px",
                      }}
                    >
                      <div style={{ color: "#71717A", marginBottom: 3 }}>Verified sample:</div>
                      <div>CHR21-5 [List Price]: $622.08 → $625.08 (+$3.00)</div>
                      <div>CHR31-5F [List Price]: $729.00 → $732.00 (+$3.00)</div>
                      <div>FAB-7230M [List Price]: $4,811.00 → $4,814.00 (+$3.00)</div>
                      <div>PNS-PT-SBHA [List Price]: $1,412.00 → $1,415.00 (+$3.00)</div>
                      <div>PNS-PT-SCHA [List Price]: $998.00 → $1,001.00 (+$3.00)</div>
                    </div>
                    <div style={{ color: "#A1A1AA", fontSize: 11.5 }}>
                      Your active filter stayed open on screen with all changes synced. Type &quot;undo&quot; to revert or &quot;clear filter&quot; to view the full catalog.
                    </div>
                    <div
                      style={{
                        alignSelf: "flex-start",
                        backgroundColor: "#18181B",
                        border: "1px solid rgba(255,255,255,0.16)",
                        borderRadius: 7,
                        padding: "5px 11px",
                        fontSize: 11.5,
                        color: "#F4F4F5",
                        fontWeight: 600,
                      }}
                    >
                      ▽ Isolate in table (35 SKUs)
                    </div>
                  </div>
                </div>
              )}

              {/* Live MCP Execution Status */}
              {isLoading && (
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    fontFamily: FONT_MONO,
                    fontSize: 11.5,
                    color: "#A1A1AA",
                    padding: "4px 4px",
                  }}
                >
                  <span style={{ display: "inline-block", transform: `rotate(${spinDeg}deg)` }}>↻</span>
                  <span>Executing MCP + RAG on csv_edit_raw in backend...</span>
                </div>
              )}
            </div>
          </div>

          {/* Bottom Right Input Box */}
          <div style={{ display: "flex", flexDirection: "column", gap: 8, paddingTop: 10, flexShrink: 0 }}>
            <div
              style={{
                height: 98,
                backgroundColor: "#0D0D10",
                border: isTyping
                  ? "1px solid rgba(255,255,255,0.34)"
                  : "1px solid rgba(255,255,255,0.14)",
                borderRadius: 14,
                padding: "13px 15px 11px",
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 9, fontSize: 13, color: isTyping ? "#FFFFFF" : "#52525B" }}>
                <SparklesIcon color={isTyping ? "#FFFFFF" : "#A1A1AA"} size={15} />
                <span>
                  {isTyping ? inputText : "Type / to view tools, or query in csv_edit_raw..."}
                  {isTyping && (
                    <span
                      style={{
                        display: "inline-block",
                        width: 1.5,
                        height: 14,
                        backgroundColor: "#FFFFFF",
                        marginLeft: 2,
                        verticalAlign: "middle",
                        opacity: Math.floor(f / 6) % 2 === 0 ? 1 : 0,
                      }}
                    />
                  )}
                </span>
              </div>

              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#71717A" strokeWidth="1.7">
                    <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />
                  </svg>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#71717A" strokeWidth="1.7">
                    <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
                    <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                  </svg>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#71717A" strokeWidth="1.7">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                  </svg>
                </div>
                <div
                  style={{
                    height: 28,
                    padding: "0 13px",
                    borderRadius: 8,
                    backgroundColor: isTyping ? "#FFFFFF" : "rgba(255,255,255,0.1)",
                    color: isTyping ? "#09090B" : "#71717A",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    fontSize: 12,
                    fontWeight: 600,
                  }}
                >
                  <span>Send</span>
                  <span>▷</span>
                </div>
              </div>
            </div>

            <div style={{ textAlign: "center", fontSize: 10.5, color: "#52525B" }}>
              © 2026 GLYNNE S.A.S. All rights reserved.
            </div>
          </div>
        </div>
      </div>
      </div>
    </AbsoluteFill>
  );
};
