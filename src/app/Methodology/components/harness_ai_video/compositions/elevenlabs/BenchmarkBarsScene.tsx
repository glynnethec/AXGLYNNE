import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

interface BenchmarkRow {
  label: string;
  score: number;
  suffix?: string;
  delay: number;
  isHero?: boolean;
}

const TOTAL_SLOTS = 64;

const ROWS: BenchmarkRow[] = [
  { label: "OpenAI · Isolated prompts", score: 20, delay: 4 },
  { label: "Anthropic · Needs supervision", score: 24, delay: 12 },
  { label: "Google AI · Shallow integration", score: 27, delay: 20 },
  { label: "Big Tech · Rework overhead", score: 31, delay: 28 },
  { label: "Copilots · Constant oversight", score: 34, delay: 36 },
  { label: "Cloud agents · Loose tasks", score: 37, delay: 44 },
  { label: "Partial automation · Tweaks", score: 40, delay: 52 },
  { label: "Standard wiring · Friction", score: 43, delay: 60 },
  { label: "External cost & lock-in", score: 64, suffix: "%", delay: 76, isHero: true },
];

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

export const BenchmarkBarsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames, width, height } = useVideoConfig();
  const isVertical = height > width;

  const safeDuration = Math.max(60, durationInFrames);
  const f = (frame / safeDuration) * 240;

  const sceneOpacity = interpolate(f, [0, 10, 226, 240], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Hero expansion starts at f = 112 (like Crysk expanding over the chart)
  const expandSp = spring({
    frame: Math.max(0, frame - (112 / 240) * safeDuration),
    fps,
    config: { damping: 20, stiffness: 95, mass: 1.0 },
  });

  // Text inside expanded hero card
  const heroTextSp = spring({
    frame: Math.max(0, frame - (132 / 240) * safeDuration),
    fps,
    config: { damping: 18, stiffness: 115 },
  });

  const nonHeroRows = ROWS.slice(0, -1);
  const heroRow = ROWS[ROWS.length - 1];

  // Compact header height for top 8 rows when hero expands
  const topRowHeight = interpolate(
    expandSp,
    [0, 1],
    isVertical ? [100, 42] : [82, 28]
  );
  const topRowGap = interpolate(expandSp, [0, 1], isVertical ? [16, 6] : [10, 4]);
  const heroHeight = interpolate(
    expandSp,
    [0, 1],
    isVertical ? [108, 960] : [84, 700]
  );
  const topFontSize = interpolate(
    expandSp,
    [0, 1],
    isVertical ? [22, 14] : [24, 14]
  );
  const scoreFontSize = interpolate(
    expandSp,
    [0, 1],
    isVertical ? [28, 16] : [32, 16]
  );

  // Hero fill progress
  const heroSweepSp = spring({
    frame: Math.max(0, frame - (heroRow.delay / 240) * safeDuration),
    fps,
    config: { damping: 20, stiffness: 105 },
  });
  const heroFilledSlots = Math.round(heroRow.score * clamp(heroSweepSp, 0, 1));

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#FFFFFF",
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
        overflow: "hidden",
        opacity: sceneOpacity,
        padding: isVertical ? "72px 42px 72px" : "46px 72px 54px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      {/* Top 8 Benchmark Rows */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: topRowGap,
        }}
      >
        {nonHeroRows.map((row, rIdx) => {
          const sweepSp = spring({
            frame: Math.max(0, frame - (row.delay / 240) * safeDuration),
            fps,
            config: { damping: 22, stiffness: 110 },
          });
          const rowOp = clamp(sweepSp * 1.8, 0, 1);
          const filledCount = Math.round(row.score * clamp(sweepSp, 0, 1));
          const displayNum = Math.round(
            interpolate(clamp(sweepSp, 0, 1), [0, 1], [0, row.score * 1.5])
          );

          return (
            <div
              key={row.label}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 24,
                height: topRowHeight,
                opacity: rowOp * interpolate(expandSp, [0, 1], [1, 0.72]),
              }}
            >
              {/* Label */}
              <div
                style={{
                  width: isVertical ? 295 : 340,
                  fontSize: topFontSize,
                  fontWeight: 500,
                  color: "#18181B",
                  letterSpacing: "-0.01em",
                  whiteSpace: isVertical ? "normal" : "nowrap",
                  lineHeight: 1.15,
                }}
              >
                {row.label}
              </div>

              {/* Segmented Barcode Track */}
              <div
                style={{
                  flex: 1,
                  height: "100%",
                  display: "grid",
                  gridTemplateColumns: `repeat(${TOTAL_SLOTS}, 1fr)`,
                  gap: isVertical ? 1.5 : 3,
                  alignItems: "stretch",
                }}
              >
                {Array.from({ length: TOTAL_SLOTS }).map((_, si) => {
                  const isFilled = si < filledCount;
                  // Subtle irregular density like the Crysk benchmark bars
                  const hasGap =
                    isFilled && (si * 7 + rIdx * 3) % 19 === 0 && si > 4;
                  return (
                    <div
                      key={`slot-${rIdx}-${si}`}
                      style={{
                        backgroundColor: isFilled
                          ? hasGap
                            ? "#F3F1ED"
                            : "#B5ACA3"
                          : "#F3F1ED",
                        borderRadius: 1.5,
                      }}
                    />
                  );
                })}
              </div>

              {/* Score */}
              <div
                style={{
                  width: 68,
                  textAlign: "right",
                  fontSize: scoreFontSize,
                  fontWeight: 700,
                  color: "#18181B",
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {displayNum}%
              </div>
            </div>
          );
        })}
      </div>

      {/* Hero Row (GLYNNE) that sweeps across and expands into full-height statement */}
      <div
        style={{
          position: "relative",
          display: "flex",
          alignItems: "center",
          gap: expandSp > 0.5 ? 0 : 24,
          height: heroHeight,
          marginTop: 10,
          opacity: clamp(heroSweepSp * 2, 0, 1),
        }}
      >
        {/* Left Label when collapsed */}
        {expandSp < 0.85 && (
          <div
            style={{
              width: interpolate(expandSp, [0, 0.85], [340, 0]),
              overflow: "hidden",
              fontSize: 26,
              fontWeight: 700,
              color: "#111111",
              whiteSpace: "nowrap",
              opacity: 1 - expandSp * 1.2,
            }}
          >
            {heroRow.label}
          </div>
        )}

        {/* Segmented Hero Barcode Track (merges into solid #111111 bg when expanded) */}
        <div
          style={{
            position: "relative",
            flex: 1,
            height: "100%",
            display: "grid",
            gridTemplateColumns: `repeat(${TOTAL_SLOTS}, 1fr)`,
            gap: interpolate(expandSp, [0, 0.85], [3, 0], {
              extrapolateRight: "clamp",
            }),
            borderRadius: interpolate(expandSp, [0, 1], [2, 10]),
            overflow: "hidden",
            alignItems: "stretch",
          }}
        >
          {Array.from({ length: TOTAL_SLOTS }).map((_, si) => {
            const isFilled = si < heroFilledSlots;
            // Subtle vertical barcode slits only on the far right outside the text area
            const isRightGap =
              expandSp > 0.3 &&
              (si === 54 || si === 57 || si === 60 || si === 62);
            return (
              <div
                key={`hero-slot-${si}`}
                style={{
                  backgroundColor: isFilled
                    ? isRightGap
                      ? "#F5F2EE"
                      : "#111111"
                    : "#F3F1ED",
                  borderRadius: interpolate(expandSp, [0, 0.85], [2, 0], {
                    extrapolateRight: "clamp",
                  }),
                }}
              />
            );
          })}

          {/* Expanded Hero Typography Overlay (left side inside orange bars) */}
          {expandSp > 0.25 && (
            <div
              style={{
                position: "absolute",
                left: isVertical ? 34 : 48,
                right: isVertical ? 34 : undefined,
                top: "50%",
                transform: `translateY(calc(-50% + ${interpolate(heroTextSp, [0, 1], [24, 0])}px))`,
                opacity: clamp((expandSp - 0.25) * 1.6, 0, 1) * heroTextSp,
                color: "#FFFFFF",
                pointerEvents: "none",
                maxWidth: isVertical ? 748 : 1120,
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: isVertical ? "column" : "row",
                  alignItems: isVertical ? "flex-start" : "center",
                  gap: isVertical ? 14 : 32,
                }}
              >
                <div
                  style={{
                    fontSize: isVertical ? 132 : 152,
                    fontWeight: 800,
                    lineHeight: 0.9,
                    letterSpacing: "-0.04em",
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  100%
                </div>
                <div>
                  <div
                    style={{
                      fontSize: isVertical ? 46 : 52,
                      fontWeight: 700,
                      letterSpacing: "-0.025em",
                      lineHeight: 1.05,
                    }}
                  >
                    External cost and dependency
                  </div>
                  <div
                    style={{
                      marginTop: 8,
                      fontSize: isVertical ? 27 : 27,
                      fontWeight: 400,
                      opacity: 0.94,
                    }}
                  >
                    None of them deliver the exact solution for your business
                  </div>
                </div>
              </div>

              <div
                style={{
                  marginTop: isVertical ? 32 : 34,
                  fontSize: isVertical ? 40 : 44,
                  fontWeight: 700,
                  letterSpacing: "-0.025em",
                  lineHeight: 1.15,
                }}
              >
                Forced to keep a human in the middle building and policing their processes
              </div>
            </div>
          )}
        </div>

        {/* Right Score when collapsed */}
        {expandSp < 0.85 && (
          <div
            style={{
              width: interpolate(expandSp, [0, 0.85], [68, 0]),
              overflow: "hidden",
              textAlign: "right",
              fontSize: 32,
              fontWeight: 800,
              color: "#111111",
              opacity: 1 - expandSp * 1.2,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {Math.round(
              interpolate(clamp(heroSweepSp, 0, 1), [0, 1], [0, 100])
            )}
            %
          </div>
        )}
      </div>

      {/* Bottom Benchmark Caption */}
      <div
        style={{
          marginTop: 14,
          textAlign: "center",
          fontSize: isVertical ? 20 : 15,
          color: "#71717A",
          letterSpacing: "0.01em",
          lineHeight: 1.35,
        }}
      >
        Impact of locking into generic platforms (OpenAI, Anthropic, Google): lack of real fit and constant need for an operator in the loop.
      </div>
    </AbsoluteFill>
  );
};
