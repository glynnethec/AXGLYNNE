'use client';

import React from 'react';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import BackgroundWrapper from '@/components/BackgroundWrapper';
import { FaMicrochip, FaVolumeUp, FaLock, FaBolt, FaDatabase, FaCogs } from 'react-icons/fa';

const FEATURES = [
  {
    icon: <FaVolumeUp size={28} color="#3b82f6" />,
    title: 'AX Voice Hyper-Realistic Voice Agent',
    desc: 'Conversational voice engine with sub-300ms latency, interruption detection, and real-time multilingual support.'
  },
  {
    icon: <FaMicrochip size={28} color="#8b5cf6" />,
    title: 'QLoRA Fine-Tuning Model Studio',
    desc: 'Train your own private language models (Qwen 2.5, Llama 3.2, Phi 3.5) directly in the cloud without managing your own infrastructure.'
  },
  {
    icon: <FaLock size={28} color="#ef4444" />,
    title: 'Data Sovereignty & Enterprise Encryption',
    desc: 'Your data never trains third-party models. End-to-end encryption and storage in Supabase with RLS policies.'
  },
  {
    icon: <FaBolt size={28} color="#eab308" />,
    title: 'Bi-Directional WebSocket Audio Streaming',
    desc: 'Low-latency connection engineered for seamless phone calls and high-speed conversational agents.'
  },
  {
    icon: <FaDatabase size={28} color="#10b981" />,
    title: 'Vector RAG Integration',
    desc: 'Sync your vector knowledge bases in Supabase pgvector for responses grounded in your own documents.'
  },
  {
    icon: <FaCogs size={28} color="#6366f1" />,
    title: 'Deterministic Guardrails & Rules',
    desc: 'Define strict behavioral constraints, response boundaries, and output schemas to maintain brand and operational alignment.'
  }
];

export default function CaracteristicasPage() {
  return (
    <>
      <Header />
      <BackgroundWrapper>
        <div style={{
          minHeight: '100vh',
          padding: '140px 20px 80px 20px',
          maxWidth: '1200px',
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
              Platform Capabilities
            </span>
            <h1 style={{
              fontSize: 'clamp(32px, 5vw, 52px)',
              fontWeight: 700,
              letterSpacing: '-0.03em',
              marginBottom: '20px'
            }}>
              AX GLYNNE Engineering Capabilities
            </h1>
            <p style={{
              fontSize: '18px',
              color: '#555',
              maxWidth: '650px',
              margin: '0 auto',
              lineHeight: 1.6
            }}>
              Everything you need to build, deploy, and scale text and voice conversational agents with full control.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '30px',
            marginBottom: '80px'
          }}>
            {FEATURES.map((item, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.8)',
                  backdropFilter: 'blur(16px)',
                  border: '1px solid rgba(0, 0, 0, 0.08)',
                  borderRadius: '20px',
                  padding: '32px',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.03)'
                }}
              >
                <div style={{ marginBottom: '20px' }}>{item.icon}</div>
                <h3 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '12px' }}>{item.title}</h3>
                <p style={{ fontSize: '15px', color: '#555', lineHeight: 1.6, margin: 0 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </BackgroundWrapper>
      <Footer />
    </>
  );
}
