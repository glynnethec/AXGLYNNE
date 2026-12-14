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

const BASE = 540;
const easeOut = Easing.bezier(0.22, 1, 0.36, 1);
const easeInOut = Easing.bezier(0.45, 0, 0.2, 1);
const FONT_SANS = 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
const FONT_MONO = '"SFMono-Regular", ui-monospace, Menlo, Monaco, Consolas, monospace';

const MSG_1_USER = "hello";
const MSG_1_ALYSA =
  "Hi! I'm Alysa, the Servex Copilot assistant that works directly with CET catalogs. I don't have an .xml file loaded yet, so if you drag or attach it here I can read its structure and we'll start editing, auditing, and generating the certified XML you need. Would you like to upload the catalog now?";

const MSG_2_USER = "how can you help me?";
const MSG_2_ALYSA =
  "I can read your .xml file, break down all products and surcharges, and work with you in real time to apply price adjustments, add or remove SKUs, and validate any anomalies. Once the changes are ready, I run the comparative audit and generate the certified XML ready for import into CET Designer. Send me the catalog and we can explore it or make your first edit. Want to upload the .xml now?";

const MSG_3_USER = "do you do everything for me?";
const MSG_3_ALYSA =
  "Yes, I handle the entire catalog workflow: I read the .xml you send, destructure it, apply your requested changes (price updates, additions, removals, surcharge edits), run the discrepancy audit, and once approved, inject the changes and generate the certified XML ready for CET Designer. Just provide the file and tell me what updates you need, and I'll execute every step for you. Want to load the .xml to begin?";

/** Exact hollow-outline ALYSA wordmark from the live SERVEX_AI chat landing screen */
const AlysaOutlineWordmark: React.FC<{ width?: number }> = ({ width = 285 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={width}
    height={width * (393 / 982)}
    viewBox="0 0 982 393"
    preserveAspectRatio="xMidYMid meet"
  >
    <g
      transform="translate(0,393) scale(0.1,-0.1)"
      fill="none"
      stroke="rgba(255,255,255,0.72)"
      strokeWidth="22"
      strokeLinejoin="round"
    >
      <path d="M2563 2683 c3 -1250 0 -1190 69 -1331 133 -269 414 -412 816 -412 l82 0 0 214 0 213 -66 7 c-108 11 -189 43 -249 98 -61 55 -90 116 -105 215 -6 41 -10 473 -10 1096 l0 1027 -270 0 -271 0 4 -1127z" />
      <path d="M970 2910 c-353 -37 -649 -264 -784 -604 -80 -200 -87 -496 -17 -713 84 -258 276 -474 523 -587 109 -50 188 -67 333 -73 154 -6 254 9 370 58 85 35 215 127 269 191 l35 41 3 -124 3 -124 243 -3 242 -2 0 955 0 955 -242 -2 -243 -3 -5 -118 -5 -118 -48 55 c-143 167 -391 245 -677 216z m333 -449 c107 -28 152 -54 232 -135 69 -70 103 -126 140 -231 27 -77 26 -249 -2 -340 -97 -310 -446 -461 -740 -319 -126 60 -218 171 -269 324 -29 85 -26 273 4 362 43 124 153 252 265 310 95 48 247 60 370 29z" />
      <path d="M6400 2915 c-8 -2 -49 -9 -90 -15 -273 -45 -474 -206 -525 -421 -19 -81 -19 -204 0 -292 31 -146 121 -253 282 -334 104 -53 140 -64 461 -142 219 -54 300 -89 327 -141 86 -166 -224 -279 -490 -179 -68 25 -161 109 -195 173 -13 25 -28 46 -34 46 -9 0 -434 -168 -445 -176 -2 -2 16 -38 40 -81 52 -93 195 -241 281 -291 148 -87 271 -123 489 -144 338 -32 655 89 798 303 62 92 83 172 83 304 1 168 -38 265 -142 358 -109 98 -239 154 -523 227 -352 90 -417 125 -417 228 0 38 5 50 38 82 53 53 129 74 239 67 136 -8 230 -68 285 -182 12 -25 25 -45 28 -45 12 0 420 168 429 176 17 15 -103 196 -174 263 -151 143 -328 207 -595 216 -74 2 -142 2 -150 0z" />
      <path d="M8330 2895 c-172 -37 -314 -112 -446 -237 -218 -208 -317 -441 -315 -739 2 -283 99 -511 305 -714 188 -184 419 -275 701 -275 217 0 382 63 529 201 l81 77 0 -117 0 -116 255 0 255 0 0 950 0 950 -255 0 -255 0 0 -123 c0 -67 -1 -122 -2 -122 -2 0 -35 33 -75 73 -82 83 -170 137 -286 175 -68 22 -98 25 -252 28 -123 2 -194 -1 -240 -11z m444 -430 c192 -36 351 -189 402 -386 24 -91 22 -236 -5 -319 -57 -181 -205 -323 -377 -363 -75 -18 -193 -21 -264 -7 -75 14 -188 71 -249 126 -64 57 -128 164 -153 252 -26 94 -25 239 3 328 44 143 146 267 273 329 113 56 226 68 370 40z" />
      <path d="M3490 2868 c0 -16 164 -406 205 -488 47 -93 111 -160 194 -204 62 -32 479 -161 489 -151 8 7 -200 622 -230 680 -37 72 -70 110 -123 138 -37 21 -56 22 -287 25 -137 2 -248 2 -248 0z" />
      <path d="M5147 2855 c-47 -16 -81 -47 -113 -101 -20 -33 -369 -1022 -430 -1216 -10 -32 -20 -58 -24 -58 -3 0 -30 53 -58 118 -94 210 -145 259 -342 321 -153 49 -329 96 -335 89 -3 -2 7 -29 21 -59 29 -59 58 -120 222 -469 60 -129 130 -278 155 -330 24 -52 50 -112 57 -134 26 -81 -16 -194 -99 -267 -97 -86 -241 -129 -431 -129 l-110 0 0 -250 0 -250 146 0 c81 0 193 7 251 16 336 49 602 223 741 484 22 41 175 435 340 875 165 440 346 922 402 1070 56 149 105 278 107 288 5 16 -10 17 -228 17 -172 -1 -244 -5 -272 -15z" />
    </g>
  </svg>
);

/** Small muted "A·" avatar icon next to ALYSA replies */
const AlysaAvatar: React.FC = () => (
  <div
    style={{
      width: 28,
      height: 28,
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      color: "#3F3F46",
      fontSize: 18,
      fontWeight: 800,
      letterSpacing: "-0.04em",
      flexShrink: 0,
      marginTop: 2,
      position: "relative",
    }}
  >
    <span>A</span>
    <span
      style={{
        position: "absolute",
        right: 2,
        top: 5,
        width: 4,
        height: 4,
        borderRadius: "50%",
        backgroundColor: "#52525B",
      }}
    />
  </div>
);

/** Minimalist sparkles icon */
const SparklesIcon: React.FC<{ color?: string; size?: number }> = ({
  color = "#A1A1AA",
  size = 18,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z" />
    <path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z" />
  </svg>
);

/** Animated 3-dot loader + "Alysa is analyzing your query in memory..." */
const AlysaThinking: React.FC<{ frame: number }> = ({ frame }) => (
  <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
    <AlysaAvatar />
    <div style={{ display: "flex", flexDirection: "column", gap: 10, paddingTop: 2 }}>
      <span style={{ fontSize: 13.5, color: "#71717A", fontWeight: 400 }}>
        Alysa is analyzing your query in memory...
      </span>
      <div style={{ display: "flex", gap: 6 }}>
        {[0, 1, 2].map((dot) => {
          const pulse = Math.sin((frame * 0.28) - dot * 1.1);
          return (
            <span
              key={dot}
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                backgroundColor: "#E4E4E7",
                opacity: 0.35 + Math.max(0, pulse) * 0.65,
              }}
            />
          );
        })}
      </div>
    </div>
  </div>
);

function streamText(text: string, f: number, start: number, end: number): string {
  if (f <= start) return "";
  const p = interpolate(f, [start, end], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const chars = Math.floor(p * text.length);
  return text.slice(0, chars);
}

export const AlysaChatDemoScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const safeDuration = Math.max(120, durationInFrames);
  const f = (frame / safeDuration) * BASE;

  const sceneOpacity = interpolate(f, [0, 12, BASE - 14, BASE], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Transition from centered empty landing (f < 72) to active chat docked at bottom (f >= 72)
  const chatStarted = f >= 72;
  const dockP = interpolate(f, [70, 88], [0, 1], {
    easing: easeOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Live typing inside the input box before each user send
  let inputText = "";
  if (f >= 36 && f < 72) {
    inputText = streamText(MSG_1_USER, f, 36, 58);
  } else if (f >= 172 && f < 216) {
    inputText = streamText(MSG_2_USER, f, 172, 204);
  } else if (f >= 302 && f < 342) {
    inputText = streamText(MSG_3_USER, f, 302, 332);
  }

  const hasTypedText = inputText.length > 0;
  const showCursorBlink = Math.floor(frame / 12) % 2 === 0;

  // Message states
  const showUser1 = f >= 72;
  const thinking1 = f >= 78 && f < 100;
  const showAlysa1 = f >= 100;
  const alysa1Text = streamText(MSG_1_ALYSA, f, 100, 152);

  const showUser2 = f >= 216;
  const thinking2 = f >= 220 && f < 244;
  const showAlysa2 = f >= 244;
  const alysa2Text = streamText(MSG_2_ALYSA, f, 244, 300);

  const showUser3 = f >= 342;
  const thinking3 = f >= 346 && f < 368;
  const showAlysa3 = f >= 368;
  const alysa3Text = streamText(MSG_3_ALYSA, f, 368, 414);

  // Pull-out Spotlight Modal lifting the final ALYSA message out of the chat (f = 420..540)
  const spotlightP = interpolate(f, [420, 448], [0, 1], {
    easing: easeInOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const spotlightTranslateY = interpolate(spotlightP, [0, 1], [150, 0]);
  const spotlightScale = interpolate(spotlightP, [0, 1], [0.88, 1]);

  // Check if ALYSA is currently generating (Send button turns into subtle loading circle like frame_07)
  const isAnalyzing = thinking1 || thinking2 || thinking3;

  // Input box vertical position: centered (y=510) -> docked near bottom (y=885)
  const inputTop = interpolate(dockP, [0, 1], [500, 872]);
  const inputWidth = interpolate(dockP, [0, 1], [860, 1080]);
  const emptyHeroOpacity = 1 - dockP;

  const msg1Spring = spring({ frame: Math.max(0, f - 72), fps, config: { damping: 20, stiffness: 150 } });
  const msg2Spring = spring({ frame: Math.max(0, f - 216), fps, config: { damping: 20, stiffness: 150 } });
  const msg3Spring = spring({ frame: Math.max(0, f - 342), fps, config: { damping: 20, stiffness: 150 } });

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
      {/* 1. Dark 3D-Tilted Topographic Horizon matching the screen recording */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          opacity: 0.42,
        }}
      >
        <Topography
          lightMode={false}
          color="#63666E"
          lineCount={18}
          lineWidth={0.9}
          elevation={0.85}
          foreground={0.28}
          tilt={72}
          speed={0.08}
          direction="right"
          glow={0}
          depthOfField={0}
          fog={0.35}
          mouseInteraction={false}
          intro={false}
          scale={0.68}
          opacity={0.44}
          markers="none"
          style={{ width: "100%", height: "100%" }}
        />
      </div>

      {/* Top pitch-black sky gradient matching the real UI */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, #060608 0%, rgba(6,6,8,0.92) 28%, rgba(6,6,8,0.38) 62%, rgba(6,6,8,0.65) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* 2. LEFT SLIM SIDEBAR (Exact GLYNNE monogram + nav icons) */}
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
          padding: "20px 0 24px",
          zIndex: 30,
          boxSizing: "border-box",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 28 }}>
          {/* Square GLYNNE monogram badge */}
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

          {/* Sidebar collapse icon */}
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#52525B" strokeWidth="1.6">
            <rect x="3" y="3" width="18" height="18" rx="3" />
            <line x1="9" y1="3" x2="9" y2="21" />
            <polyline points="14 9 17 12 14 15" />
          </svg>

          {/* Nav stack */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 26, marginTop: 14 }}>
            {/* Compose icon */}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#52525B" strokeWidth="1.6">
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
            </svg>
            {/* Active ALYSA Sparkles Icon */}
            <SparklesIcon color="#FFFFFF" size={20} />
            {/* 4-Square Matrix Icon */}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#52525B" strokeWidth="1.6">
              <rect x="3" y="3" width="7" height="7" rx="1" />
              <rect x="14" y="3" width="7" height="7" rx="1" />
              <rect x="3" y="14" width="7" height="7" rx="1" />
              <rect x="14" y="14" width="7" height="7" rx="1" />
            </svg>
          </div>
        </div>

        {/* Bottom sidebar icons (Sun + Logout) */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 24 }}>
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

      {/* 3. MAIN CHAT STAGE (softly blurs & recedes when the final ALYSA reply lifts into the spotlight container) */}
      <div
        style={{
          position: "absolute",
          left: 68,
          right: 0,
          top: 0,
          bottom: 0,
          zIndex: 10,
          transform: `scale(${1 - spotlightP * 0.02})`,
          filter: spotlightP > 0.02 ? `blur(${spotlightP * 7}px)` : "none",
          opacity: 1 - spotlightP * 0.68,
        }}
      >
        {/* INITIAL CENTERED LANDING HEADER (Hollow ALYSA + Subtitle + 4 Quick Action Pills) */}
        {emptyHeroOpacity > 0.01 && (
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: 300,
              transform: `translateX(-50%) translateY(${-dockP * 36}px)`,
              opacity: emptyHeroOpacity,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              pointerEvents: "none",
            }}
          >
            <AlysaOutlineWordmark width={275} />
            <div
              style={{
                marginTop: 18,
                fontFamily: FONT_MONO,
                fontSize: 13.5,
                fontWeight: 500,
                letterSpacing: "0.28em",
                color: "#71717A",
                textTransform: "uppercase",
              }}
            >
              AI AUTONOMOUS LOGIC &amp; YIELD SYSTEM ARCHITECT
            </div>
          </div>
        )}

        {/* 4 Quick-Action Pills below the centered input box */}
        {emptyHeroOpacity > 0.01 && (
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: 650,
              transform: `translateX(-50%) translateY(${dockP * 24}px)`,
              opacity: emptyHeroOpacity,
              display: "flex",
              alignItems: "center",
              gap: 12,
              whiteSpace: "nowrap",
            }}
          >
            {[
              { icon: "⊞", label: "Export Data Client (Live Editor)" },
              { icon: "⊡", label: "Complete Update Flow" },
              { icon: "📊", label: "Audit & XML Injection" },
              { icon: "○", label: "Session Status" },
            ].map((pill) => (
              <div
                key={pill.label}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "10px 16px",
                  borderRadius: 12,
                  backgroundColor: "rgba(18, 18, 22, 0.84)",
                  border: "1px solid rgba(255, 255, 255, 0.12)",
                  fontSize: 13.5,
                  color: "#D4D4D8",
                }}
              >
                <span style={{ fontSize: 13, opacity: 0.7 }}>{pill.icon}</span>
                <span>{pill.label}</span>
              </div>
            ))}
          </div>
        )}

        {/* CONVERSATION MESSAGES THREAD (Exact 3-turn exchange from the video) */}
        {chatStarted && (
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: 38,
              width: 1080,
              transform: "translateX(-50%)",
              display: "flex",
              flexDirection: "column",
              gap: 30,
            }}
          >
            {/* Turn 1: User "hola" */}
            {showUser1 && (
              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  transform: `translateY(${(1 - msg1Spring) * 14}px)`,
                }}
              >
                <div
                  style={{
                    backgroundColor: "#FFFFFF",
                    color: "#111111",
                    padding: "12px 24px",
                    borderRadius: 22,
                    fontSize: 17,
                    fontWeight: 500,
                  }}
                >
                  {MSG_1_USER}
                </div>
              </div>
            )}

            {/* Turn 1: ALYSA Thinking / Reply */}
            {thinking1 && <AlysaThinking frame={frame} />}
            {showAlysa1 && (
              <div style={{ display: "flex", alignItems: "flex-start", gap: 16, maxWidth: 920 }}>
                <AlysaAvatar />
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <span style={{ fontFamily: FONT_MONO, fontSize: 11.5, color: "#52525B" }}>11:17</span>
                  <div style={{ fontSize: 16.5, lineHeight: 1.58, color: "#D4D4D8", fontWeight: 400 }}>
                    {alysa1Text}
                  </div>
                </div>
              </div>
            )}

            {/* Turn 2: User "como me puedes ayudar?" */}
            {showUser2 && (
              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  transform: `translateY(${(1 - msg2Spring) * 14}px)`,
                }}
              >
                <div
                  style={{
                    backgroundColor: "#FFFFFF",
                    color: "#111111",
                    padding: "12px 24px",
                    borderRadius: 22,
                    fontSize: 17,
                    fontWeight: 500,
                  }}
                >
                  {MSG_2_USER}
                </div>
              </div>
            )}

            {/* Turn 2: ALYSA Thinking / Reply */}
            {thinking2 && <AlysaThinking frame={frame} />}
            {showAlysa2 && (
              <div style={{ display: "flex", alignItems: "flex-start", gap: 16, maxWidth: 920 }}>
                <AlysaAvatar />
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <span style={{ fontFamily: FONT_MONO, fontSize: 11.5, color: "#52525B" }}>11:17</span>
                  <div style={{ fontSize: 16.5, lineHeight: 1.58, color: "#D4D4D8", fontWeight: 400 }}>
                    {alysa2Text}
                  </div>
                </div>
              </div>
            )}

            {/* Turn 3: User "tu haces todo por mi?" */}
            {showUser3 && (
              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  transform: `translateY(${(1 - msg3Spring) * 14}px)`,
                }}
              >
                <div
                  style={{
                    backgroundColor: "#FFFFFF",
                    color: "#111111",
                    padding: "12px 24px",
                    borderRadius: 22,
                    fontSize: 17,
                    fontWeight: 500,
                  }}
                >
                  {MSG_3_USER}
                </div>
              </div>
            )}

            {/* Turn 3: ALYSA Thinking / Reply (ghosts out in-place as it detaches into the spotlight container) */}
            {thinking3 && <AlysaThinking frame={frame} />}
            {showAlysa3 && (
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 16,
                  maxWidth: 920,
                  opacity: 1 - spotlightP * 0.9,
                }}
              >
                <AlysaAvatar />
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <span style={{ fontFamily: FONT_MONO, fontSize: 11.5, color: "#52525B" }}>11:17</span>
                  <div style={{ fontSize: 16.5, lineHeight: 1.58, color: "#D4D4D8", fontWeight: 400 }}>
                    {alysa3Text}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* FLOATING / DOCKED CHAT INPUT BAR (Glides smoothly from center to bottom) */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: inputTop,
            width: inputWidth,
            height: 126,
            transform: "translateX(-50%)",
            backgroundColor: "rgba(12, 12, 15, 0.92)",
            border: "1px solid rgba(255, 255, 255, 0.16)",
            borderRadius: 20,
            padding: "18px 22px 16px",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            boxShadow: "0 20px 56px rgba(0, 0, 0, 0.55)",
            backdropFilter: "blur(10px)",
            zIndex: 20,
          }}
        >
          {/* Input Text Row */}
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <SparklesIcon color="#A1A1AA" size={18} />
            <div style={{ fontSize: 17, color: hasTypedText ? "#FFFFFF" : "#52525B", fontWeight: 400 }}>
              {hasTypedText ? (
                <span>
                  {inputText}
                  {showCursorBlink && (
                    <span
                      style={{
                        display: "inline-block",
                        width: 2,
                        height: 18,
                        backgroundColor: "#FFFFFF",
                        marginLeft: 2,
                        verticalAlign: "middle",
                      }}
                    />
                  )}
                </span>
              ) : (
                "Enter price changes, query catalog products or features, or type '/' for commands..."
              )}
            </div>
          </div>

          {/* Input Controls Row */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            {/* Left attachment / mic / help icons */}
            <div style={{ display: "flex", alignItems: "center", gap: 18, color: "#71717A" }}>
              {/* Paperclip */}
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#71717A" strokeWidth="1.7">
                <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />
              </svg>
              {/* Microphone */}
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#71717A" strokeWidth="1.7">
                <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
                <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                <line x1="12" y1="19" x2="12" y2="23" />
              </svg>
              {/* Help circle */}
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#71717A" strokeWidth="1.7">
                <circle cx="12" cy="12" r="10" />
                <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                <line x1="12" y1="17" x2="12.01" y2="17" />
              </svg>
            </div>

            {/* Right char counter + Send button */}
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              {hasTypedText && (
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 11.5,
                    color: "#71717A",
                    backgroundColor: "rgba(255,255,255,0.06)",
                    padding: "4px 10px",
                    borderRadius: 6,
                  }}
                >
                  {inputText.length} chars
                </span>
              )}

              <div
                style={{
                  height: 36,
                  padding: isAnalyzing ? "0 16px" : "0 18px",
                  borderRadius: 10,
                  backgroundColor: hasTypedText ? "#FFFFFF" : "rgba(255,255,255,0.1)",
                  color: hasTypedText ? "#111111" : "#71717A",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  fontSize: 14,
                  fontWeight: 600,
                }}
              >
                {isAnalyzing ? (
                  <span
                    style={{
                      width: 14,
                      height: 14,
                      borderRadius: "50%",
                      border: "2px solid rgba(255,255,255,0.2)",
                      borderTopColor: "#A1A1AA",
                      display: "inline-block",
                      transform: `rotate(${(frame * 14) % 360}deg)`,
                    }}
                  />
                ) : (
                  <>
                    <span>Send</span>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="22" y1="2" x2="11" y2="13" />
                      <polygon points="22 2 15 22 11 13 2 9 22 2" />
                    </svg>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Line */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            bottom: 24,
            transform: "translateX(-50%)",
            fontSize: 12,
            color: "#52525B",
            whiteSpace: "nowrap",
          }}
        >
          © 2026 GLYNNE S.A.S. All rights reserved. Creators and developers of Alysa and its underlying processes.
        </div>
      </div>

      {/* =================================================================== */}
      {/* 4. PULL-OUT SPOTLIGHT CONTAINER: FINAL ALYSA MESSAGE (CRYSTAL CLEAR)*/}
      {/* =================================================================== */}
      {spotlightP > 0.01 && (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: `rgba(6, 6, 8, ${spotlightP * 0.56})`,
            zIndex: 45,
            pointerEvents: "none",
            paddingLeft: 68,
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              width: 1080,
              backgroundColor: "rgba(12, 12, 16, 0.96)",
              border: "1px solid rgba(255, 255, 255, 0.22)",
              padding: "46px 56px 44px",
              boxShadow: "0 36px 100px rgba(0, 0, 0, 0.72)",
              position: "relative",
              opacity: spotlightP,
              transform: `translateY(${spotlightTranslateY}px) scale(${spotlightScale})`,
              boxSizing: "border-box",
            }}
          >
            {/* 4 Architectural White Corner Brackets */}
            <span style={{ position: "absolute", top: -1, left: -1, width: 16, height: 16, borderTop: "2px solid #FFFFFF", borderLeft: "2px solid #FFFFFF" }} />
            <span style={{ position: "absolute", top: -1, right: -1, width: 16, height: 16, borderTop: "2px solid #FFFFFF", borderRight: "2px solid #FFFFFF" }} />
            <span style={{ position: "absolute", bottom: -1, left: -1, width: 16, height: 16, borderBottom: "2px solid #FFFFFF", borderLeft: "2px solid #FFFFFF" }} />
            <span style={{ position: "absolute", bottom: -1, right: -1, width: 16, height: 16, borderBottom: "2px solid #FFFFFF", borderRight: "2px solid #FFFFFF" }} />

            {/* Top Header Row: Question Pill + Label */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                paddingBottom: 22,
                borderBottom: "1px solid rgba(255, 255, 255, 0.12)",
                marginBottom: 30,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <SparklesIcon color="#FFFFFF" size={18} />
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 12.5,
                    fontWeight: 500,
                    letterSpacing: "0.14em",
                    color: "#A1A1AA",
                  }}
                >
                  ALYSA · END-TO-END AUTONOMOUS EXECUTION
                </span>
              </div>

              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  color: "#111111",
                  padding: "8px 18px",
                  borderRadius: 999,
                  fontSize: 15,
                  fontWeight: 500,
                }}
              >
                {MSG_3_USER}
              </div>
            </div>

            {/* Crystal-Clear Large Answer Highlighting Full Autonomy */}
            <div
              style={{
                fontSize: 27,
                fontWeight: 300,
                lineHeight: 1.54,
                letterSpacing: "-0.015em",
                color: "#D4D4D8",
                marginBottom: 34,
              }}
            >
              <span style={{ color: "#FFFFFF", fontWeight: 500 }}>
                Yes, I handle the entire catalog workflow:
              </span>{" "}
              I read the <span style={{ fontFamily: FONT_MONO, fontSize: 23, color: "#FFFFFF" }}>.xml</span>{" "}
              you send, destructure it, apply your requested changes (price updates,
              additions, removals, surcharge edits), run the discrepancy audit, and
              once approved,{" "}
              <span style={{ color: "#FFFFFF", fontWeight: 500 }}>
                inject the changes and generate the certified XML ready for CET Designer.
              </span>{" "}
              Just provide the file and tell me what updates you need, and{" "}
              <span style={{ color: "#FFFFFF", fontWeight: 500, borderBottom: "1.5px solid #FFFFFF", paddingBottom: 2 }}>
                I&apos;ll execute every step for you.
              </span>
            </div>

            {/* Bottom Monochrome Capability Strip */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                paddingTop: 22,
                borderTop: "1px solid rgba(255, 255, 255, 0.12)",
                fontFamily: FONT_MONO,
                fontSize: 12,
                letterSpacing: "0.1em",
                color: "#A1A1AA",
              }}
            >
              <span>01 · XML PARSING</span>
              <span style={{ color: "#3F3F46" }}>→</span>
              <span>02 · BATCH EDITS</span>
              <span style={{ color: "#3F3F46" }}>→</span>
              <span>03 · AUDIT</span>
              <span style={{ color: "#3F3F46" }}>→</span>
              <span style={{ color: "#FFFFFF", fontWeight: 500 }}>04 · CET CERTIFIED XML</span>
            </div>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
