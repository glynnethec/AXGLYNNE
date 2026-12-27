'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { useTheme } from '@/lib/ThemeContext';

const STATIC_CARDS = [
  {
    id: 1,
    title: "SERVEXCOPILOT × ALYSA (Production Case)",
    description: "Flagship deterministic AI Harness built for SERVEX US (servex-us.com) and deployed at servexcopilot.com.",
    path: "/case-studies/servex"
  },
  {
    id: 2,
    title: "GLYNNE HARNESS Methodology",
    description: "How we audit business workflows and wrap AI inside deterministic MCP rules and validation gates.",
    path: "/Methodology"
  },
  {
    id: 3,
    title: "QLoRA Studio & Open-Weights Library",
    description: "Complementary R&D infrastructure to fine-tune open models and export sovereign GGUF weights.",
    path: "/studio/qlora-fine-tuning"
  },
  {
    id: 4,
    title: "Models Provider & Zero-Trust Security",
    description: "OpenAI-compatible Sub-APIs, cryptographic tenant isolation, and deterministic governance.",
    path: "/security"
  }
];

function SecondAuditTaskCards() {
  const router = useRouter();
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <div className="cards-grid-container-two" style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      width: '100%',
      gap: '16px'
    }}>
      {STATIC_CARDS.map((task) => (
        <button
          key={task.id}
          className="second-audit-card"
          onClick={() => router.push(task.path)}
          style={{
            backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.4)',
            border: isDark ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.06)',
            borderRadius: '16px',
            padding: '24px',
            boxShadow: isDark ? '0 4px 20px rgba(0,0,0,0.4)' : '0 4px 20px rgba(0,0,0,0.02)',
            fontFamily: 'monospace, ui-monospace, Menlo, Monaco',
            width: '100%',
            boxSizing: 'border-box',
            textAlign: 'left',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px'
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.backgroundColor = isDark ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.8)';
            e.currentTarget.style.borderColor = isDark ? 'rgba(255,255,255,0.25)' : 'rgba(0,0,0,0.1)';
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = isDark ? '0 8px 24px rgba(0,0,0,0.6)' : '0 8px 24px rgba(0,0,0,0.05)';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.backgroundColor = isDark ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.4)';
            e.currentTarget.style.borderColor = isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.06)';
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = isDark ? '0 4px 20px rgba(0,0,0,0.4)' : '0 4px 20px rgba(0,0,0,0.02)';
          }}
        >
          <div className="second-audit-card-title" style={{ fontSize: '15px', color: isDark ? '#ffffff' : '#111111', fontWeight: 600, display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
            {task.title}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={isDark ? "#ffffff" : "#111111"} strokeWidth="2"><path d="M5 12h14"></path><path d="M12 5l7 7-7 7"></path></svg>
          </div>
          <div className="second-audit-card-desc" style={{ fontSize: '13px', color: isDark ? '#a1a1aa' : '#666666', fontWeight: 400, lineHeight: 1.5 }}>
            {task.description}
          </div>
        </button>
      ))}
    </div>
  );
}



export default function HomeSecondAuditSection() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <section className="mobile-audit-section-two" style={{ width: '100%', minHeight: '70vh', height: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '4rem 1.5rem', position: 'relative', zIndex: 10 }}>
      <style>{`
        @keyframes console-blink-two {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        @media (max-width: 700px) {
          .cards-grid-container-two {
            grid-template-columns: 1fr !important;
            gap: 12px !important;
          }
          .second-audit-card {
            padding: 16px !important;
            gap: 6px !important;
            border-radius: 14px !important;
          }
          .second-audit-card-title {
            font-size: 14px !important;
          }
          .second-audit-card-title svg {
            width: 14px !important;
            height: 14px !important;
          }
          .second-audit-card-desc {
            font-size: 12px !important;
            line-height: 1.4 !important;
          }
          .responsive-solutions-width-two {
            width: 92vw !important;
          }
          .mobile-stack-two {
            flex-direction: column-reverse !important;
            text-align: center !important;
            gap: 24px !important;
            padding: 0 !important;
          }
          .mobile-stack-two .docs-menu-container-two {
            margin: 32px auto 0 !important;
          }
          .mobile-audit-section-two {
            align-items: flex-start !important;
            padding-top: 40px !important;
            padding-bottom: 80px !important;
            height: auto !important;
          }
          .mobile-console-wrapper-two {
            justify-content: flex-start !important;
            width: 100% !important;
            min-height: auto !important;
            padding-bottom: 20px !important;
          }
        }
      `}</style>
      <div className="responsive-solutions-width-two" style={{ width: '100%', maxWidth: '1200px', margin: '0 auto', display: 'flex', flexDirection: 'column' }}>
        <div className="mobile-stack-two" style={{ position: 'relative', zIndex: 10, width: '100%', boxSizing: 'border-box', margin: '0 auto', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '60px', padding: '0', backgroundColor: 'transparent' }}>

          <div style={{ flex: '1 1 300px', textAlign: 'left', position: 'relative', zIndex: 11 }}>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 400, color: isDark ? '#ffffff' : '#111111', lineHeight: 1.1, margin: '0 0 16px 0', letterSpacing: '-0.02em' }}>
              Direct Access to the AXGLYNNE Ecosystem
            </h2>
            <p style={{ fontSize: 'clamp(14px, 1.5vw, 16px)', color: isDark ? '#a1a1aa' : '#86868b', fontWeight: 300, letterSpacing: '0.01em', lineHeight: 1.6, margin: 0 }}>
              Everything your organization needs to fine-tune, deploy, and govern artificial intelligence in one unified platform. Launch our core developer studios directly or inspect our enterprise zero-trust security architecture.
            </p>
          </div>

          <div className="mobile-console-wrapper-two" style={{ flex: '1.5 1 250px', display: 'flex', justifyContent: 'flex-end', width: '100%' }}>
            <SecondAuditTaskCards />
          </div>

        </div>
      </div>
    </section>
  );
}
