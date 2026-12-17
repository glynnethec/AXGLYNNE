import React from "react";
import { staticFile } from "remotion";
import {
  AskAiSparkleIcon,
  HeadsetIcon,
  RefreshArrowsIcon,
  SearchMagnifierIcon,
  UserOutlineIcon,
} from "./DoksIcons";

/**
 * Pill-shaped "Search docs with AI..." bar with the "Ask AI" button.
 * Supports hover/click glow and expanding concentric ripple rings.
 */
export const SearchDocsPill: React.FC<{
  active?: boolean;
  rippleProgress?: number;
  width?: number;
  height?: number;
  style?: React.CSSProperties;
}> = ({ active = false, rippleProgress = 0, width = 940, height = 148, style }) => {
  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        borderRadius: 999,
        background:
          "linear-gradient(180deg, rgba(255, 255, 255, 0.96) 0%, rgba(244, 244, 245, 0.92) 100%)",
        backdropFilter: "blur(16px)",
        border: active
          ? "2px solid #111111"
          : "1.5px solid rgba(17, 17, 17, 0.16)",
        boxShadow: active
          ? "0 24px 64px rgba(17, 17, 17, 0.18), 0 0 0 1px rgba(17, 17, 17, 0.06), inset 0 1.5px 0 #FFFFFF"
          : "0 20px 54px rgba(17, 17, 17, 0.11), inset 0 1.5px 0 #FFFFFF",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 28px 0 44px",
        boxSizing: "border-box",
        ...style,
      }}
    >
      {/* Concentric outer ripples when Ask AI is hovered/clicked */}
      {rippleProgress > 0 && (
        <>
          <div
            style={{
              position: "absolute",
              inset: -26 * rippleProgress,
              borderRadius: 999,
              border: "1.4px solid rgba(17, 17, 17, 0.28)",
              opacity: Math.max(0, 1 - rippleProgress * 0.7),
              pointerEvents: "none",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: -58 * rippleProgress,
              borderRadius: 999,
              border: "1.2px solid rgba(113, 113, 122, 0.22)",
              opacity: Math.max(0, 0.8 - rippleProgress * 0.75),
              pointerEvents: "none",
            }}
          />
        </>
      )}

      {/* Left: Magnifier + placeholder */}
      <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
        <SearchMagnifierIcon size={34} color="#71717A" />
        <span
          style={{
            fontSize: 34,
            fontWeight: 400,
            color: "#737373",
            letterSpacing: "-0.015em",
            fontFamily: "Inter, system-ui, -apple-system, sans-serif",
          }}
        >
          Design your harness with AI...
        </span>
      </div>

      {/* Right: Ask AI pill button */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          padding: "18px 32px",
          borderRadius: 999,
          background: active
            ? "linear-gradient(135deg, #27272A 0%, #111111 55%, #000000 100%)"
            : "linear-gradient(180deg, #FFFFFF 0%, #F4F4F5 100%)",
          border: active ? "1.5px solid #111111" : "1.5px solid #D4D4D8",
          boxShadow: active
            ? "0 12px 32px rgba(17, 17, 17, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.25)"
            : "0 4px 12px rgba(17, 17, 17, 0.06), inset 0 1px 0 #FFFFFF",
        }}
      >
        <AskAiSparkleIcon size={26} color={active ? "#FFFFFF" : "#111111"} />
        <span
          style={{
            fontSize: 28,
            fontWeight: 600,
            color: active ? "#FFFFFF" : "#111111",
            letterSpacing: "-0.01em",
            fontFamily: "Inter, system-ui, -apple-system, sans-serif",
          }}
        >
          Ask AI
        </span>
      </div>
    </div>
  );
};

/**
 * Clean light "Doks AI Bot" Inline Style card (used in Beat 2 stacked cards).
 */
export const DoksInlineCard: React.FC<{
  width?: number;
  style?: React.CSSProperties;
}> = ({ width = 760, style }) => (
  <div
    style={{
      width,
      borderRadius: 24,
      background:
        "linear-gradient(180deg, rgba(255, 255, 255, 0.98) 0%, rgba(249, 250, 251, 0.95) 100%)",
      backdropFilter: "blur(14px)",
      border: "1.5px solid rgba(17, 17, 17, 0.12)",
      boxShadow:
        "0 32px 84px rgba(17, 17, 17, 0.16), 0 8px 24px rgba(17, 17, 17, 0.08), inset 0 1.5px 0 #FFFFFF",
      overflow: "hidden",
      fontFamily: "Inter, system-ui, -apple-system, sans-serif",
      ...style,
    }}
  >
    {/* Header */}
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "20px 26px",
        borderBottom: "1px solid #E5E7EB",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: "50%",
            background: "#111111",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <img
            src={staticFile("GLYNNE.svg")}
            style={{
              width: 24,
              height: 24,
              objectFit: "contain",
              filter: "brightness(0) invert(1)",
            }}
          />
        </div>
        <span
          style={{
            fontSize: 21,
            fontWeight: 600,
            color: "#111111",
            letterSpacing: "-0.01em",
          }}
        >
          GLYNNE Harness Engine
        </span>
      </div>
      <RefreshArrowsIcon size={20} color="#71717A" />
    </div>

    {/* Body */}
    <div style={{ padding: "24px 28px 34px", display: "flex", flexDirection: "column", gap: 22 }}>
      {/* User Question 1 */}
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <div
          style={{
            width: 34,
            height: 34,
            borderRadius: 8,
            border: "1px solid #E5E7EB",
            background: "#F9FAFB",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <UserOutlineIcon size={18} color="#71717A" />
        </div>
        <span style={{ fontSize: 18, color: "#3F3F46" }}>
          How does GLYNNE make AI operate without failures?
        </span>
      </div>

      {/* AI Response 1 */}
      <div style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
        <div
          style={{
            width: 34,
            height: 34,
            borderRadius: 8,
            background: "#111111",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <AskAiSparkleIcon size={20} color="#FFFFFF" />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <span style={{ fontSize: 18.5, fontWeight: 500, color: "#111111" }}>
            We are leaders in building custom harnesses for your enterprise:
          </span>
          <ul
            style={{
              margin: 0,
              paddingLeft: 20,
              display: "flex",
              flexDirection: "column",
              gap: 12,
              fontSize: 16.5,
              lineHeight: 1.55,
              color: "#52525B",
            }}
          >
            <li>
              We define exact rules, validations, and permissions so AI
              operates with full precision across your workflow.
            </li>
            <li>
              We tailor every harness to the specific AI model you need,
              orchestrating tools and data under your control.
            </li>
          </ul>
        </div>
      </div>

      {/* User Question 2 */}
      <div style={{ display: "flex", alignItems: "center", gap: 16, opacity: 0.6 }}>
        <div
          style={{
            width: 34,
            height: 34,
            borderRadius: 8,
            border: "1px solid #E5E7EB",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <UserOutlineIcon size={18} color="#71717A" />
        </div>
        <span style={{ fontSize: 17.5, color: "#52525B" }}>
          How do we take this harness to production?
        </span>
      </div>

      {/* Faded bottom preview */}
      <div style={{ display: "flex", alignItems: "center", gap: 16, opacity: 0.35 }}>
        <div
          style={{
            width: 34,
            height: 34,
            borderRadius: 8,
            background: "#E4E4E7",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <AskAiSparkleIcon size={20} color="#111111" />
        </div>
        <span style={{ fontSize: 16.5, color: "#71717A" }}>
          Deploying architecture, deterministic tests, and continuous monitoring...
        </span>
      </div>
    </div>
  </div>
);

/**
 * Cyan-header "AI Support Assitant" Message Style card.
 */
export const DoksMessageCard: React.FC<{
  width?: number;
  height?: number;
  style?: React.CSSProperties;
}> = ({ width = 700, height = 520, style }) => (
  <div
    style={{
      width,
      height,
      borderRadius: 24,
      background: "#050709",
      border: "2px solid rgba(110, 231, 183, 0.65)",
      boxShadow:
        "0 28px 80px rgba(0, 0, 0, 0.65), 0 0 28px rgba(103, 232, 249, 0.18)",
      overflow: "hidden",
      fontFamily: "Inter, system-ui, -apple-system, sans-serif",
      display: "flex",
      flexDirection: "column",
      ...style,
    }}
  >
    {/* Cyan Header */}
    <div
      style={{
        background: "#7CE7F8",
        padding: "20px 26px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: "50%",
            background: "#FFFFFF",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <img
            src={staticFile("GLYNNE.svg")}
            style={{
              width: 22,
              height: 22,
              objectFit: "contain",
              filter: "brightness(0)",
            }}
          />
        </div>
        <span style={{ fontSize: 22, fontWeight: 600, color: "#091216" }}>
          AI Support Assistant
        </span>
      </div>
      <RefreshArrowsIcon size={20} color="#0E3A47" />
    </div>

    {/* Chat Messages */}
    <div style={{ padding: "28px 26px", display: "flex", flexDirection: "column", gap: 20 }}>
      <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
        <div
          style={{
            width: 34,
            height: 34,
            borderRadius: "50%",
            background: "#7CE7F8",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            marginTop: 4,
          }}
        >
          <img
            src={staticFile("GLYNNE.svg")}
            style={{
              width: 20,
              height: 20,
              objectFit: "contain",
              filter: "brightness(0)",
            }}
          />
        </div>
        <div
          style={{
            background: "#232629",
            color: "#F3F4F6",
            padding: "14px 20px",
            borderRadius: 14,
            fontSize: 19,
            lineHeight: 1.45,
            maxWidth: 380,
          }}
        >
          Hi 👋, How can I assist you today?
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <div
          style={{
            background: "#7CE7F8",
            color: "#09181D",
            padding: "14px 22px",
            borderRadius: 14,
            fontSize: 19,
            fontWeight: 500,
          }}
        >
          What is Doks.ai?
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
        <div
          style={{
            width: 34,
            height: 34,
            borderRadius: "50%",
            background: "#7CE7F8",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            marginTop: 4,
          }}
        >
          <img
            src={staticFile("GLYNNE.svg")}
            style={{
              width: 20,
              height: 20,
              objectFit: "contain",
              filter: "brightness(0)",
            }}
          />
        </div>
        <div
          style={{
            background: "linear-gradient(180deg, #232629 0%, rgba(35, 38, 41, 0.35) 100%)",
            color: "rgba(243, 244, 246, 0.85)",
            padding: "16px 20px",
            borderRadius: 14,
            fontSize: 18,
            lineHeight: 1.5,
            maxWidth: 440,
          }}
        >
          Doks is an AI chatbot builder that allows you to create a chatbot that
          can answer any question about the content you provide.
        </div>
      </div>
    </div>
  </div>
);

/**
 * Monochrome charcoal header card used as the middle card in Beat 2 stack.
 */
export const DoksGreenHeaderCard: React.FC<{
  width?: number;
  style?: React.CSSProperties;
}> = ({ width = 780, style }) => (
  <div
    style={{
      width,
      height: 120,
      borderRadius: "24px 24px 0 0",
      background: "linear-gradient(90deg, #18181B 0%, #27272A 50%, #111111 100%)",
      border: "1.5px solid rgba(255, 255, 255, 0.14)",
      boxShadow:
        "0 -14px 44px rgba(17, 17, 17, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.2)",
      padding: "20px 28px",
      display: "flex",
      alignItems: "flex-start",
      justifyContent: "space-between",
      fontFamily: "Inter, system-ui, -apple-system, sans-serif",
      boxSizing: "border-box",
      ...style,
    }}
  >
    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
      <div
        style={{
          width: 38,
          height: 38,
          borderRadius: "50%",
          background: "#FFFFFF",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <img
          src={staticFile("GLYNNE.svg")}
          style={{
            width: 24,
            height: 24,
            objectFit: "contain",
            filter: "brightness(0)",
          }}
        />
      </div>
      <span style={{ fontSize: 24, fontWeight: 600, color: "#FFFFFF" }}>
        Harness Orchestrator
      </span>
    </div>
    <div style={{ display: "flex", alignItems: "center", gap: 20, paddingTop: 6 }}>
      <HeadsetIcon size={24} color="#A1A1AA" />
      <RefreshArrowsIcon size={22} color="#A1A1AA" />
    </div>
  </div>
);
