import React from "react";

/**
 * Exact Doks.ai "D" loop mark used in the brand header and chat widget headers.
 */
export const DoksLogoMark: React.FC<{
  size?: number;
  color?: string;
  strokeWidth?: number;
}> = ({ size = 32, color = "#111111", strokeWidth = 2.6 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M9 9.5C9 7.5 11 6.5 13.5 6.5C18.5 6.5 23.5 10.2 23.5 15.8C23.5 21.2 19 25 13.5 25C9.5 25 7.5 22.8 7.5 19.5C7.5 16.5 10 14.5 13.5 14.5C16.5 14.5 19 16.5 19 19"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M7.5 12L17.5 22"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
    />
  </svg>
);

/**
 * 3D-faceted monochrome obsidian-silver 4-pointed curved sparkle star.
 * Supports 3D rotation via CSS transform for authentic tumbling & spinning.
 */
export const Sparkle3D: React.FC<{
  size?: number;
  rotateY?: number;
  rotateX?: number;
  rotateZ?: number;
  glowOpacity?: number;
  idSuffix?: string;
  style?: React.CSSProperties;
}> = ({
  size = 110,
  rotateY = 0,
  rotateX = 0,
  rotateZ = 0,
  glowOpacity = 0.2,
  idSuffix = "main",
  style,
}) => {
  const gradMain = `sparkle-main-${idSuffix}`;
  const gradFacetTL = `sparkle-tl-${idSuffix}`;
  const gradFacetBR = `sparkle-br-${idSuffix}`;
  const gradSpec = `sparkle-spec-${idSuffix}`;

  return (
    <div
      style={{
        width: size,
        height: size,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        perspective: 600,
        transformStyle: "preserve-3d",
        filter: `drop-shadow(0 ${Math.round(size * 0.08)}px ${Math.round(size * 0.18)}px rgba(17, 17, 17, ${glowOpacity}))`,
        ...style,
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg)`,
          transformStyle: "preserve-3d",
        }}
      >
        <defs>
          <linearGradient id={gradMain} x1="15" y1="10" x2="105" y2="110" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#52525B" />
            <stop offset="35%" stopColor="#27272A" />
            <stop offset="70%" stopColor="#111111" />
            <stop offset="100%" stopColor="#09090B" />
          </linearGradient>
          <linearGradient id={gradFacetTL} x1="20" y1="20" x2="65" y2="65" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F4F4F5" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#A1A1AA" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#3F3F46" stopOpacity="0.15" />
          </linearGradient>
          <linearGradient id={gradFacetBR} x1="60" y1="60" x2="110" y2="110" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#18181B" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#52525B" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#D4D4D8" stopOpacity="0.85" />
          </linearGradient>
          <linearGradient id={gradSpec} x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
            <stop offset="45%" stopColor="#A1A1AA" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#18181B" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        {/* Extruded 3D thickness rim */}
        <path
          d="M62 8 C65 43 77 55 112 60 C77 65 65 77 62 112 C57 77 45 65 10 60 C45 55 57 43 62 8 Z"
          fill="#27272A"
          transform="translate(3, 3)"
          opacity="0.65"
        />

        {/* Base 4-pointed curved diamond */}
        <path
          d="M60 6 C64 42 78 56 114 60 C78 64 64 78 60 114 C56 78 42 64 6 60 C42 56 56 42 60 6 Z"
          fill={`url(#${gradMain})`}
        />

        {/* Top-left glossy facet */}
        <path
          d="M60 6 C56 42 42 56 6 60 L60 60 Z"
          fill={`url(#${gradFacetTL})`}
        />

        {/* Top-right dark bevel facet */}
        <path
          d="M60 6 C64 42 78 56 114 60 L60 60 Z"
          fill="#18181B"
          opacity="0.5"
        />

        {/* Bottom-right specular facet */}
        <path
          d="M114 60 C78 64 64 78 60 114 L60 60 Z"
          fill={`url(#${gradFacetBR})`}
        />

        {/* Bottom-left deep charcoal facet */}
        <path
          d="M6 60 C42 64 56 78 60 114 L60 60 Z"
          fill="#09090B"
          opacity="0.65"
        />

        {/* Crisp center bevel ridges */}
        <path
          d="M60 6 L60 114 M6 60 L114 60"
          stroke="rgba(255, 255, 255, 0.35)"
          strokeWidth="1.2"
        />
        <path
          d="M60 6 C64 42 78 56 114 60 C78 64 64 78 60 114 C56 78 42 64 6 60 C42 56 56 42 60 6 Z"
          stroke={`url(#${gradSpec})`}
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
};

/** Small 2-star Ask AI sparkle icon */
export const AskAiSparkleIcon: React.FC<{
  size?: number;
  color?: string;
}> = ({ size = 22, color = "#111111" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M10 3C10.5 7.5 12.5 9.5 17 10C12.5 10.5 10.5 12.5 10 17C9.5 12.5 7.5 10.5 3 10C7.5 9.5 9.5 7.5 10 3Z"
      fill={color}
    />
    <path
      d="M18.5 2C18.7 4 19.5 4.8 21.5 5C19.5 5.2 18.7 6 18.5 8C18.3 6 17.5 5.2 15.5 5C17.5 4.8 18.3 4 18.5 2Z"
      fill={color}
    />
    <path
      d="M18.5 15C18.7 16.5 19.3 17.1 20.8 17.3C19.3 17.5 18.7 18.1 18.5 19.6C18.3 18.1 17.7 17.5 16.2 17.3C17.7 17.1 18.3 16.5 18.5 15Z"
      fill={color}
    />
  </svg>
);

export const SearchMagnifierIcon: React.FC<{
  size?: number;
  color?: string;
}> = ({ size = 26, color = "#111111" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx="11" cy="11" r="7" stroke={color} strokeWidth="2.1" />
    <path
      d="M16.2 16.2L20.5 20.5"
      stroke={color}
      strokeWidth="2.1"
      strokeLinecap="round"
    />
  </svg>
);

export const RefreshArrowsIcon: React.FC<{
  size?: number;
  color?: string;
}> = ({ size = 20, color = "#9CA3AF" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M4 10C4.8 6.5 8 4 12 4C15.1 4 17.8 5.6 19.2 8"
      stroke={color}
      strokeWidth="1.9"
      strokeLinecap="round"
    />
    <path
      d="M16 8H19.6V4.4"
      stroke={color}
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M20 14C19.2 17.5 16 20 12 20C8.9 20 6.2 18.4 4.8 16"
      stroke={color}
      strokeWidth="1.9"
      strokeLinecap="round"
    />
    <path
      d="M8 16H4.4V19.6"
      stroke={color}
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const HeadsetIcon: React.FC<{
  size?: number;
  color?: string;
}> = ({ size = 22, color = "#063B27" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M4 13V12C4 7.58 7.58 4 12 4C16.42 4 20 7.58 20 12V13"
      stroke={color}
      strokeWidth="1.9"
      strokeLinecap="round"
    />
    <rect x="3" y="12" width="4" height="6" rx="1.5" stroke={color} strokeWidth="1.9" />
    <rect x="17" y="12" width="4" height="6" rx="1.5" stroke={color} strokeWidth="1.9" />
    <path
      d="M17 18C17 19.8 15.2 21 12.5 21H11"
      stroke={color}
      strokeWidth="1.9"
      strokeLinecap="round"
    />
  </svg>
);

export const UserOutlineIcon: React.FC<{
  size?: number;
  color?: string;
}> = ({ size = 20, color = "#9CA3AF" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="8.5" r="3.5" stroke={color} strokeWidth="1.7" />
    <path
      d="M5.5 19.5C6.5 16.2 9 14.5 12 14.5C15 14.5 17.5 16.2 18.5 19.5"
      stroke={color}
      strokeWidth="1.7"
      strokeLinecap="round"
    />
  </svg>
);

/* ── Data Source Icons for Beat 5 ("Easily bring your data") ────────────────── */

export const GitHubSourceIcon: React.FC<{ size?: number }> = ({ size = 46 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M24 6C14.06 6 6 14.06 6 24C6 31.96 11.16 38.7 18.31 41.08C19.21 41.24 19.54 40.69 19.54 40.22C19.54 39.79 19.52 38.38 19.52 36.88C15 37.71 13.83 35.77 13.47 34.76C13.27 34.24 12.39 32.64 11.62 32.21C10.99 31.87 10.09 31.04 11.6 31.02C13.02 31 14.03 32.33 14.37 32.87C15.99 35.6 18.58 34.83 19.62 34.36C19.78 33.19 20.25 32.4 20.77 31.95C16.77 31.5 12.59 29.95 12.59 23.08C12.59 21.13 13.29 19.51 14.44 18.25C14.26 17.8 13.63 15.96 14.62 13.49C14.62 13.49 16.13 13.01 19.57 15.33C21.01 14.93 22.54 14.73 24.07 14.73C25.6 14.73 27.13 14.93 28.57 15.33C32.01 12.99 33.52 13.49 33.52 13.49C34.51 15.96 33.88 17.8 33.7 18.25C34.85 19.51 35.55 21.11 35.55 23.08C35.55 29.97 31.35 31.5 27.35 31.95C28 32.51 28.57 33.59 28.57 35.28C28.57 37.69 28.55 39.62 28.55 40.22C28.55 40.69 28.88 41.26 29.78 41.08C36.84 38.7 42 31.94 42 24C42 14.06 33.94 6 24 6Z"
      fill="#FFFFFF"
    />
  </svg>
);

export const DocusaurusSourceIcon: React.FC<{ size?: number }> = ({ size = 46 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <path
      d="M12 36V19C12 12.9 16.9 8 23 8H28C32.4 8 36 11.6 36 16V19H27V23H34V27H28V36H12Z"
      fill="#3ECC5F"
    />
    <rect x="26" y="18" width="11" height="14" rx="2" fill="#FDE047" />
    <path d="M29 22H34M29 25H34M29 28H33" stroke="#1F2937" strokeWidth="1.6" strokeLinecap="round" />
    <circle cx="18.5" cy="14.5" r="1.5" fill="#111827" />
    <path d="M27 14H35" stroke="#111827" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

export const MintlifySourceIcon: React.FC<{ size?: number }> = ({ size = 46 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <path
      d="M11 35C11 22 20 12 35 12C35 27 25 35 11 35Z"
      fill="#0D9488"
    />
    <path
      d="M17 31C17 21 24 14 35 14C35 25 28 31 17 31Z"
      fill="#34D399"
    />
    <circle cx="22" cy="28" r="5" fill="#064E3B" />
    <path d="M12 36L20 28" stroke="#6EE7B7" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

export const LayersBlueSourceIcon: React.FC<{ size?: number }> = ({ size = 46 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <path d="M24 11L40 19L24 27L8 19L24 11Z" fill="#3B82F6" />
    <path d="M8 25L24 33L40 25" stroke="#60A5FA" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M8 31L24 39L40 31" stroke="#3B82F6" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="12" cy="27" r="2.5" fill="#60A5FA" />
    <circle cx="36" cy="27" r="2.5" fill="#60A5FA" />
  </svg>
);

export const BookBlueSourceIcon: React.FC<{ size?: number }> = ({ size = 46 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <path
      d="M9 13C9 11.9 9.9 11 11 11H21C22.7 11 24 12.3 24 14V36C24 34.9 23.1 34 22 34H11C9.9 34 9 33.1 9 32V13Z"
      fill="#1D4ED8"
    />
    <path
      d="M39 13C39 11.9 38.1 11 37 11H27C25.3 11 24 12.3 24 14V36C24 34.9 24.9 34 26 34H37C38.1 34 39 33.1 39 32V13Z"
      fill="#2563EB"
    />
    <path d="M13 18H20M13 23H20M13 28H18" stroke="#93C5FD" strokeWidth="2" strokeLinecap="round" />
    <path d="M28 18H35M28 23H35M28 28H33" stroke="#93C5FD" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const ZendeskSourceIcon: React.FC<{ size?: number }> = ({ size = 46 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <path d="M22 14V27L11 14H22Z" fill="#9CA3AF" />
    <path d="M22 34H11C11 29.6 14.6 26 19 26C20.1 26 21.1 26.2 22 26.7V34Z" fill="#9CA3AF" />
    <path d="M26 34V21L37 34H26Z" fill="#9CA3AF" />
    <path d="M26 14H37C37 18.4 33.4 22 29 22C27.9 22 26.9 21.8 26 21.3V14Z" fill="#9CA3AF" />
  </svg>
);

export const XmlSourceIcon: React.FC<{ size?: number }> = ({ size = 46 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <path
      d="M13 8H28L36 16V38C36 39.1 35.1 40 34 40H13C11.9 40 11 39.1 11 38V10C11 8.9 11.9 8 13 8Z"
      fill="#9CA3AF"
    />
    <path d="M28 8V16H36" fill="#6B7280" />
    <text
      x="23.5"
      y="30"
      textAnchor="middle"
      fill="#111827"
      fontSize="10.5"
      fontWeight="800"
      fontFamily="system-ui, sans-serif"
    >
      XML
    </text>
  </svg>
);

export const WordPressSourceIcon: React.FC<{ size?: number }> = ({ size = 46 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <circle cx="24" cy="24" r="15" stroke="#6B7280" strokeWidth="2.2" />
    <path
      d="M13.5 18.5L19.5 34L23.8 22.5L28 34L34 18.5"
      stroke="#6B7280"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const AaSourceIcon: React.FC<{ size?: number }> = ({ size = 46 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <text
      x="24"
      y="31"
      textAnchor="middle"
      fill="#6B7280"
      fontSize="20"
      fontWeight="600"
      fontFamily="system-ui, sans-serif"
    >
      Aa
    </text>
  </svg>
);

export const GlobeSourceIcon: React.FC<{ size?: number }> = ({ size = 46 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <circle cx="24" cy="24" r="14" stroke="#6B7280" strokeWidth="2" />
    <ellipse cx="24" cy="24" rx="6.5" ry="14" stroke="#6B7280" strokeWidth="1.8" />
    <path d="M10.5 24H37.5M12.5 17H35.5M12.5 31H35.5" stroke="#6B7280" strokeWidth="1.6" />
  </svg>
);
