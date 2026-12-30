import React from "react";
import Topography from "../../effects/Topography";

export const LIGHT_BG = "#E5E5E5";
export const SURFACE_BG = "#FFFFFF";
export const MUTED_TEXT = "#737373";
export const BORDER_LIGHT = "#E5E7EB";

/** Stylized editorial portrait of the male model in a red velvet suit with volumetric light */
export const RedSuitPortrait: React.FC<{
  grayscale?: boolean;
  tint?: "red" | "blue" | "gold";
  style?: React.CSSProperties;
}> = ({ grayscale = false, tint = "red", style }) => {
  const bgMap = {
    red: "radial-gradient(circle at 78% 18%, #F8B4A0 0%, #B91C1C 38%, #580A0A 85%, #2D0404 100%)",
    blue: "radial-gradient(circle at 75% 20%, #93C5FD 0%, #1D4ED8 42%, #0F172A 90%)",
    gold: "radial-gradient(circle at 75% 20%, #FDE68A 0%, #B45309 42%, #291804 90%)",
  };

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        overflow: "hidden",
        background: bgMap[tint],
        filter: grayscale ? "grayscale(1) contrast(1.12)" : "none",
        ...style,
      }}
    >
      {/* Diagonal volumetric light beam */}
      <div
        style={{
          position: "absolute",
          top: "-25%",
          right: "-10%",
          width: "75%",
          height: "150%",
          background:
            "linear-gradient(125deg, rgba(255,255,255,0.42) 0%, rgba(255,220,200,0.12) 45%, transparent 72%)",
          transform: "rotate(-18deg)",
          pointerEvents: "none",
        }}
      />
      {/* Subtle atmospheric smoke */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 35% 65%, rgba(255,180,160,0.18) 0%, transparent 52%)",
          pointerEvents: "none",
        }}
      />
      {/* Editorial silhouette */}
      <svg
        viewBox="0 0 400 320"
        preserveAspectRatio="xMidYMax slice"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
        }}
      >
        <defs>
          <linearGradient id={`suit-${tint}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={tint === "red" ? "#7F1D1D" : tint === "blue" ? "#1E3A8A" : "#78350F"} />
            <stop offset="100%" stopColor="#110505" />
          </linearGradient>
          <linearGradient id={`skin-${tint}`} x1="0" y1="0" x2="1" y2="0.4">
            <stop offset="0%" stopColor="#2A140E" />
            <stop offset="65%" stopColor="#6B3726" />
            <stop offset="100%" stopColor="#D99B82" />
          </linearGradient>
        </defs>
        {/* Shoulders & Velvet Jacket */}
        <path
          d="M112 320 L128 195 Q138 168 175 162 L225 162 Q262 168 272 195 L288 320 Z"
          fill={`url(#suit-${tint})`}
        />
        {/* Open chest / skin */}
        <path d="M178 162 L200 255 L222 162 Z" fill={`url(#skin-${tint})`} />
        {/* Jacket lapels */}
        <path d="M178 162 L198 255 L164 215 Z" fill="#450A0A" opacity="0.85" />
        <path d="M222 162 L202 255 L236 215 Z" fill="#991B1B" opacity="0.7" />
        {/* Neck */}
        <rect x="184" y="132" width="32" height="36" rx="8" fill={`url(#skin-${tint})`} />
        {/* Head */}
        <path
          d="M170 92 Q170 62 200 62 Q230 62 230 92 L226 126 Q220 144 200 144 Q180 144 174 126 Z"
          fill={`url(#skin-${tint})`}
        />
        {/* Hair */}
        <path
          d="M168 86 Q166 54 200 50 Q234 54 232 86 Q222 70 200 72 Q178 70 168 86 Z"
          fill="#140C0A"
        />
      </svg>
    </div>
  );
};

/** Stylized dark Samurai portrait for the gallery & final 360x360px frame */
export const SamuraiPortrait: React.FC<{ style?: React.CSSProperties }> = ({ style }) => (
  <div
    style={{
      position: "relative",
      width: "100%",
      height: "100%",
      background: "radial-gradient(circle at 50% 30%, #1F2937 0%, #090D16 75%, #030508 100%)",
      overflow: "hidden",
      ...style,
    }}
  >
    <svg viewBox="0 0 200 200" style={{ width: "100%", height: "100%" }}>
      {/* Armor shoulders */}
      <path d="M25 200 L45 130 L155 130 L175 200 Z" fill="#1E293B" stroke="#7F1D1D" strokeWidth="3" />
      <path d="M40 150 L160 150 M35 170 L165 170" stroke="#991B1B" strokeWidth="4" opacity="0.7" />
      {/* Helmet Kabuto */}
      <path d="M55 95 Q100 45 145 95 L162 122 L38 122 Z" fill="#0F172A" stroke="#475569" strokeWidth="2" />
      {/* Gold Horns / Crest */}
      <path d="M100 68 L74 28 L88 64 Z" fill="#D4AF37" />
      <path d="M100 68 L126 28 L112 64 Z" fill="#D4AF37" />
      <circle cx="100" cy="68" r="6" fill="#FDE047" />
      {/* Mask */}
      <path d="M74 96 Q100 84 126 96 L120 130 Q100 142 80 130 Z" fill="#111827" />
      <path d="M84 106 L94 109 M116 106 L106 109" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  </div>
);

export const GalleryCardArt: React.FC<{ variant: number }> = ({ variant }) => {
  const palettes = [
    "linear-gradient(135deg, #F59E0B 0%, #78350F 100%)", // Market / warm
    "linear-gradient(180deg, #D4D4D8 0%, #27272A 100%)", // Rain B&W
    "linear-gradient(135deg, #EA580C 0%, #431407 100%)", // Tiger
    "linear-gradient(135deg, #22C55E 0%, #14532D 100%)", // Green frog
    "linear-gradient(135deg, #38BDF8 0%, #0F172A 100%)", // Moody ocean
    "linear-gradient(135deg, #A855F7 0%, #3B0764 100%)", // Abstract cosmos
    "linear-gradient(135deg, #EAB308 0%, #3F6212 100%)", // Tennis balls
    "linear-gradient(135deg, #64748B 0%, #0F172A 100%)", // Cloaked figure
  ];
  const bg = palettes[variant % palettes.length];
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: bg,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 35% 30%, rgba(255,255,255,0.28) 0%, transparent 55%)",
        }}
      />
    </div>
  );
};

/** Light-mode topographic mist backdrop shared across all commercial scenes */
export const LightTopographyBackdrop: React.FC = () => {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: LIGHT_BG,
        pointerEvents: "none",
        overflow: "hidden",
      }}
    >
      <Topography
        lightMode
        color="#52525B"
        lineCount={26}
        lineWidth={1.1}
        majorLines
        elevation={1.15}
        scale={1.3}
        speed={0}
        direction="forward"
        morph={0}
        fog={0.55}
        depthOfField={0.35}
        glow={0}
        brightness={1}
        opacity={0.45}
        mouseInteraction={false}
        intro={false}
        style={{ width: "100%", height: "100%" }}
      />
    </div>
  );
};

