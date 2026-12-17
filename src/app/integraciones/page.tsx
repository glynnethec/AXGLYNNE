'use client';

import React from 'react';
import Link from 'next/link';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import BackgroundWrapper from '@/components/BackgroundWrapper';
import { FaWhatsapp, FaDatabase, FaPhoneAlt, FaCode, FaTerminal, FaPlug, FaArrowRight } from 'react-icons/fa';

export const INTEGRATIONS = [
  {
    slug: 'whatsapp',
    name: 'WhatsApp Business AI',
    icon: <FaWhatsapp size={32} color="#25D366" />,
    category: 'Messaging & Conversation',
    desc: 'Connect your AX chat and voice agents directly to the WhatsApp Business API to answer customer messages in real time 24/7.'
  },
  {
    slug: 'supabase',
    name: 'Supabase Vector DB',
    icon: <FaDatabase size={32} color="#3ECF8E" />,
    category: 'Databases & RAG',
    desc: 'Sync your vector knowledge bases and conversation storage with Supabase Postgres and pgvector.'
  },
  {
    slug: 'twilio',
    name: 'Twilio Voice Gateway',
    icon: <FaPhoneAlt size={32} color="#F22F46" />,
    category: 'Telephony & VOIP',
    desc: 'Route inbound and outbound calls from the public switched telephone network (PSTN) directly to the AX Voice engine with ultra-low latency.'
  },
  {
    slug: 'hubspot',
    name: 'HubSpot CRM Sync',
    icon: <FaPlug size={32} color="#FF7A59" />,
    category: 'CRM & Sales',
    desc: 'Log call transcripts, automated summaries, and qualified lead data directly into your HubSpot contacts.'
  },
  {
    slug: 'python-sdk',
    name: 'AX Python SDK',
    icon: <FaTerminal size={32} color="#3776AB" />,
    category: 'Developers & SDKs',
    desc: 'Official Python library to train QLoRA adapters, manage datasets, and run inference programmatically.'
  },
  {
    slug: 'rest-api',
    name: 'AX REST & Webhooks API',
    icon: <FaCode size={32} color="#6366F1" />,
    category: 'APIs & Webhooks',
    desc: 'Standard HTTP endpoints with JWT authentication to integrate any frontend, bot, or legacy enterprise system.'
  }
];

export default function IntegracionesPage() {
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
              Connector Ecosystem
            </span>
            <h1 style={{
              fontSize: 'clamp(32px, 5vw, 56px)',
              fontWeight: 700,
              letterSpacing: '-0.03em',
              lineHeight: 1.1,
              marginBottom: '20px'
            }}>
              Native Integrations for Your Enterprise Systems
            </h1>
            <p style={{
              fontSize: '18px',
              color: '#555',
              maxWidth: '650px',
              margin: '0 auto',
              lineHeight: 1.6
            }}>
              Connect the AX engine to your messaging platforms, databases, telephony systems, and development pipelines in minutes.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '30px',
            marginBottom: '80px'
          }}>
            {INTEGRATIONS.map((item) => (
              <Link
                key={item.slug}
                href={`/integraciones/${item.slug}`}
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.8)',
                  backdropFilter: 'blur(16px)',
                  border: '1px solid rgba(0, 0, 0, 0.08)',
                  borderRadius: '20px',
                  padding: '32px',
                  textDecoration: 'none',
                  color: '#111',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  transition: 'transform 0.2s ease, box-shadow 0.2s ease'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,0,0,0.08)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
                    <div>{item.icon}</div>
                    <span style={{ fontSize: '11px', fontWeight: 600, color: '#666', backgroundColor: 'rgba(0,0,0,0.05)', padding: '4px 10px', borderRadius: '12px' }}>
                      {item.category}
                    </span>
                  </div>
                  <h3 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '10px' }}>{item.name}</h3>
                  <p style={{ fontSize: '14px', color: '#555', lineHeight: 1.6, marginBottom: '24px' }}>{item.desc}</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', fontWeight: 600, color: '#111' }}>
                  <span>View Integration Guide</span>
                  <FaArrowRight size={12} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </BackgroundWrapper>
      <Footer />
    </>
  );
}
