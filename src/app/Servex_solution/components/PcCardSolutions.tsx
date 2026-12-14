'use client';

import React from 'react';
import ServexAlysaVideoSection from './ServexAlysaVideoSection';
import ServexCopilotLanding from './ServexCopilotLanding';
import { useRouter } from 'next/navigation';
import TaskAuditSection from '@/components/TaskAuditSection';
import { useTheme } from '@/lib/ThemeContext';

export default function PcCardSolutions() {
  const router = useRouter();
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <div className="pc-solutions-root" style={{ width: '100%', overflowX: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem', padding: '0 1.5rem 4rem 1.5rem', position: 'relative', zIndex: 10, backgroundColor: 'transparent', boxSizing: 'border-box' }}>
      <style>{`
        .glass-card-hover {
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.4s ease !important;
        }
        .glass-card-hover:hover {
          transform: translateY(-6px) !important;
          box-shadow: ${isDark ? '0 16px 48px rgba(0, 0, 0, 0.4)' : '0 16px 48px rgba(0, 0, 0, 0.05)'} !important;
          background-color: ${isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(255, 255, 255, 0.8)'} !important;
        }
        @media (max-width: 700px) {
          .pc-solutions-root {
            padding: 0 0.75rem 3rem 0.75rem !important;
          }
          .responsive-solutions-width {
            width: 94vw !important;
          }
          .responsive-card-borderless {
            padding: 24px !important;
          }
          .responsive-btn {
            padding: 12px 24px !important;
            font-size: 14px !important;
            width: 100% !important;
          }
          .mobile-stack {
            flex-direction: column !important;
            text-align: center !important;
            gap: 24px !important;
          }
          .mobile-stack-reverse {
            flex-direction: column-reverse !important;
            text-align: center !important;
            gap: 32px !important;
          }
          .mobile-img-wrapper {
            width: 100% !important;
            max-width: 300px !important;
            margin: 0 auto !important;
          }
        }
      `}</style>
      <ServexAlysaVideoSection />

      <ServexCopilotLanding />

      {/* Task Audit Section placed before the cards */}
      <div style={{ margin: '40px 0', width: '100%', display: 'flex', justifyContent: 'center' }}>
        <div className="responsive-solutions-width" style={{ width: '60vw', maxWidth: 'none' }}>
          <TaskAuditSection />
        </div>
      </div>

      <div className="responsive-solutions-width" style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', width: '60vw', maxWidth: 'none', margin: '40px auto 0' }}>
        <h2 style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 400, color: isDark ? '#ffffff' : '#111111', margin: '0 0 40px 0', letterSpacing: '-0.02em', textAlign: 'center' }}>
          Meet Servex
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '2rem' }}>

          <div className="responsive-card-borderless glass-card-hover" style={{ border: isDark ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.05)', borderRadius: '24px', padding: '32px', backgroundColor: isDark ? 'rgba(255, 255, 255, 0.04)' : 'rgba(255, 255, 255, 0.6)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', display: 'flex', flexDirection: 'column', boxShadow: isDark ? '0 8px 32px rgba(0, 0, 0, 0.3)' : '0 8px 32px rgba(0, 0, 0, 0.02)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: isDark ? '#ffffff' : '#111' }}></div>
              <h3 style={{ fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', margin: 0, color: isDark ? '#ffffff' : '#1d1d1f' }}>Who is Servex</h3>
            </div>
            <p style={{ fontSize: 'clamp(14px, 1.5vw, 16px)', color: isDark ? '#a1a1aa' : '#86868b', lineHeight: 1.6, fontWeight: 300, letterSpacing: '0.01em', margin: 0 }}>
              Servex US is a technology firm specialized in digitalization, 3D modeling, and electronic catalog management for the contract furniture industry. Its primary function is to transform the complex specifications of leading manufacturers—such as WB Manufacturing, LESRO, and EB—into highly optimized digital assets. As an official Development Partner of Configura, Servex builds and maintains advanced extensions for the CET Commercial Interiors platform, creating product libraries, parametric BIM models (Revit), and interactive configurators. This allows architects, designers, and distributors to specify projects and generate quotes with millimeter precision within the highest industry standard.
            </p>
            <div style={{ marginTop: 'auto', paddingTop: '32px' }}>
              <button
                className="responsive-btn"
                onClick={() => window.open('https://servex-us.com/', '_blank')}
                style={{
                  padding: '14px 28px',
                  borderRadius: '999px',
                  backgroundColor: isDark ? '#ffffff' : '#111111',
                  color: isDark ? '#111111' : '#ffffff',
                  border: isDark ? '1px solid #ffffff' : '1px solid #111111',
                  fontSize: '14px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
                onMouseOver={(e) => { e.currentTarget.style.backgroundColor = isDark ? '#e5e5e5' : '#333333'; e.currentTarget.style.transform = 'scale(1.02)' }}
                onMouseOut={(e) => { e.currentTarget.style.backgroundColor = isDark ? '#ffffff' : '#111111'; e.currentTarget.style.transform = 'scale(1)' }}
              >
                Explore SERVEX
              </button>
            </div>
          </div>

          <div className="responsive-card-borderless glass-card-hover" style={{ border: isDark ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.05)', borderRadius: '24px', padding: '32px', backgroundColor: isDark ? 'rgba(255, 255, 255, 0.04)' : 'rgba(255, 255, 255, 0.6)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', display: 'flex', flexDirection: 'column', boxShadow: isDark ? '0 8px 32px rgba(0, 0, 0, 0.3)' : '0 8px 32px rgba(0, 0, 0, 0.02)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: isDark ? '#ffffff' : '#111' }}></div>
              <h3 style={{ fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', margin: 0, color: isDark ? '#ffffff' : '#1d1d1f' }}>Why They Sought GLYNNE</h3>
            </div>
            <p style={{ fontSize: 'clamp(14px, 1.5vw, 16px)', color: isDark ? '#a1a1aa' : '#86868b', lineHeight: 1.6, fontWeight: 300, letterSpacing: '0.01em', margin: 0 }}>
              Servex was not looking for a cosmetic update, but rather a total reengineering of its operational core. To sustain their position as a technological bridge to platforms like CET, they required a flawless infrastructure. They delegated the full technical responsibility to us due to our capacity to operate with the vision of a centralized engineering team, specialized in AI automation. The objective was clear: to conceive and execute a custom-built platform that would transform their data chaos into an autonomous, secure, and scalable ecosystem.
            </p>
            <div style={{ marginTop: 'auto', paddingTop: '32px' }}>
              <button
                className="responsive-btn"
                onClick={() => router.push('/AX_chat')}
                style={{
                  padding: '14px 28px',
                  borderRadius: '999px',
                  backgroundColor: 'transparent',
                  color: isDark ? '#ffffff' : '#111111',
                  border: isDark ? '1px solid rgba(255,255,255,0.2)' : '1px solid rgba(0,0,0,0.2)',
                  fontSize: '14px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
                onMouseOver={(e) => { e.currentTarget.style.borderColor = isDark ? '#ffffff' : '#111111'; e.currentTarget.style.backgroundColor = isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)' }}
                onMouseOut={(e) => { e.currentTarget.style.borderColor = isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.2)'; e.currentTarget.style.backgroundColor = 'transparent' }}
              >
                Chat with AX
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
