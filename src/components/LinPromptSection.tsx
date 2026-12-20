'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTheme } from '@/lib/ThemeContext';

interface LinPromptSectionProps {
  hideCard?: boolean;
  hideOrbCard?: boolean;
  customTitle?: string;
  customDescription?: string;
  primaryButtonText?: string;
  primaryButtonUrl?: string;
  topLogo?: React.ReactNode;
  lang?: 'es' | 'en';
}

const LIN_PROMPT_TEXT = {
  es: {
    tag: "AXGLYNNE // AI ARCHITECTURE ASSISTANT",
    title: "Meet AX — GLYNNE's AI Architecture Assistant",
    description: "Explore GLYNNE's engineering approach, discover our technology, and learn how intelligent systems can transform your business operations. AX provides an initial technical orientation and helps identify potential automation opportunities.",
    placeholder: 'Ask AX about GLYNNE engineering, automation opportunities, or our technology...',
    tags: [
      { label: '/ enterprise-b2b', prompt: 'How does GLYNNE automate mission-critical workflows under deterministic control?' },
      { label: '/ harness-architecture', prompt: 'How does GLYNNE HARNESS connect business data, tools, and operational rules?' },
      { label: '/ servex-case-study', prompt: 'How did GLYNNE transform catalog operations for SERVEX US?' }
    ]
  },
  en: {
    tag: "AXGLYNNE // AI ARCHITECTURE ASSISTANT",
    title: "Meet AX — GLYNNE's AI Architecture Assistant",
    description: "Explore GLYNNE's engineering approach, discover our technology, and learn how intelligent systems can transform your business operations. AX provides an initial technical orientation and helps identify potential automation opportunities.",
    placeholder: 'Ask AX about GLYNNE engineering, automation opportunities, or our technology...',
    tags: [
      { label: '/ enterprise-b2b', prompt: 'How does GLYNNE automate mission-critical workflows under deterministic control?' },
      { label: '/ harness-architecture', prompt: 'How does GLYNNE HARNESS connect business data, tools, and operational rules?' },
      { label: '/ servex-case-study', prompt: 'How did GLYNNE transform catalog operations for SERVEX US?' }
    ]
  }
};

export default function LinPromptSection({
  customTitle,
  customDescription,
  topLogo,
  lang = 'en'
}: LinPromptSectionProps = {}) {
  const t = LIN_PROMPT_TEXT[lang];
  customTitle = customTitle ?? t.title;
  customDescription = customDescription ?? t.description;
  const [inputValue, setInputValue] = useState('');
  const router = useRouter();
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const textColor = isDark ? '#ffffff' : '#111111';
  const borderLineColor = isDark ? 'rgba(255, 255, 255, 0.18)' : 'rgba(0, 0, 0, 0.15)';
  const gridPatchLineColor = isDark ? 'rgba(255, 255, 255, 0.25)' : 'rgba(0, 0, 0, 0.25)';
  const labelColor = isDark ? 'rgba(255, 255, 255, 0.55)' : 'rgba(0, 0, 0, 0.55)';

  const handleSend = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (inputValue.trim()) {
      router.push(`/AX_chat_public?q=${encodeURIComponent(inputValue.trim())}`);
    }
  };

  return (
    <section className="section-wrapper" style={{
      width: '100%',
      height: '100vh',
      minHeight: '100vh',
      position: 'relative',
      zIndex: 10,
      boxSizing: 'border-box',
      borderTop: `1px solid ${borderLineColor}`,
      borderBottom: `1px solid ${borderLineColor}`,
      backgroundColor: 'transparent',
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      {/* Responsive overrides */}
      <style>{`
        @media (max-width: 900px) {
          .section-wrapper {
            height: auto !important;
            min-height: auto !important;
            padding: 4.5rem 1.25rem 3.5rem 1.25rem !important;
          }
          .central-blueprint-box {
            position: relative !important;
            top: auto !important;
            left: auto !important;
            transform: none !important;
            width: 100% !important;
            max-width: 680px !important;
            height: auto !important;
            padding: 0 !important;
            margin: 0 auto !important;
          }
          .blueprint-svg-canvas {
            opacity: 0.25 !important;
          }
        }
        @media (max-width: 700px) {
          .section-wrapper {
            padding: 3.5rem 1rem 3rem 1rem !important;
          }
          .prompt-tag-badge {
            font-size: 10px !important;
            letter-spacing: 0.1em !important;
          }
          .prompt-headline {
            font-size: clamp(22px, 5.5vw, 30px) !important;
            line-height: 1.2 !important;
            margin-bottom: 10px !important;
            padding: 0 4px !important;
          }
          .prompt-subheadline {
            font-size: 13.5px !important;
            line-height: 1.55 !important;
            margin-bottom: 14px !important;
            padding: 0 6px !important;
          }
          .prompt-input-form {
            padding: 13px 15px 11px 15px !important;
            border-radius: 18px !important;
            gap: 12px !important;
          }
          .prompt-textarea {
            font-size: 14px !important;
          }
          .prompt-tags-row {
            gap: 6px !important;
            margin-top: 10px !important;
          }
          .prompt-tag-btn {
            font-size: 11px !important;
            padding: 4px 10px !important;
          }
          .prompt-invite-banner {
            padding: 14px 16px !important;
            border-radius: 16px !important;
            margin-top: 16px !important;
          }
          .prompt-invite-desc {
            max-width: 100% !important;
            font-size: 11.5px !important;
          }
        }
        @media (max-width: 480px) {
          .section-wrapper {
            padding: 2.75rem 0.75rem 2.5rem 0.75rem !important;
          }
          .prompt-input-form {
            padding: 12px 12px 10px 12px !important;
            border-radius: 16px !important;
          }
          .prompt-add-files-btn {
            font-size: 12px !important;
          }
          .prompt-add-files-text {
            max-width: 170px;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
          }
          .prompt-invite-graphic {
            display: none !important;
          }
          .prompt-invite-content {
            padding-right: 18px !important;
          }
        }
      `}</style>

      {/* SVG Canvas for Blueprint Lines, Grid Patches & Technical Marks */}
      <svg
        className="blueprint-svg-canvas"
        width="100%"
        height="100%"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none'
        }}
      >
        <defs>
          {/* Dense Blueprint Grid Pattern */}
          <pattern id="denseBlueprintGridPrompt" width="20" height="20" patternUnits="userSpaceOnUse">
            <path
              d="M 20 0 L 0 0 0 20"
              fill="none"
              stroke={gridPatchLineColor}
              strokeWidth="0.75"
            />
          </pattern>
        </defs>

        {/* 1. TOP-CENTER DENSE GRID PATCH */}
        <g transform="translate(0, 0)">
          <rect
            x="27%"
            y="0"
            width="25%"
            height="24%"
            fill="url(#denseBlueprintGridPrompt)"
            stroke={borderLineColor}
            strokeWidth="1"
          />
        </g>

        {/* 2. MIDDLE-LEFT DENSE GRID PATCH */}
        <g transform="translate(0, 0)">
          <rect
            x="0"
            y="24%"
            width="27%"
            height="47%"
            fill="url(#denseBlueprintGridPrompt)"
            stroke={borderLineColor}
            strokeWidth="1"
          />
        </g>

        {/* 3. TECHNICAL BLUEPRINT GUIDE LINES & MARKS */}

        {/* Horizontal Top Guide Line */}
        <line
          x1="0"
          y1="24%"
          x2="100%"
          y2="24%"
          stroke={borderLineColor}
          strokeWidth="1"
        />

        {/* Horizontal Bottom Guide Line */}
        <line
          x1="27%"
          y1="71%"
          x2="100%"
          y2="71%"
          stroke={borderLineColor}
          strokeWidth="1"
        />

        {/* Vertical Line (A) */}
        <line
          x1="27%"
          y1="0"
          x2="27%"
          y2="100%"
          stroke={borderLineColor}
          strokeWidth="1"
        />

        {/* Vertical Line (C) */}
        <line
          x1="80%"
          y1="5%"
          x2="80%"
          y2="95%"
          stroke={borderLineColor}
          strokeWidth="1"
        />

        {/* Vertical Line (B) */}
        <line
          x1="96%"
          y1="5%"
          x2="96%"
          y2="95%"
          stroke={borderLineColor}
          strokeWidth="1"
        />

        {/* Line C Top & Bottom T-Ticks */}
        <line x1="79%" y1="5%" x2="81%" y2="5%" stroke={borderLineColor} strokeWidth="1.2" />
        <line x1="79%" y1="95%" x2="81%" y2="95%" stroke={borderLineColor} strokeWidth="1.2" />

        {/* Line B Top & Bottom T-Ticks */}
        <line x1="95%" y1="5%" x2="97%" y2="5%" stroke={borderLineColor} strokeWidth="1.2" />
        <line x1="95%" y1="95%" x2="97%" y2="95%" stroke={borderLineColor} strokeWidth="1.2" />

        {/* Intersection Crosshairs (+) */}
        <circle cx="80%" cy="24%" r="3" fill="none" stroke={textColor} strokeWidth="1" opacity="0.8" />
        <circle cx="80%" cy="71%" r="3" fill="none" stroke={textColor} strokeWidth="1" opacity="0.8" />
        <circle cx="96%" cy="71%" r="3" fill="none" stroke={textColor} strokeWidth="1" opacity="0.8" />

        {/* LABELS: (A), (B), (C) */}
        <text
          x="24%"
          y="75%"
          fill={labelColor}
          fontSize="12"
          fontFamily="monospace"
          textAnchor="end"
        >
          (A)
        </text>

        <text
          x="78%"
          y="28%"
          fill={labelColor}
          fontSize="12"
          fontFamily="monospace"
          textAnchor="end"
        >
          (C)
        </text>

        <text
          x="94%"
          y="75%"
          fill={labelColor}
          fontSize="12"
          fontFamily="monospace"
          textAnchor="end"
        >
          (B)
        </text>

        {/* Top T-Mark Label Indicators */}
        <text x="80%" y="4%" fill={labelColor} fontSize="10" fontFamily="monospace" textAnchor="middle">T</text>
        <text x="96%" y="4%" fill={labelColor} fontSize="10" fontFamily="monospace" textAnchor="middle">T</text>
        <text x="80%" y="98%" fill={labelColor} fontSize="10" fontFamily="monospace" textAnchor="middle">⊥</text>
        <text x="96%" y="98%" fill={labelColor} fontSize="10" fontFamily="monospace" textAnchor="middle">⊥</text>
      </svg>

      {/* 4. MAIN CENTRAL CONTENT DISPLAY (BOUNDED BOX) */}
      <div className="central-blueprint-box" style={{
        position: 'absolute',
        top: '46%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '100%',
        maxWidth: '720px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        paddingLeft: '20px',
        paddingRight: '20px',
        zIndex: 5,
        boxSizing: 'border-box'
      }}>
        {topLogo && (
          <div style={{ marginBottom: '20px', display: 'flex', justifyContent: 'center' }}>
            {topLogo}
          </div>
        )}

        {/* Tag matching Hero and other Home sections */}
        <div className="prompt-tag-badge" style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontSize: '11px',
          fontWeight: 500,
          color: isDark ? '#8f8f96' : '#71717a',
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          marginBottom: '10px'
        }}>
          <span style={{ fontSize: '13px', color: isDark ? '#ffffff' : '#111111' }}>⬡</span>
          <span>{t.tag}</span>
        </div>

        {/* Big Headline matching the rest of the Home */}
        <h2 className="prompt-headline" style={{
          margin: '0 0 12px 0',
          textAlign: 'center',
          fontSize: 'clamp(28px, 3.6vw, 44px)',
          fontWeight: 400,
          color: textColor,
          lineHeight: 1.15,
          letterSpacing: '-0.025em',
          maxWidth: '940px'
        }}>
          {customTitle}
        </h2>

        {/* Paragraph matching Home body typography */}
        <p className="prompt-subheadline" style={{
          margin: '0 auto 28px auto',
          textAlign: 'center',
          fontSize: 'clamp(13.5px, 1.15vw, 15px)',
          lineHeight: 1.6,
          color: isDark ? '#a1a1aa' : '#666666',
          fontWeight: 300,
          letterSpacing: '0.01em',
          maxWidth: '580px'
        }}>
          {customDescription}
        </p>

        {/* AI Input Box matching AX Chat Input */}
        <form
          onSubmit={handleSend}
          className="prompt-input-form"
          style={{
            display: 'flex',
            flexDirection: 'column',
            width: '100%',
            maxWidth: '700px',
            backgroundColor: isDark ? '#111111' : '#ffffff',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            borderRadius: '24px',
            padding: '16px',
            boxShadow: isDark
              ? '0 12px 40px rgba(0,0,0,0.6), 0 1px 3px rgba(0,0,0,0.4)'
              : '0 12px 40px rgba(0,0,0,0.08), 0 1px 3px rgba(0,0,0,0.05)',
            border: isDark ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.09)',
            textAlign: 'left',
            boxSizing: 'border-box',
            transition: 'all 0.3s ease'
          }}
        >
          <textarea
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder={t.placeholder}
            rows={3}
            className="prompt-textarea"
            style={{
              border: 'none',
              outline: 'none',
              fontSize: '15px',
              color: isDark ? '#f5f5f7' : '#111111',
              width: '100%',
              padding: '4px',
              fontWeight: 300,
              backgroundColor: 'transparent',
              fontFamily: 'inherit',
              resize: 'none',
              lineHeight: 1.5,
              letterSpacing: '0.01em',
              transition: 'all 0.3s ease'
            }}
          />

          {/* Tools Row */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: '12px',
          }}>
            {/* Left Tools */}
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <button
                type="button"
                onClick={() => router.push('/AX_chat_public')}
                title="AX Chat"
                style={{
                  background: 'transparent',
                  border: 'none',
                  padding: '6px',
                  cursor: 'pointer',
                  color: isDark ? '#a1a1a6' : '#6b7280',
                  display: 'flex'
                }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />
                </svg>
              </button>

              {/* AX Voice Pill Switch */}
              <button
                type="button"
                onClick={() => router.push('/AX_voice')}
                title="Go to AX Voice"
                style={{
                  background: isDark ? '#2c2c2e' : '#e5e7eb',
                  border: isDark ? '1px solid rgba(255,255,255,0.05)' : '1px solid rgba(0,0,0,0.06)',
                  height: '24px',
                  padding: '0 10px 0 26px',
                  borderRadius: '16px',
                  cursor: 'pointer',
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center',
                  marginLeft: '6px',
                  transition: 'background 0.3s ease',
                  fontSize: '11px',
                  fontWeight: 600,
                  color: isDark ? '#8e8e93' : '#4b5563',
                  letterSpacing: '0.02em',
                  userSelect: 'none'
                }}
              >
                <div style={{
                  width: '20px',
                  height: '20px',
                  borderRadius: '50%',
                  backgroundColor: '#ffffff',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.15)',
                  position: 'absolute',
                  left: '1px',
                  transition: 'transform 0.3s ease'
                }} />
                AX Voice
              </button>
            </div>

            {/* Right Tools */}
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <button
                type="button"
                onClick={() => router.push('/AX_voice')}
                title="AX Voice"
                style={{
                  background: 'transparent',
                  border: 'none',
                  padding: '6px',
                  cursor: 'pointer',
                  color: isDark ? '#a1a1a6' : '#6b7280',
                  display: 'flex'
                }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
                  <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                  <line x1="12" y1="19" x2="12" y2="23" />
                  <line x1="8" y1="23" x2="16" y2="23" />
                </svg>
              </button>

              <button
                type="submit"
                disabled={!inputValue.trim()}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '32px',
                  height: '32px',
                  backgroundColor: inputValue.trim()
                    ? (isDark ? '#ffffff' : '#111111')
                    : (isDark ? '#3a3a3c' : '#e4e4e7'),
                  borderRadius: '50%',
                  color: inputValue.trim()
                    ? (isDark ? '#111111' : '#ffffff')
                    : (isDark ? '#8e8e93' : '#9ca3af'),
                  cursor: inputValue.trim() ? 'pointer' : 'default',
                  border: 'none',
                  transition: 'all 0.3s ease'
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transform: 'translateX(-1px)' }}>
                  <line x1="12" y1="19" x2="12" y2="5" />
                  <polyline points="5 12 12 5 19 12" />
                </svg>
              </button>
            </div>
          </div>
        </form>

        {/* Minimalist Quick Prompts */}
        <div className="prompt-tags-row" style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          marginTop: '14px',
          flexWrap: 'wrap',
          justifyContent: 'center',
          width: '100%'
        }}>
          {t.tags.map((tag, idx) => (
            <button
              key={idx}
              type="button"
              className="prompt-tag-btn"
              onClick={() => setInputValue(tag.prompt)}
              style={{
                background: isDark ? 'rgba(255, 255, 255, 0.04)' : 'rgba(0, 0, 0, 0.03)',
                border: isDark ? '1px solid rgba(255, 255, 255, 0.08)' : '1px solid rgba(0, 0, 0, 0.08)',
                borderRadius: '999px',
                padding: '5px 12px',
                fontSize: '11.5px',
                fontFamily: "'SF Mono', Monaco, monospace",
                color: isDark ? '#a1a1aa' : '#52525b',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                fontWeight: 400
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = isDark ? 'rgba(255, 255, 255, 0.09)' : 'rgba(0, 0, 0, 0.07)';
                e.currentTarget.style.color = textColor;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = isDark ? 'rgba(255, 255, 255, 0.04)' : 'rgba(0, 0, 0, 0.03)';
                e.currentTarget.style.color = isDark ? '#a1a1aa' : '#52525b';
              }}
            >
              {tag.label}
            </button>
          ))}
        </div>

        {/* Guidance Badges & Engineering Review Note */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px',
          marginTop: '14px',
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: '8px',
            fontFamily: "'SF Mono', Monaco, monospace",
            fontSize: '10.5px',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: isDark ? '#a1a1aa' : '#52525b',
          }}>
            <span style={{
              padding: '3px 10px',
              borderRadius: '4px',
              border: isDark ? '1px solid rgba(255,255,255,0.12)' : '1px solid rgba(0,0,0,0.1)',
              backgroundColor: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)',
            }}>
              AI-powered assistant
            </span>
            <span style={{
              padding: '3px 10px',
              borderRadius: '4px',
              border: isDark ? '1px solid rgba(255,255,255,0.12)' : '1px solid rgba(0,0,0,0.1)',
              backgroundColor: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)',
            }}>
              Initial technical guidance
            </span>
          </div>
          <p style={{
            margin: 0,
            fontSize: '11.5px',
            lineHeight: 1.5,
            color: isDark ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.52)',
            maxWidth: '580px',
            textAlign: 'center',
          }}>
            AX provides preliminary guidance. Technical assessments and project proposals are subject to engineering review.
          </p>
        </div>
      </div>
    </section>
  );
}
