'use client';

import React from 'react';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import BackgroundWrapper from '@/components/BackgroundWrapper';
import { FaTag, FaCalendarAlt, FaRocket, FaBug, FaMagic } from 'react-icons/fa';

const RELEASES = [
  {
    version: 'v2.4.0',
    date: 'October 2026',
    title: 'Support for Qwen 2.5 0.5B / 1.5B and ElevenLabs Turbo v2.5',
    type: 'Feature Release',
    changes: [
      'Added new ultra-lightweight base models in the QLoRA Fine-Tuning Studio.',
      'Improved AX Voice latency, reducing response time to < 230ms.',
      'New real-time prompt debugging console inside the Assembly Panel.'
    ]
  },
  {
    version: 'v2.3.0',
    date: 'September 2026',
    title: 'Native Supabase Vector DB Integration',
    type: 'Integration Release',
    changes: [
      'Automatic pgvector embedding synchronization.',
      'Multi-tenant support for conversational history in AX Chat.',
      'Updated UI to hyper-aesthetic dark mode with Glassmorphism.'
    ]
  },
  {
    version: 'v2.2.0',
    date: 'August 2026',
    title: 'Initial Release of the AX Voice Agent',
    type: 'Major Release',
    changes: [
      'Interactive animated VoiceOrb sphere with Voice Activity Detection (VAD).',
      'Low-latency bi-directional WebSocket connection.',
      'Support for dynamic Spanish / English language switching.'
    ]
  }
];

export default function NovedadesPage() {
  return (
    <>
      <Header />
      <BackgroundWrapper>
        <div style={{
          minHeight: '100vh',
          padding: '140px 20px 80px 20px',
          maxWidth: '900px',
          margin: '0 auto',
          position: 'relative',
          zIndex: 10,
          color: '#111111'
        }}>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <span style={{
              fontSize: '12px',
              fontWeight: 600,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: '#666',
              backgroundColor: 'rgba(0,0,0,0.05)',
              padding: '6px 14px',
              borderRadius: '20px',
              display: 'inline-block',
              marginBottom: '16px'
            }}>
              Changelog & Releases
            </span>
            <h1 style={{ fontSize: 'clamp(32px, 5vw, 48px)', fontWeight: 700, letterSpacing: '-0.03em' }}>
              AX GLYNNE Release History
            </h1>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', marginBottom: '80px' }}>
            {RELEASES.map((rel, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.85)',
                  backdropFilter: 'blur(16px)',
                  border: '1px solid rgba(0, 0, 0, 0.08)',
                  borderRadius: '24px',
                  padding: '36px',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.03)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span style={{
                      backgroundColor: '#111',
                      color: '#fff',
                      fontSize: '13px',
                      fontWeight: 700,
                      padding: '4px 12px',
                      borderRadius: '20px'
                    }}>
                      {rel.version}
                    </span>
                    <span style={{ fontSize: '13px', color: '#666', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <FaCalendarAlt size={12} /> {rel.date}
                    </span>
                  </div>
                  <span style={{ fontSize: '12px', fontWeight: 600, color: '#10b981', backgroundColor: 'rgba(16, 185, 129, 0.1)', padding: '4px 10px', borderRadius: '12px' }}>
                    {rel.type}
                  </span>
                </div>

                <h3 style={{ fontSize: '22px', fontWeight: 700, marginBottom: '16px' }}>{rel.title}</h3>

                <ul style={{ listStyle: 'disc', paddingLeft: '20px', margin: 0, color: '#444', fontSize: '15px', lineHeight: 1.7 }}>
                  {rel.changes.map((c, i) => (
                    <li key={i}>{c}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </BackgroundWrapper>
      <Footer />
    </>
  );
}
