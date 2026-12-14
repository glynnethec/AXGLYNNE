import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import Topography from "../../effects/Topography";

const BASE = 540;
const easeInOut = Easing.bezier(0.45, 0, 0.2, 1);
const FONT_SANS = '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", system-ui, sans-serif';
const FONT_MONO = '"SFMono-Regular", ui-monospace, Menlo, Monaco, Consolas, monospace';

const PAGE_COUNT = 8;
const PAGE_WIDTH = 740;
const PAGE_HEIGHT = Math.round(PAGE_WIDTH * (1683 / 1190)); // 1046px exact A4 ratio
const PAGE_GAP = 28;
const PAGE_STRIDE = PAGE_HEIGHT + PAGE_GAP; // 1074px

const PAGES = Array.from({ length: PAGE_COUNT }, (_, i) => ({
  num: i + 1,
  src: staticFile(`audit-report-pages/page-${i + 1}.png`),
}));

export const AlysaMacPdfReviewScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const safeDuration = Math.max(120, durationInFrames);
  const f = (frame / safeDuration) * BASE;

  const sceneOpacity = interpolate(f, [0, 14, BASE - 18, BASE], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const windowSpring = spring({
    frame: f,
    fps,
    config: { damping: 22, stiffness: 145 },
  });

  // Total scrollable distance to land cleanly on Page 8 (centering the QR code & certification block)
  // Viewport height inside Preview = 980 - 52 = 928px.
  // Page 1 top = 28px. Page N top = 28 + (N-1)*PAGE_STRIDE.
  const maxScrollY = 7 * PAGE_STRIDE - 20;

  // Smooth macOS trackpad scroll choreography across all 8 real pages:
  // 0..42:    Page 1 (SERVEX Cover)
  // 42..126:  Page 2 (Executive Audit Summary)
  // 126..206: Page 3 (Consolidated Impact + Section 01 & 02 100% Safe Catalog)
  // 206..292: Page 4 (Section 04 Final XML Injection & Certification)
  // 292..424: Pages 5 -> 6 -> 7 (Complete 108 Cell-by-Cell Discrepancy Log)
  // 424..540: Page 8 (Official SERVEX QR Code + SHA-256 Fingerprint)
  const scrollY = interpolate(
    f,
    [0, 38, 86, 126, 174, 208, 256, 294, 428, 466, BASE],
    [
      0,
      0,
      1 * PAGE_STRIDE - 18,
      1 * PAGE_STRIDE + 80,
      2 * PAGE_STRIDE - 18,
      2 * PAGE_STRIDE + 75,
      3 * PAGE_STRIDE - 18,
      3 * PAGE_STRIDE + 60,
      6 * PAGE_STRIDE + 180,
      maxScrollY,
      maxScrollY,
    ],
    { easing: easeInOut, extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Active page number (1..8) dynamically synced with scroll position
  const activePage = Math.min(
    PAGE_COUNT,
    Math.max(1, Math.floor((scrollY + 380) / PAGE_STRIDE) + 1)
  );

  // Thumbnail sidebar scroll so pages 6-8 stay cleanly visible
  const thumbScrollY = interpolate(scrollY, [0, maxScrollY], [0, 320], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // macOS overlay scrollbar thumb position
  const scrollThumbTop = interpolate(scrollY, [0, maxScrollY], [8, 76], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0B0C10",
        fontFamily: FONT_SANS,
        color: "#F4F4F5",
        opacity: sceneOpacity,
        overflow: "hidden",
      }}
    >
      {/* Subtle dark macOS desktop wallpaper */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 90% 80% at 50% 35%, #191B22 0%, #0D0E13 65%, #070709 100%)",
        }}
      />
      <div style={{ position: "absolute", inset: 0, opacity: 0.25, pointerEvents: "none" }}>
        <Topography
          lightMode={false}
          color="#63666E"
          lineCount={16}
          lineWidth={0.85}
          elevation={0.8}
          foreground={0.25}
          tilt={74}
          speed={0.05}
          direction="right"
          glow={0}
          depthOfField={0}
          fog={0.35}
          mouseInteraction={false}
          intro={false}
          scale={0.68}
          opacity={0.4}
          markers="none"
          style={{ width: "100%", height: "100%" }}
        />
      </div>

      {/* 1. AUTHENTIC macOS MENU BAR */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 30,
          backgroundColor: "rgba(22, 23, 28, 0.86)",
          backdropFilter: "blur(18px)",
          borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
          padding: "0 18px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontSize: 13,
          color: "#F4F4F5",
          zIndex: 40,
          boxSizing: "border-box",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          {/* Apple logo glyph */}
          <svg width="13" height="15" viewBox="0 0 14 17" fill="#FFFFFF">
            <path d="M11.6 9.1c0-1.9 1.5-2.8 1.6-2.9-.9-1.3-2.2-1.4-2.7-1.5-1.1-.1-2.2.7-2.8.7-.6 0-1.5-.7-2.4-.6-1.2 0-2.4.7-3 1.8-1.3 2.2-.3 5.5.9 7.3.6.9 1.3 1.9 2.3 1.8.9 0 1.3-.6 2.4-.6s1.4.6 2.4.6c1 0 1.6-.9 2.2-1.8.7-1 1-2 1-2.1 0 0-1.9-.7-1.9-2.7zM9.6 3.5c.5-.6.9-1.5.8-2.3-.7 0-1.6.5-2.1 1.1-.5.5-.9 1.4-.8 2.2.8.1 1.6-.4 2.1-1z" />
          </svg>
          <span style={{ fontWeight: 700 }}>Preview</span>
          <span style={{ color: "#D4D4D8" }}>File</span>
          <span style={{ color: "#D4D4D8" }}>Edit</span>
          <span style={{ color: "#D4D4D8" }}>View</span>
          <span style={{ color: "#D4D4D8" }}>Go</span>
          <span style={{ color: "#D4D4D8" }}>Tools</span>
          <span style={{ color: "#D4D4D8" }}>Window</span>
          <span style={{ color: "#D4D4D8" }}>Help</span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 12.5, color: "#E4E4E7" }}>
          <span>100%</span>
          <svg width="16" height="12" viewBox="0 0 24 14" fill="none" stroke="#E4E4E7" strokeWidth="1.6">
            <rect x="1" y="2" width="19" height="10" rx="2.5" />
            <rect x="3" y="4" width="15" height="6" rx="1" fill="#E4E4E7" />
            <line x1="22" y1="5" x2="22" y2="9" strokeLinecap="round" />
          </svg>
          <span>Tue Dec 8  1:57 PM</span>
        </div>
      </div>

      {/* 2. AUTHENTIC macOS PREVIEW WINDOW */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: 52,
          width: 1580,
          height: 992,
          transform: `translateX(-50%) scale(${interpolate(windowSpring, [0, 1], [0.96, 1])})`,
          backgroundColor: "#1E1F23",
          borderRadius: 14,
          border: "1px solid rgba(255, 255, 255, 0.16)",
          boxShadow: "0 42px 120px rgba(0, 0, 0, 0.85), 0 0 0 0.5px rgba(255,255,255,0.08)",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          zIndex: 20,
        }}
      >
        {/* Window Title Bar & Toolbar */}
        <div
          style={{
            height: 52,
            backgroundColor: "#28292E",
            borderBottom: "1px solid rgba(0, 0, 0, 0.45)",
            padding: "0 18px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexShrink: 0,
            boxSizing: "border-box",
          }}
        >
          {/* Left: Traffic lights + Sidebar toggle + Filename & Live Page Counter */}
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#FF5F57", display: "inline-block" }} />
              <span style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#FEBC2E", display: "inline-block" }} />
              <span style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#28C840", display: "inline-block" }} />
            </div>

            <div
              style={{
                width: 28,
                height: 24,
                borderRadius: 5,
                backgroundColor: "rgba(255,255,255,0.08)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#D4D4D8" strokeWidth="1.7">
                <rect x="3" y="4" width="18" height="16" rx="2" />
                <line x1="9" y1="4" x2="9" y2="20" />
              </svg>
            </div>

            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: 13.5, fontWeight: 600, color: "#FFFFFF", lineHeight: 1.2 }}>
                SERVEX_Audit_Report_WBS.pdf
              </span>
              <span style={{ fontSize: 11, color: "#9CA3AF", lineHeight: 1.2 }}>
                Page {activePage} of {PAGE_COUNT}
              </span>
            </div>
          </div>

          {/* Center-Right: Authentic Preview Controls + Search */}
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                backgroundColor: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 6,
                overflow: "hidden",
                fontSize: 13,
                color: "#D4D4D8",
              }}
            >
              <span style={{ padding: "4px 10px", borderRight: "1px solid rgba(255,255,255,0.08)" }}>−</span>
              <span style={{ padding: "4px 10px", fontFamily: FONT_MONO, fontSize: 11.5 }}>100%</span>
              <span style={{ padding: "4px 10px", borderLeft: "1px solid rgba(255,255,255,0.08)" }}>+</span>
            </div>

            <div
              style={{
                width: 28,
                height: 26,
                borderRadius: 6,
                backgroundColor: "rgba(255,255,255,0.06)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#D4D4D8",
                fontSize: 13,
              }}
            >
              ✎
            </div>

            <div
              style={{
                width: 28,
                height: 26,
                borderRadius: 6,
                backgroundColor: "rgba(255,255,255,0.06)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#D4D4D8",
                fontSize: 13,
              }}
            >
              ↑
            </div>

            <div
              style={{
                width: 190,
                height: 28,
                borderRadius: 7,
                backgroundColor: "rgba(0, 0, 0, 0.28)",
                border: "1px solid rgba(255,255,255,0.1)",
                padding: "0 10px",
                display: "flex",
                alignItems: "center",
                gap: 7,
                fontSize: 12,
                color: "#71717A",
              }}
            >
              <span>Q</span>
              <span>Search</span>
            </div>
          </div>
        </div>

        {/* Body Split: Left Thumbnail Sidebar + Right Scrollable PDF Mat */}
        <div style={{ flex: 1, display: "grid", gridTemplateColumns: "212px 1fr", minHeight: 0 }}>
          {/* LEFT THUMBNAIL SIDEBAR */}
          <div
            style={{
              backgroundColor: "#1D1E22",
              borderRight: "1px solid rgba(0, 0, 0, 0.45)",
              overflow: "hidden",
              position: "relative",
              padding: "16px 0",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 16,
                transform: `translateY(${-thumbScrollY}px)`,
              }}
            >
              {PAGES.map((p) => {
                const isSelected = p.num === activePage;
                return (
                  <div
                    key={p.num}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 6,
                    }}
                  >
                    <div
                      style={{
                        width: 108,
                        height: 152,
                        borderRadius: 4,
                        overflow: "hidden",
                        backgroundColor: "#FFFFFF",
                        border: isSelected
                          ? "3px solid #0A84FF"
                          : "1px solid rgba(255,255,255,0.15)",
                        boxShadow: isSelected
                          ? "0 0 0 2px rgba(10, 132, 255, 0.35), 0 6px 16px rgba(0,0,0,0.45)"
                          : "0 4px 12px rgba(0,0,0,0.35)",
                      }}
                    >
                      <Img
                        src={p.src}
                        style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                      />
                    </div>
                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: isSelected ? 700 : 500,
                        color: isSelected ? "#FFFFFF" : "#9CA3AF",
                        backgroundColor: isSelected ? "#0A84FF" : "transparent",
                        padding: isSelected ? "1px 8px" : "1px 4px",
                        borderRadius: 999,
                      }}
                    >
                      {p.num}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* MAIN PDF VIEWER CANVAS */}
          <div
            style={{
              backgroundColor: "#2B2C31",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: PAGE_GAP,
                paddingTop: 28,
                paddingBottom: 60,
                transform: `translateY(${-scrollY}px)`,
              }}
            >
              {PAGES.map((p) => (
                <div
                  key={p.num}
                  style={{
                    width: PAGE_WIDTH,
                    height: PAGE_HEIGHT,
                    backgroundColor: "#FFFFFF",
                    boxShadow: "0 14px 40px rgba(0, 0, 0, 0.48)",
                    borderRadius: 2,
                    overflow: "hidden",
                    flexShrink: 0,
                  }}
                >
                  <Img
                    src={p.src}
                    style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }}
                  />
                </div>
              ))}
            </div>

            {/* Authentic macOS Overlay Scrollbar */}
            <div
              style={{
                position: "absolute",
                right: 6,
                top: `${scrollThumbTop}%`,
                width: 7,
                height: 120,
                borderRadius: 999,
                backgroundColor: "rgba(255, 255, 255, 0.34)",
                border: "1px solid rgba(0, 0, 0, 0.25)",
                zIndex: 15,
              }}
            />

            {/* Crisp bottom-right subtle page pill */}
            <div
              style={{
                position: "absolute",
                right: 24,
                bottom: 20,
                backgroundColor: "rgba(20, 21, 26, 0.88)",
                border: "1px solid rgba(255, 255, 255, 0.14)",
                backdropFilter: "blur(10px)",
                borderRadius: 999,
                padding: "6px 14px",
                fontFamily: FONT_MONO,
                fontSize: 11.5,
                color: "#E4E4E7",
                zIndex: 15,
              }}
            >
              Page <strong style={{ color: "#FFFFFF" }}>{activePage}</strong> / {PAGE_COUNT} · SHA-256: F434C92B741007B3
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
